# Code review: findings by severity

I reviewed only the pasted files: `index.html`, `contact.html`, `js/*.js`, `css/style.css`, `.htaccess` and `i18n/kk.json`. I did not see `about.html`, `projects.html`, `watches.html`, `privacy.html`, `404.html`, `en.json`, `ru.json`, `tools/check-i18n.js` or `tools/e2e.mjs`. So FR-05, FR-06, FR-07, FR-09 and FR-10 and the NFR-07 checker are only partly reviewed.

---

### 1. High: the 1500-character limit does not keep the `mailto:` URL short for Russian or Kazakh text
- **Where:** `js/contact.js`, `MSG_MAX = 1500`, `NAME_MAX = 100` and `buildMailto()`.
- **Why:** FR-08 sets the limits to keep the URL short. A Cyrillic character is 2 bytes in UTF-8, so `encodeURIComponent` turns it into 6 characters (`%D0%B0`).
  - A valid 1500-character Russian message becomes about 9,000 characters.
  - The name (up to 600), the localized subject and the reply-to line push it past 10,000.
  - Many mail handlers truncate long `mailto:` URLs or fail to open them. Classic Outlook through Windows URL handling breaks at about 2 KB. AC-05 can then fail for RU/KK even with valid input.
- **Fix:** Validate the final URL, not the character count. Build the URL inside the submit handler. If `url.length > 2000`, show a new localized error such as `contact.errMsgEncodedLong` next to the message field. Make the counter show the remaining encoded budget. Update the FR-08 wording to match.
- **Confidence:** The arithmetic is certain. The truncation thresholds of specific clients need verification on Windows (Outlook, Thunderbird, the Gmail handler) with a 1500-character Russian message.

### 2. High: the host's bot or JavaScript challenge likely breaks FR-11 and AC-09 on the deployed site
- **Where:** `.htaccess` header (InfinityFree) and the deployment target.
- **Why:** InfinityFree's free-plan security system answers clients without its `__test` cookie with a JavaScript challenge page (`aes.js`, then a reload).
  - Visitors with JavaScript disabled may see "requires JavaScript" instead of the English content, which fails AC-09.
  - Link-preview crawlers (Telegram, Slack, LinkedIn) and some search bots may get the challenge page instead of `<title>` and `og:*`, which fails FR-11.
  - Shipping English in the HTML does not help if the HTML is never served.
- **Fix:**
  - Test with `curl -sA "TelegramBot (like TwitterBot)" https://<site>/ | head -40`.
  - Test in a fresh browser profile with JavaScript disabled.
  - If the challenge appears, move to a static host without it (GitHub Pages, Cloudflare Pages or Netlify, with redirects and the 404 configured there). Otherwise, document this as a known deviation from FR-11 and AC-09.
- **Confidence:** Needs verification on the live URL.

### 3. High: Privacy is missing from the main navigation (FR-01, NFR-04)
- **Where:** `index.html` and `contact.html`, `#site-nav ul`, which has five `<li>` items.
- **Why:**
  - FR-01 requires all six pages to be reachable from the navigation bar. Privacy is only a footer link.
  - On the Privacy page, no item in the main navigation can carry `aria-current="page"`, so NFR-04's "current page is marked in the navigation" fails there.
  - The rule `.footer-links a[aria-current="page"]` suggests this was worked around rather than solved.
- **Fix:** Add `<li><a href="privacy.html" data-i18n="nav.privacy">Privacy</a></li>` to every page's `#site-nav`. Then check the 720–900 px range in KK and RU: `.site-nav ul` wraps, and six long labels plus the brand and language switch may wrap the header onto two or three rows. If they do, move the breakpoint up (for example to 900 px) in both `style.css` and `nav.js` (`matchMedia`). Alternatively, amend FR-01 to say "navigation bar or footer".
- **Confidence:** The missing link is certain. The header wrapping at 720 px needs verification.

### 4. Medium: a stale `?lang` in the URL overrides a newer saved choice (FR-03, AC-08)
- **Where:** `js/i18n.js`, `updateUrl()` (called from the click handler) together with `detect()` → `readUrl()` → `save()`.
- **Why:** Every in-page switch writes `?lang=xx` into the history entry, and on every load `?lang` wins and is re-saved.
  - Example: on About, choose RU. The URL becomes `about.html?lang=ru`. Go to Projects, choose KK, then press Back.
  - If the page is not restored from the back/forward cache, `detect()` reads `ru`, saves it, and the whole site flips back to Russian.
  - Bookmarks and reloads cause the same flip.
