# David Torossyan — personal website

A small static personal site: Home, About, Projects, Watches, Contact, Privacy and a 404 page,
in three languages (Kazakh, Russian, English). Dark theme, no framework, no build step,
no third-party requests.

- **Stack:** HTML5, one CSS file, vanilla JavaScript, system fonts, inline SVG icons.
- **Hosting:** static files. Live at https://se.dtorossyan.dev on David's VPS (nginx, Let's Encrypt);
  `.htaccess` holds the same rules for an Apache host such as InfinityFree.
- **Languages:** `i18n/en.json`, `i18n/ru.json`, `i18n/kk.json` with identical keys.
  The HTML ships complete English text, so every page reads without JavaScript.

## Structure

```text
index.html  about.html  projects.html  watches.html  contact.html  privacy.html  404.html
css/style.css          shared styles (dark theme, responsive from 360 px)
js/i18n.js             language detection, loading, switching (localStorage "lang", ?lang=)
js/nav.js              menu button under 1080 px
js/contact.js          Copy button + validated form that opens a mailto: link
i18n/{en,ru,kk}.json   all translatable texts
img/me.webp            photo, 400x400, < 40 KB, EXIF stripped (add it yourself)
.htaccess              301 to https, ErrorDocument 404, UTF-8, security headers
partials/              header.html and footer.html: the single source of the shared header/footer
tools/sync.mjs         copies partials/ into the pages (Node, no dependencies)
tools/check-i18n.js    translation checker (Node, no dependencies)
tools/e2e.mjs          end-to-end tests (Playwright; npm i first)
AGENTS.md              rules for coding agents
```

## How language selection works

1. `?lang=kk|ru|en` in the URL (a valid value is also saved),
2. otherwise the saved choice in `localStorage.lang`,
3. otherwise the browser language (kk / ru / en),
4. otherwise English. Unknown values are ignored.

The KK / RU / EN switch replaces the texts in place, sets `<html lang>`, the title and the meta
description, saves the choice and writes `?lang=` into the address bar, so the visitor stays on
the same page.

## Run locally

The pages load `i18n/*.json` with `fetch`, which does not work from `file://`.
Serve the folder over HTTP from the project root:

```bash
python -m http.server 8000
# then open http://localhost:8000/
```

Try `http://localhost:8000/about.html?lang=kk`. The local Python server does not read
`.htaccess`, so open `http://localhost:8000/404.html` directly to see the 404 page.

Check the translations:

```bash
node tools/check-i18n.js   # exits 1 if a key is missing or empty in any language
```

Change the header or footer only in `partials/`, then copy it into all seven pages:

```bash
node tools/sync.mjs          # rewrites the blocks between <!-- include:… --> markers
node tools/sync.mjs --check  # exits 1 if a page is out of date (run before committing)
```

The pages stay complete HTML, so the site works without running anything; the script only
refreshes the copies. After deploying, set `SITE_ORIGIN` in `tools/sync.mjs` to the public
URL and run it again, so the "Valid CSS" badge links to the validator for the live stylesheet.

Run the end-to-end tests (`npm i` once; `node_modules/` is not committed):

```bash
node tools/e2e.mjs                      # local files
node tools/e2e.mjs https://YOUR-DOMAIN  # the deployed site
```

## Prepare the photo

`img/me.webp` must be 400×400, under 40 KB, without metadata. With `cwebp`:

```bash
cwebp -q 75 -resize 400 400 -metadata none source.jpg -o img/me.webp
```

## Deploy to the VPS (live)

The nginx server block is `../deploy/nginx-se.dtorossyan.dev.conf` (the `.htaccess` rules in nginx
form; certbot added the TLS lines). Upload the same files as below into `/var/www/se.dtorossyan.dev`,
then run `nginx -t` and reload nginx. Certificate: `certbot --nginx -d se.dtorossyan.dev --redirect`.

## Deploy to InfinityFree (alternative)

1. Create a hosting account in the InfinityFree client area and attach your domain or a free
   subdomain.
2. **Enable HTTPS first:** in the client area, request the free SSL certificate for the domain,
   wait until it is issued and install it. The `.htaccess` redirect to `https://` is only safe
   once the certificate works.
3. Upload into `htdocs/` (File Manager or FTP, for example FileZilla with
   *Show hidden files* enabled so `.htaccess` is uploaded):
   - `*.html`, `css/`, `js/`, `i18n/`, `img/`, `.htaccess`
   - **do not** upload `tools/`, `partials/`, `node_modules/`, `package*.json`, `README.md`,
     `AGENTS.md`, `LICENSE.md`, `.gitignore`, `.git/`
     (`.htaccess` also blocks them, as a safety net).
4. Check the deployed site:
   - `curl -I http://YOUR-DOMAIN/` → `301` with `Location: https://YOUR-DOMAIN/`
   - `https://YOUR-DOMAIN/does-not-exist` → the 404 page with status 404
   - each page with `?lang=kk`, `?lang=ru`, `?lang=en`
   - DevTools → Network, cache disabled: total transfer per page < 500 KB, no third-party hosts
5. If the site answers **500 Internal Server Error** after uploading `.htaccess`, remove the
   `mod_headers` block from `.htaccess` (some hosts forbid `Header` in `.htaccess`).

## Privacy

The site sets no cookies, has no analytics or trackers and stores only the language choice in
`localStorage`. The host may set its own technical cookie and keep server logs; the Privacy page
says so.

## Licence

CC BY-NC-SA 4.0, see `LICENSE.md`. No third-party template, framework, font, icon set or image is reused.
