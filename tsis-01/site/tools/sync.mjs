#!/usr/bin/env node
/*
 * sync.mjs — copies partials/header.html and partials/footer.html into every
 * page, between <!-- include:NAME --> and <!-- /include:NAME --> markers.
 *
 *   node tools/sync.mjs           rewrite pages that are out of date
 *   node tools/sync.mjs --check   change nothing; exit 1 if a page is out of date
 *
 * Placeholders in a partial:
 *   {{current NAME}}  -> ' aria-current="page"' when NAME equals <html data-page="...">, else ''
 *   {{root}}          -> '' on normal pages, '/' on 404.html (served at any URL depth)
 *   {{cssValidator}}  -> W3C CSS validator link for the deployed stylesheet
 *
 * The pages stay complete HTML (FR-11): nothing is assembled in the browser,
 * and the site still works if this script is never run. Not uploaded to the host.
 * Standard library only, no dependencies.
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Public origin of the deployed site, no trailing slash. Set after deploy.
const SITE_ORIGIN = 'https://se.dtorossyan.dev';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');

const cssValidator = SITE_ORIGIN
  ? 'https://jigsaw.w3.org/css-validator/validator?uri=' + encodeURIComponent(SITE_ORIGIN + '/css/style.css')
  : 'https://jigsaw.w3.org/css-validator/';

function loadPartial(name) {
  const text = readFileSync(join(root, 'partials', name + '.html'), 'utf8');
  return text.replace(/\r\n/g, '\n').replace(/\n+$/, '');
}

const partials = { header: loadPartial('header'), footer: loadPartial('footer') };

function render(src, file) {
  const m = src.match(/<html[^>]*\bdata-page="([a-z0-9-]+)"/);
  if (!m) throw new Error(file + ': missing data-page on <html>');
  const page = m[1];
  const nl = src.includes('\r\n') ? '\r\n' : '\n';
  const vars = { root: page === 'notfound' ? '/' : '', cssValidator };

  let out = src;
  for (const name of Object.keys(partials)) {
    const block = new RegExp('([ \\t]*)<!-- include:' + name + ' -->[\\s\\S]*?<!-- /include:' + name + ' -->');
    const found = out.match(block);
    if (!found) throw new Error(file + ': no <!-- include:' + name + ' --> ... <!-- /include:' + name + ' --> markers');
    const indent = found[1];
    const body = partials[name]
      .replace(/\{\{current ([a-z0-9-]+)\}\}/g, (_, n) => (n === page ? ' aria-current="page"' : ''))
      .replace(/\{\{(root|cssValidator)\}\}/g, (_, k) => vars[k])
      .split('\n')
      .map((line) => (line ? indent + line : line))
      .join(nl);
    const replacement = indent + '<!-- include:' + name + ' -->' + nl + body + nl + indent + '<!-- /include:' + name + ' -->';
    // Function replacement: partial text may contain "$".
    out = out.replace(block, () => replacement);
  }
  return out;
}

const pages = readdirSync(root).filter((f) => f.endsWith('.html')).sort();
let stale = 0;
for (const file of pages) {
  const path = join(root, file);
  const src = readFileSync(path, 'utf8');
  const out = render(src, file);
  if (out === src) continue;
  stale++;
  if (check) {
    console.log('out of date: ' + file);
  } else {
    writeFileSync(path, out);
    console.log('updated: ' + file);
  }
}
if (check && stale) process.exit(1);
if (!stale) console.log('all ' + pages.length + ' pages up to date');
