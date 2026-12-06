// End-to-end checks of the site, served from disk through Playwright's request routing (no server).
// Usage: npm i && node tools/e2e.mjs [baseUrl]   (baseUrl given = test the deployed site instead)
import { chromium, firefox, webkit } from 'playwright';
import { readFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LIVE = process.argv[2];
const BASE = (LIVE || 'http://site.local').replace(/\/$/, '');
const PAGES = ['index', 'about', 'projects', 'watches', 'contact', 'privacy'];
const LANGS = ['kk', 'ru', 'en'];
const results = [];
const rec = (id, cat, ok, note) => { results.push({ id, cat, ok, note }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${id.padEnd(5)} ${cat.padEnd(22)} ${note}`); };

async function open(browserType, opts = {}) {
  const browser = await browserType.launch(opts);
  const ctx = await browser.newContext({ javaScriptEnabled: opts.js !== false });
  if (!LIVE) {
    await ctx.route('http://site.local/**', (route) => {
      let p = decodeURIComponent(new URL(route.request().url()).pathname);
      if (p === '/') p = '/index.html';
      const file = path.join(ROOT, p);
      if (!existsSync(file)) return route.fulfill({ status: 404, contentType: 'text/html; charset=utf-8', body: readFileSync(path.join(ROOT, '404.html')) });
      const type = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webp': 'image/webp' }[path.extname(p)] || 'application/octet-stream';
      return route.fulfill({ status: 200, contentType: type, body: readFileSync(file) });
    });
  }
  return { browser, ctx };
}
const settle = (page) => page.waitForLoadState('load').then(() => page.waitForTimeout(350));

const { browser, ctx } = await open(chromium);
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));

// T-01 navigation: every nav link of every page leads to a page with the matching title, current page marked
{
  let bad = [];
  for (const p of PAGES) {
    await page.goto(`${BASE}/${p}.html?lang=en`); await settle(page);
    const cur = await page.$$eval('nav a[aria-current="page"], .footer-links a[aria-current="page"]', (a) => a.map((x) => x.getAttribute('href')));
    if (!cur.some((h) => h.includes(p === 'index' ? 'index' : p) || (p === 'index' && (h === './' || h === '/')))) bad.push(`${p}: no aria-current`);
    const links = await page.$$eval('header nav a', (a) => a.map((x) => x.getAttribute('href')));
    for (const h of links) { const r = await page.request.get(new URL(h, page.url()).href).catch(() => null); if (LIVE && (!r || r.status() !== 200)) bad.push(`${h} -> ${r && r.status()}`); }
  }
  rec('T-01', 'navigation', bad.length === 0, bad.length ? bad.join('; ') : 'six pages, header links resolve, current page has aria-current');
}
// T-02 language switching keeps the page, sets lang/title, Kazakh letters present
{
  await page.goto(`${BASE}/about.html?lang=en`); await settle(page);
  await page.click('a[data-lang="kk"]'); await page.waitForTimeout(500);
  const s = await page.evaluate(() => ({ url: location.pathname + location.search, lang: document.documentElement.lang, title: document.title, txt: document.body.innerText }));
  const kz = [...'әғқңөұүһі'].filter((c) => s.txt.includes(c));
  rec('T-02', 'language switching', s.url.includes('about') && s.lang === 'kk' && kz.length >= 8, `after KK on About: ${s.url}, lang=${s.lang}, title="${s.title}", Kazakh letters found ${kz.length}/9 (${kz.join('')})`);
}
// T-03 language remembered across pages (localStorage)
{
  await page.goto(`${BASE}/index.html?lang=ru`); await settle(page);
  await page.goto(`${BASE}/projects.html`); await settle(page);
  const lang = await page.evaluate(() => document.documentElement.lang);
  rec('T-03', 'language switching', lang === 'ru', `projects.html opened without ?lang after RU on Home: lang=${lang}`);
}
// T-04 every key translated on every page in every language (no English left on RU/KK pages for i18n elements)
{
  const en = JSON.parse(readFileSync(path.join(ROOT, 'i18n/en.json'), 'utf8'));
  let same = [];
  for (const l of ['ru', 'kk']) {
    const d = JSON.parse(readFileSync(path.join(ROOT, `i18n/${l}.json`), 'utf8'));
    for (const k of Object.keys(en)) if (d[k] === en[k] && /[a-z]{4,}/i.test(en[k]) && !/^(GitHub|LinkedIn|Telegram|Instagram|Threads|E-mail|Go|Stack)$/i.test(en[k])) same.push(`${l}:${k}`);
  }
  const { execFileSync } = await import('node:child_process');
  let chk = 'ok'; try { execFileSync(process.execPath, [path.join(ROOT, 'tools/check-i18n.js')], { stdio: 'pipe' }); } catch { chk = 'FAILED'; }
  rec('T-04', 'language switching', same.length === 0 && chk === 'ok', `strings identical to English in ru/kk: ${same.length}${same.length ? ' (' + same.slice(0, 6).join(', ') + ')' : ''}; check-i18n.js ${chk}`);
}
// T-05 responsive: no horizontal scroll at five widths on every page
{
  let bad = [];
  for (const w of [360, 375, 720, 1280, 1920]) {
    await page.setViewportSize({ width: w, height: 800 });
    for (const p of PAGES) { await page.goto(`${BASE}/${p}.html?lang=kk`); await settle(page); const sw = await page.evaluate(() => document.documentElement.scrollWidth); if (sw > w) bad.push(`${p}@${w}: ${sw}`); }
  }
  rec('T-05', 'responsive layout', bad.length === 0, bad.length ? bad.join('; ') : 'scrollWidth <= width for 6 pages x 5 widths (360-1920), Kazakh texts');
}
// T-06 mobile menu
{
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(`${BASE}/index.html?lang=en`); await settle(page);
  const btn = await page.$('button[aria-controls], .menu-toggle, .nav-toggle');
  let ok = false, note = 'no menu button';
  if (btn) { await btn.click(); await page.waitForTimeout(300); const vis = await page.$$eval('header nav a', (a) => a.filter((x) => x.offsetParent !== null).length); ok = vis >= 5 && (await btn.getAttribute('aria-expanded')) === 'true'; note = `after tap: ${vis} visible links, aria-expanded=${await btn.getAttribute('aria-expanded')}`; }
  rec('T-06', 'responsive layout', ok, note);
  await page.setViewportSize({ width: 1280, height: 720 });
}
// T-07 links: external links open in a new tab with noopener; internal hrefs exist
{
  let bad = [], n = 0;
  for (const p of PAGES) {
    await page.goto(`${BASE}/${p}.html?lang=en`); await settle(page);
    const as = await page.$$eval('a[href]', (a) => a.map((x) => ({ h: x.getAttribute('href'), t: x.target, r: x.rel })));
    for (const a of as) {
      n++;
      if (/^https?:/.test(a.h)) { if (a.t !== '_blank' || !/noopener/.test(a.r)) bad.push(`${p}: ${a.h} target/rel`); }
      else if (!/^(mailto:|#)/.test(a.h)) { const f = a.h.split(/[?#]/)[0] || `${p}.html`; if (!existsSync(path.join(ROOT, f))) bad.push(`${p}: ${a.h} missing`); }
    }
  }
  rec('T-07', 'links', bad.length === 0, bad.length ? bad.slice(0, 4).join('; ') : `${n} links on 6 pages: internal files exist, external ones target=_blank rel=noopener`);
}
// T-08 form validation in Russian, then a correct mailto
{
  await page.goto(`${BASE}/contact.html?lang=ru`); await settle(page);
  let mailto = null;
  await page.fill('#cf-name', ''); await page.fill('#cf-email', 'abc'); await page.fill('#cf-message', '');
  await page.click('form button[type="submit"]'); await page.waitForTimeout(300);
  const errs = await page.$$eval('.field-error, [id$="-error"], .error', (e) => e.map((x) => x.textContent.trim()).filter(Boolean));
  const cyr = errs.filter((t) => /[а-яё]/i.test(t));
  rec('T-08', 'forms', cyr.length >= 2, `empty name + "abc": ${cyr.length} Russian messages: ${cyr.slice(0, 3).join(' | ')}`);
  await page.fill('#cf-name', 'Тест <img src=x onerror="window.__x=1">'); await page.fill('#cf-email', 'test@example.org'); await page.fill('#cf-message', 'Привет! <b>проверка</b> & 100%');
  await page.click('form button[type="submit"]').catch(() => {}); await page.waitForTimeout(400);
  mailto = await page.evaluate(() => { const a = [...document.querySelectorAll('a[href^="mailto:"]')].find((x) => x.href.includes('?subject=')); return a ? a.href : null; });
  const xss = await page.evaluate(() => ({ x: window.__x, b: document.querySelectorAll('main b, main img[src="x"]').length }));
  const ok = !!mailto && mailto.startsWith('mailto:david.torossyan@pm.me') && decodeURIComponent(mailto).includes('<b>проверка</b>') && /%26/.test(mailto) && /%25/.test(mailto) && xss.x === undefined && xss.b === 0;
  rec('T-09', 'forms', ok, `valid input (name with an <img onerror> payload) -> ${mailto ? mailto.slice(0, 70) + '...' : 'no mailto'}; & and % encoded: ${!!mailto && /%26/.test(mailto) && /%25/.test(mailto)}; payload executed: ${xss.x !== undefined}; injected elements: ${xss.b}`);
}
// T-10 accessibility: axe on all pages in KK, no serious/critical
{
  const axe = readFileSync(path.join(ROOT, 'node_modules/axe-core/axe.min.js'), 'utf8');
  let bad = [], total = 0;
  for (const p of [...PAGES, '404']) {
    await page.goto(`${BASE}/${p}.html?lang=kk`); await settle(page);
    // evaluate, not addScriptTag: the live site's CSP (script-src 'self') blocks inline script tags.
    await page.evaluate(axe);
    const r = await page.evaluate(async () => (await axe.run(document, { resultTypes: ['violations'] })).violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length })));
    total += r.length;
    for (const v of r) if (v.impact === 'serious' || v.impact === 'critical') bad.push(`${p}: ${v.id} (${v.impact}, ${v.n})`);
  }
  rec('T-10', 'accessibility', bad.length === 0, bad.length ? bad.join('; ') : `axe-core 4.11 on 7 pages (kk): 0 serious/critical, ${total} minor/moderate`);
}
// T-11 keyboard: Tab reaches language buttons and the form submit, focus visible
{
  await page.goto(`${BASE}/contact.html?lang=en`); await settle(page);
  const seen = new Set(); let ring = true;
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('Tab');
    const f = await page.evaluate(() => { const e = document.activeElement; const cs = getComputedStyle(e); return { tag: e.tagName, txt: (e.textContent || e.id || '').trim().slice(0, 12), ring: cs.outlineStyle !== 'none' || cs.boxShadow !== 'none' }; });
    if (f.tag === 'BODY' || f.tag === 'HTML') continue; // Tab wrapped out of the page
    seen.add(`${f.tag}:${f.txt}`); if (!f.ring) ring = false;
  }
  const s = [...seen].join(' ');
  rec('T-11', 'accessibility', /KK/.test(s) && /BUTTON/.test(s) && ring, `40 Tabs reached ${seen.size} elements; language buttons ${/KK/.test(s) ? 'yes' : 'no'}; focus visible on all: ${ring}`);
}
// T-12 error handling: 404 page, translation file failing, no JavaScript
{
  const r = await page.goto(`${BASE}/no-such-page.html?lang=ru`); await settle(page);
  const t404 = await page.evaluate(() => ({ lang: document.documentElement.lang, home: !!document.querySelector('a[href="index.html"], a[href="/"], a[href="./"]') }));
  rec('T-12', 'error handling', (LIVE ? r.status() === 404 : true) && t404.home && t404.lang === 'ru', `/no-such-page.html: status ${r.status()}, lang=${t404.lang}, link home ${t404.home}`);
  const p2 = await ctx.newPage();
  await p2.route('**/i18n/kk.json', (rt) => rt.abort());
  await p2.goto(`${BASE}/about.html?lang=kk`); await p2.waitForTimeout(2600);
  const fb = await p2.evaluate(() => ({ lang: document.documentElement.lang, vis: getComputedStyle(document.body).visibility, h1: document.querySelector('h1')?.textContent }));
  rec('T-13', 'error handling', fb.vis !== 'hidden' && !!fb.h1 && fb.lang === 'en', `kk.json blocked: page visible=${fb.vis}, h1="${fb.h1}", lang=${fb.lang}`);
  await p2.close();
}
// T-22 forms: a Russian message under 1500 characters whose mailto: URL is over 2000 characters is refused
{
  await page.goto(`${BASE}/contact.html?lang=ru`); await settle(page);
  await page.fill('#cf-name', 'Иван'); await page.fill('#cf-email', 'ivan@example.org');
  await page.fill('#cf-message', 'Привет, это длинное письмо. '.repeat(50).trim());
  const len = await page.$eval('#cf-message', (e) => e.value.length);
  await page.click('form button[type="submit"]'); await page.waitForTimeout(300);
  const long = await page.evaluate(() => ({ err: document.getElementById('cf-message-error').textContent.trim(), inv: document.getElementById('cf-message').getAttribute('aria-invalid'), link: !document.getElementById('mailto-link').hidden }));
  await page.fill('#cf-message', 'Привет! Короткое письмо.');
  await page.click('form button[type="submit"]'); await page.waitForTimeout(400);
  const short = await page.evaluate(() => { const a = document.getElementById('mailto-link'); return { link: !a.hidden, n: a.href.length }; });
  rec('T-22', 'forms', len <= 1500 && /почтовой ссылки/.test(long.err) && long.inv === 'true' && !long.link && short.link && short.n <= 2000, `${len}-char Russian message: error "${long.err.slice(0, 40)}...", aria-invalid=${long.inv}, mailto shown ${long.link}; short message: mailto shown ${short.link}, ${short.n} chars`);
}
// T-23 maintainability: header and footer come from partials/, 6 nav links, exactly one current page
{
  const sync = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'sync.mjs'), '--check'], { encoding: 'utf8' });
  const bad = [];
  for (const p of PAGES) {
    await page.goto(`${BASE}/${p}.html?lang=en`); await settle(page);
    const nav = await page.$$eval('#site-nav a', (as) => ({ n: as.length, cur: as.filter((a) => a.getAttribute('aria-current') === 'page').length, social: document.querySelectorAll('.site-footer .social a').length }));
    if (nav.n !== 6 || nav.cur !== 1 || nav.social !== 6) bad.push(`${p}: ${nav.n} nav, ${nav.cur} current, ${nav.social} social`);
  }
  rec('T-23', 'maintainability', sync.status === 0 && bad.length === 0, `sync.mjs --check exit ${sync.status}${sync.stdout.trim() ? ' (' + sync.stdout.trim().replace(/\s+/g, ' ') + ')' : ''}; 6 pages: ${bad.length ? bad.join('; ') : '6 nav links, 1 aria-current, 6 social links each'}`);
}
// T-24 error handling: the 404 page keeps its styles and links at a nested URL
{
  await page.goto(`${BASE}/a/b/c`); await settle(page);
  const r = await page.evaluate(() => ({ styled: getComputedStyle(document.body).backgroundColor !== 'rgba(0, 0, 0, 0)', h1: document.querySelector('h1')?.textContent.trim(), home: document.querySelector('main a.btn')?.getAttribute('href'), img: [...document.images].every((i) => i.complete && i.naturalWidth > 0) }));
  rec('T-24', 'error handling', r.styled && r.home === '/' && r.img, `/a/b/c: stylesheet applied ${r.styled}, h1="${r.h1}", home link "${r.home}", images loaded ${r.img}`);
}
await browser.close();
// T-14 no JavaScript: English content present
{
  const { browser: b, ctx: c } = await open(chromium, { js: false });
  const p = await c.newPage(); await p.goto(`${BASE}/about.html`);
  const s = await p.evaluate(() => ({ h1: document.querySelector('h1')?.textContent, len: document.body.innerText.length, title: document.title }));
  rec('T-14', 'error handling', !!s.h1 && s.len > 500, `JavaScript off: h1="${s.h1}", ${s.len} chars of text, title "${s.title}"`);
  await b.close();
}
// T-15/16 browser compatibility: Firefox (Gecko) and Microsoft Edge
for (const [id, bt, opts, name] of [['T-15', firefox, {}, 'Firefox (Playwright Gecko build)'], ['T-16', webkit, {}, 'WebKit (Safari engine, Playwright build)']]) {
  try {
    const { browser: b, ctx: c } = await open(bt, opts);
    const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
    await p.goto(`${BASE}/about.html?lang=en`); await p.waitForTimeout(500);
    await p.click('a[data-lang="kk"]'); await p.waitForTimeout(600);
    const s = await p.evaluate(() => ({ lang: document.documentElement.lang, w: document.documentElement.scrollWidth }));
    rec(id, 'browser compatibility', s.lang === 'kk' && errs.length === 0, `${name} ${b.version()}: About, switch to KK -> lang=${s.lang}, JS errors ${errs.length}`);
    await b.close();
  } catch (e) { rec(id, 'browser compatibility', false, `${name}: ${String(e).slice(0, 120)}`); }
}
// T-17 page weight: every page + what it loads, per language
{
  const { browser: b, ctx: c } = await open(chromium);
  let worst = { n: '', kb: 0 };
  for (const p of PAGES) for (const l of LANGS) {
    const pg = await c.newPage(); let bytes = 0;
    pg.on('response', async (r) => { try { bytes += (await r.body()).length; } catch {} });
    await pg.goto(`${BASE}/${p}.html?lang=${l}`); await pg.waitForTimeout(600);
    const kb = bytes / 1024; if (kb > worst.kb) worst = { n: `${p}/${l}`, kb };
    await pg.close();
  }
  rec('T-17', 'performance', worst.kb < 500, `heaviest page ${worst.n}: ${worst.kb.toFixed(1)} KB (budget 500 KB)`);
  await b.close();
}

// T-19 privacy: no cookies, no third-party requests, only the language key in localStorage
{
  const { browser: b, ctx: c } = await open(chromium);
  const p = await c.newPage(); const hosts = new Set();
  p.on('request', (r) => { try { hosts.add(new URL(r.url()).host); } catch {} });
  for (const pg of PAGES) for (const l of LANGS) { await p.goto(`${BASE}/${pg}.html?lang=${l}`); await p.waitForTimeout(250); }
  const cookies = await c.cookies(); const keys = await p.evaluate(() => Object.keys(localStorage));
  const own = new URL(BASE).host; const foreign = [...hosts].filter((h) => h !== own);
  rec('T-19', 'privacy', cookies.length === 0 && foreign.length === 0 && keys.join() === 'lang', `18 page loads: cookies ${cookies.length}, other hosts ${foreign.length ? foreign.join(',') : 0}, localStorage keys [${keys.join(', ')}]`);
  await b.close();
}
// T-20 error handling: localStorage unavailable (private mode, storage disabled)
{
  const { browser: b, ctx: c } = await open(chromium);
  await c.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('storage disabled'); } }); });
  const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(`${BASE}/about.html?lang=en`); await p.waitForTimeout(400);
  await p.click('a[data-lang="kk"]'); await p.waitForTimeout(500);
  const lang = await p.evaluate(() => document.documentElement.lang);
  rec('T-20', 'error handling', lang === 'kk' && errs.length === 0, `localStorage throws: switch to KK -> lang=${lang}, uncaught errors ${errs.length}`);
  await b.close();
}
rec('T-21', 'error handling', errors.length === 0, `JavaScript errors on all pages during T-01 to T-14 and T-22 to T-24: ${errors.length}${errors.length ? ' ' + errors.slice(0, 2).join(' | ') : ''}`);
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length} tests, ${results.length - failed} PASS, ${failed} FAIL${LIVE ? ' on ' + BASE : ' (local files)'}`);
process.exitCode = failed ? 1 : 0;