- **Fix:** Pick one of these:
  - Stop writing `lang` into the URL on switch (drop `updateUrl`). Optionally strip `?lang` with `replaceState` after reading it.
  - In `detect()`, prefer the saved value when `performance.getEntriesByType('navigation')[0]?.type` is `'back_forward'` or `'reload'`.
- **Confidence:** The logic is certain. Whether it shows up depends on back/forward cache eligibility, which needs verification.

### 5. Medium: the 404 page probably breaks at nested paths (FR-10)
- **Where:** `.htaccess` `ErrorDocument 404 /404.html`, and `404.html` (not provided).
- **Why:** Apache serves the body of `404.html` at the requested URL.
  - If `404.html` uses the same relative paths as the other pages (`css/style.css`, `js/i18n.js`, `index.html`), a request to `/a/b` loads `/a/css/style.css`. That returns the 404 HTML, which `nosniff` then blocks.
  - The result is an unstyled, untranslated page whose "home" link points to `/a/index.html`, which is another 404.
  - The comment in `i18n.js` about URL depth only covers the dictionaries, not the script and stylesheet themselves.
- **Fix:** Use root-absolute URLs in `404.html` (`/css/style.css`, `/js/i18n.js`, `/js/nav.js`, `/index.html` and so on), or add `<base href="/">`. Add an e2e case for `/x/y/z`.
- **Confidence:** Needs verification, because `404.html` was not provided.

### 6. Medium: the duplicated header and footer have already diverged (NFR-07)
- **Where:** `index.html` and `contact.html`, `.social` inside `.site-footer`.
- **Why:**
  - The index footer has six social links, including Instagram and Threads. The contact footer has four.
  - The Threads icon path differs between the index footer and the contact link list.
  - The header, navigation, language switch and footer are hand-copied into each of about seven files. Every future change (such as adding Privacy in finding 3) must be made seven times.
  - NFR-07's "HTML shared by all three languages" is met, but the shared parts across pages are not single-sourced.
- **Fix:** Pick one of these:
  - Add a tiny build step, for example `tools/build.js` that injects `partials/header.html` and `partials/footer.html` and sets `aria-current` per page.
  - At minimum, extend `tools/check-i18n.js` or `e2e.mjs` to fail when the `<header>` or `<footer>` blocks differ between pages, apart from the `aria-current` attribute.
- **Confidence:** Certain.

### 7. Medium: the content contradicts FR-04, FR-05 and FR-06
- **Where:**
  - `index.html` `.role`, `<meta name="description">` and `og:description` ("Software Engineering student").
  - `kk.json` `home.role`, `home.metaDesc` and `about.kbtuText`.
  - `index.html` `home.card1Text` and `kk.json` `home.card1Text` and `about.gammaText` ("HSM integrations").
- **Why:**
  - FR-04 and FR-05 say "KBTU CS student" and "KBTU, CS". The site says Software Engineering.
  - FR-06 says Gamma work is named only by its kind: cryptographic libraries and VPN infrastructure. "HSM integrations" is an extra technical detail beyond that, which is the kind of item an NDA reviewer flags.
- **Fix:** Either change the texts in the HTML and all three JSON files, or amend FR-04, FR-05 and FR-06. Remove "HSM integrations" unless the employer has cleared it, and add a grep for "HSM" to the checker.
- **Confidence:** The mismatch is certain. Whether HSM is acceptable is your decision.

### 8. Medium: the `hreflang` setup is weak for search engines and link previews (FR-11)
- **Where:** `index.html` and `contact.html`, `<link rel="alternate" hreflang=… href="index.html?lang=kk">`.
- **Why:**
  - Google requires fully qualified URLs in `hreflang`, and relative ones may be ignored.
  - There is no `rel="canonical"`, so `?lang=en` and the bare URL compete as duplicates.
  - The `?lang=ru` and `?lang=kk` URLs serve English HTML until JavaScript runs. Engines with limited JavaScript rendering (relevant for Yandex in RU/KZ) and every preview bot will see English under a Russian or Kazakh `hreflang`.
  - There is no `og:url` or `og:image`, so previews have no photo.
