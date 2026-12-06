#!/usr/bin/env node
/*
 * check-i18n.js — verifies the translation files.
 *
 * Fails (exit 1) when:
 *   - a dictionary is missing or is not valid JSON;
 *   - a key exists in one language but is missing in another;
 *   - a value is not a string or is empty/whitespace;
 *   - a key used in the HTML (data-i18n, data-i18n-attr, data-page meta keys)
 *     or in js/*.js is missing from the dictionaries;
 *   - {placeholders} differ between languages for the same key.
 * Warns (exit 0) when a ru/kk value is identical to English.
 *
 * Usage: node tools/check-i18n.js
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const LANGS = ['en', 'ru', 'kk'];
const HTML_FILES = [
  'index.html', 'about.html', 'projects.html', 'watches.html',
  'contact.html', 'privacy.html', '404.html'
];
const JS_DIR = path.join(ROOT, 'js');

const errors = [];
const warnings = [];

function flatten(obj, prefix, out) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? prefix + '.' + k : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v, key, out);
    else out[key] = v;
  }
  return out;
}

// 1. Load dictionaries
const dicts = {};
for (const lang of LANGS) {
  const file = path.join(ROOT, 'i18n', lang + '.json');
  let raw;
  try {
    raw = fs.readFileSync(file, 'utf8');
  } catch (err) {
    errors.push(`${lang}: cannot read i18n/${lang}.json (${err.code || err.message})`);
    continue;
  }
  if (raw.charCodeAt(0) === 0xfeff) {
    warnings.push(`${lang}: file starts with a BOM; save as UTF-8 without BOM`);
    raw = raw.slice(1);
  }
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      errors.push(`${lang}: top level must be an object`);
      continue;
    }
    dicts[lang] = flatten(parsed, '', {});
  } catch (err) {
    errors.push(`${lang}: invalid JSON (${err.message})`);
  }
}

// 2. Collect keys used in HTML and JS
const used = new Map(); // key -> Set(files)
function use(key, file) {
  if (!key) return;
  if (!used.has(key)) used.set(key, new Set());
  used.get(key).add(file);
}

for (const file of HTML_FILES) {
  const full = path.join(ROOT, file);
  if (!fs.existsSync(full)) {
    errors.push(`${file}: file not found`);
    continue;
  }
  const html = fs.readFileSync(full, 'utf8');

  for (const m of html.matchAll(/\sdata-i18n="([^"]*)"/g)) {
    const key = m[1].trim();
    if (!key) errors.push(`${file}: empty data-i18n attribute`);
    else use(key, file);
  }

  for (const m of html.matchAll(/\sdata-i18n-attr="([^"]*)"/g)) {
    for (const pair of m[1].split(';')) {
      if (!pair.trim()) continue;
      const idx = pair.indexOf(':');
      if (idx < 1) {
        errors.push(`${file}: malformed data-i18n-attr "${pair}" (expected attr:key)`);
        continue;
      }
      use(pair.slice(idx + 1).trim(), file);
    }
  }

  const page = html.match(/<html\b[^>]*\sdata-page="([^"]+)"/i);
  if (page) {
    use(page[1] + '.metaTitle', file);
    use(page[1] + '.metaDesc', file);
  } else {
    errors.push(`${file}: <html> has no data-page attribute`);
  }
}

const prefixes = new Set();
for (const d of Object.values(dicts)) Object.keys(d).forEach((k) => prefixes.add(k.split('.')[0]));

if (fs.existsSync(JS_DIR)) {
  for (const name of fs.readdirSync(JS_DIR).filter((n) => n.endsWith('.js'))) {
    const src = fs.readFileSync(path.join(JS_DIR, name), 'utf8');
    for (const m of src.matchAll(/['"]([a-z]+\.[a-z][A-Za-z0-9]*)['"]/g)) {
      if (prefixes.has(m[1].split('.')[0])) use(m[1], 'js/' + name);
    }
  }
}

// 3. Compare
const allKeys = new Set(used.keys());
for (const d of Object.values(dicts)) Object.keys(d).forEach((k) => allKeys.add(k));

const placeholders = (s) => (typeof s === 'string' ? (s.match(/\{\w+\}/g) || []).sort().join(',') : '');

for (const key of [...allKeys].sort()) {
  for (const lang of LANGS) {
    const dict = dicts[lang];
    if (!dict) continue;
    if (!Object.prototype.hasOwnProperty.call(dict, key)) {
      const where = used.has(key) ? ` (used in ${[...used.get(key)].join(', ')})` : '';
      errors.push(`${lang}: missing key "${key}"${where}`);
      continue;
    }
    const value = dict[key];
    if (typeof value !== 'string') {
      errors.push(`${lang}: "${key}" must be a string`);
    } else if (value.trim() === '') {
      errors.push(`${lang}: "${key}" is empty`);
    }
  }

  if (dicts.en && typeof dicts.en[key] === 'string') {
    const ref = placeholders(dicts.en[key]);
    for (const lang of LANGS.filter((l) => l !== 'en')) {
      const v = dicts[lang] && dicts[lang][key];
      if (typeof v === 'string' && v.trim() && placeholders(v) !== ref) {
        errors.push(`${lang}: "${key}" placeholders {${placeholders(v)}} differ from en {${ref}}`);
      }
      if (typeof v === 'string' && v === dicts.en[key] && /[A-Za-z]{3,}/.test(v)) {
        warnings.push(`${lang}: "${key}" is identical to English — untranslated?`);
      }
    }
  }
}

// 4. Report
for (const w of warnings) console.warn('warning: ' + w);
if (errors.length) {
  for (const e of errors) console.error('error:   ' + e);
  console.error(`\ncheck-i18n: FAILED with ${errors.length} error(s).`);
  process.exit(1);
}
const count = dicts.en ? Object.keys(dicts.en).length : 0;
console.log(`check-i18n: OK — ${count} keys in ${LANGS.join(', ')}; ${used.size} keys referenced by HTML/JS.`);
process.exit(0);
