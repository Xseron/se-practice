# AGENTS.md — rules for coding agents

## Scope

Static personal website of David Torossyan, served as static files (live: nginx on David's VPS at se.dtorossyan.dev;
`.htaccess` keeps the same rules for an Apache host).
You may edit: `*.html`, `partials/*.html`, `css/style.css`, `js/*.js`, `i18n/*.json`, `.htaccess`, `tools/`,
`README.md`, `AGENTS.md`.
Out of scope: frameworks, build steps, package managers, server-side code (PHP), CDNs,
web fonts, analytics, cookies.

## Commands

```bash
python -m http.server 8000      # serve locally, open http://localhost:8000/
node tools/check-i18n.js        # must exit 0 before any commit
```

There is no build and no dependency install. Node is used only for the checker.

## Hard rules

1. **Facts:** use only the facts already on the site. Never invent projects, stacks, dates,
   watch models, prices, opinions or achievements. If something is missing, leave it out and
   ask.
2. **Personal data:** never add a student ID, phone number, home address, grades, documents
   or the personal (non-public) e-mail. The only e-mail on the site is `david.torossyan@pm.me`.
3. **NDA:** Gamma Technologies work is described only by kind (cryptographic libraries, VPN
   infrastructure, HSM integrations). No clients, products, code or screenshots.
4. **No third-party requests:** no CDN, font, icon library, analytics, embeds or external
   images. Icons are inline SVG with `aria-hidden="true" focusable="false"`.
5. **Security:** never use `innerHTML`, `outerHTML`, `insertAdjacentHTML` or
   `document.write`. User input goes to the page only via `textContent`, to URLs only via
   `encodeURIComponent`. No inline scripts or inline `style` attributes (CSP is `'self'`).
6. **Budget:** each page under 500 KB transferred, the photo under 40 KB.

## Conventions

- **Texts:** every visible string lives in `i18n/en.json`, `ru.json`, `kk.json` with identical
  flat keys `page.camelCase` (`common.*`, `nav.*`, `footer.*` for shared texts).
  Add a key to all three files in the same change.
- **English in HTML:** the English text in the HTML must equal `en.json` (no-JS and link
  previews show the HTML). Mark it with `data-i18n="key"`; attributes with
  `data-i18n-attr="aria-label:key;alt:key"`.
- **Page meta:** `<html lang="en" data-page="X">` uses `X.metaTitle` and `X.metaDesc`.
- **Header/footer:** edit `partials/header.html` or `partials/footer.html`, never the copies
  between the `<!-- include:… -->` markers, then run `node tools/sync.mjs`
  (`--check` must exit 0 before a commit). `404.html` gets absolute paths via `{{root}}`.
- **Names:** proper names (David Torossyan, Gamma Technologies, JaiSite, project names, tech
  names) stay in Latin script in every language.
- **Kazakh:** use the proper letters ә ғ қ ң ө ұ ү һ і, never Russian look-alikes.
- **CSS:** one file, custom properties at the top, layout breakpoint `max-width: 719.98px`;
  the menu button breakpoint is `max-width: 1079.98px` (also in `js/nav.js`).
  Keep contrast ≥ 4.5:1 for text, ≥ 3:1 for controls and the focus ring.
- **External links:** `target="_blank" rel="noopener noreferrer"` plus the
  `common.newTab` screen-reader text.
- **JS:** plain ES2018+, IIFE per file, no globals except `window.I18N`.

## Acceptance criteria (check before you finish)

- [ ] `node tools/check-i18n.js` exits 0.
- [ ] `node tools/sync.mjs --check` exits 0.
- [ ] All seven pages exist, link to each other (nav + footer Privacy) and mark the current
      page with `aria-current="page"`.
- [ ] KK / RU / EN switch keeps the same page, updates `<html lang>`, title, meta description
      and `?lang=`; the choice survives a reload and other pages (localStorage `lang`).
- [ ] `?lang=xx` with an unknown value is ignored.
- [ ] With JavaScript disabled every page shows English text, title and navigation.
- [ ] At 360, 375, 720, 1280, 1920 px: `document.documentElement.scrollWidth <= innerWidth`,
      no clipped text; the menu button appears under 1080 px and opens/closes with keyboard
      (Enter/Space, Escape).
- [ ] Home at 1280×720: name, role (with KBTU) and photo visible without scrolling in all
      languages.
- [ ] Projects shows exactly: Cashually, Mochiron Auction, Mochiron Cars, JaiSite,
      Analizy Prosto, Alma Cup, Nairi — each ≤ 40 words, with stack and link or
      "no public link".
- [ ] Contact: empty name + `abc` e-mail shows two errors in the current language and opens
      nothing; valid input opens `mailto:david.torossyan@pm.me?subject=…&body=…` containing
      the name, e-mail and message.
- [ ] Privacy states: only the language in localStorage, no cookies set by the site, no
      trackers, host may set a technical cookie and keep logs, contact e-mail.
- [ ] axe: no serious or critical violations; visible focus ring on every control.
- [ ] Network tab: no request to another origin; total < 500 KB per page.