- **Fix:**
  - Use absolute URLs (`https://<domain>/index.html?lang=kk`).
  - Add a canonical per page, plus `og:url` and `og:image` (`/img/me.webp`; note that some previewers do not support WebP, so test it).
  - Accept and document that RU/KK are rendered client-side, or pre-render per-language HTML at build time. Pre-rendering conflicts with NFR-07's single-HTML rule, so that rule would need adjusting.
- **Confidence:** The missing absolute URLs and canonical are certain. The indexing behaviour needs verification in Search Console or Yandex Webmaster.

### 9. Low: focus order differs from visual order in the mobile header (WCAG 2.4.3)
- **Where:** `css/style.css` `@media (max-width: 719.98px)`, where `.lang-switch { order: 2 }` and `.js .menu-toggle { order: 3 }` sit on top of DOM order brand → `.menu-toggle` → `#site-nav` → `.lang-switch`.
- **Why:** Visually the order is brand, KK/RU/EN, Menu. The Tab order is brand, Menu, (navigation), KK/RU/EN.
- **Fix:** Move `.lang-switch` before `.menu-toggle` in the HTML and drop the `order` overrides, or place the toggle last visually. Keep `#site-nav` right after the toggle in the DOM so Tab moves from the button into the opened menu.
- **Confidence:** Certain.

### 10. Low: the language links have cryptic accessible names
- **Where:** `.lang-switch a`, where the visible text is "KK", "RU" and "EN", and the full name is only in `title`.
- **Why:**
  - Screen readers typically announce "K K, link". `title` is not reliably exposed, and it is invisible to touch and keyboard users.
  - AC-03's Kazakh speaker may not recognise "KK" (Kazakh users more commonly see "ҚАЗ").
- **Fix:** Use `<a …><span aria-hidden="true">KK</span><span class="sr-only">Қазақша</span></a>`. Keep the visible label as the start of the name, or use `aria-label="KK — Қазақша"` to satisfy WCAG 2.5.3. Consider "ҚАЗ" as the visible label.
- **Confidence:** Needs verification with NVDA or VoiceOver.

### 11. Low: `.htaccess` hardening gaps
- **Where:** `.htaccess`.
- **Why:**
  - `package.json`, `package-lock.json`, `.gitignore` and `LICENSE.md` are not blocked. This is minor information disclosure.
  - The HTTPS redirect sits inside `<IfModule mod_rewrite.c>`, so it silently disappears if the module is missing, which breaks NFR-06 without any error.
  - There is no HSTS, so the first request on a new network can still be downgraded.
  - The "remove this block if 500" comment means the CSP may also be removed silently.
- **Fix:**
  - Add `RewriteRule ^(package(-lock)?\.json|\.gitignore|LICENSE\.md)$ - [R=404,L]`.
  - Drop the `IfModule` wrapper around the redirect, so a missing module fails loudly.
  - Add `Header always set Strict-Transport-Security "max-age=31536000"` once HTTPS works.
  - Add e2e checks: `curl -sI http://<site>/` returns 301 to https, and the response includes the CSP header.
- **Confidence:** Certain. Whether InfinityFree honours `mod_headers` needs verification.

### 12. Low: the "Valid CSS" badge cannot work as written
- **Where:** footer `.badges`, the link to `https://jigsaw.w3.org/css-validator/check/referer` with `rel="noopener noreferrer"`.
- **Why:**
  - `check/referer` validates the page named in the `Referer` header, and `noreferrer` suppresses that header. The validator therefore shows an error.
  - Even without `noreferrer`, `Referrer-Policy: strict-origin-when-cross-origin` sends only the origin.
  - The badge's claim is also unverified: `text-size-adjust` and `-webkit-` properties usually produce validator warnings or errors.
- **Fix:** Link to `https://jigsaw.w3.org/css-validator/validator?uri=https://<domain>/css/style.css` (keeping `noreferrer`), and run the validator once before keeping the badge. Likewise, confirm the "~40 KB" figure on the 512KB badge against NFR-02 measurements.
- **Confidence:** The broken link is certain. The CSS validity needs verification.