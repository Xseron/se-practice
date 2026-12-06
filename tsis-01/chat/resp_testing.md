# E2E Suite Review Against the Acceptance Criteria

**Verdict:** All 17 tests pass, but the suite is weaker than it looks.

- **Content requirements have no tests.** FR-04 to FR-09 are not checked at all.
- **Some values are printed but never checked.** The 404 page's language and the page titles appear in the output but no assertion uses them.
- **Some thresholds are looser than the criteria.** T-04 allows up to 6 untranslated strings, and T-06 accepts 5 or more links.
- **Several checks quietly do nothing in one of the two modes** (local files vs. deployed site).

## 1. Suite-wide problems

| Problem | Effect |
|---|---|
| `errors` (from `pageerror`) is collected but never fails a test. | JavaScript exceptions on any page go unnoticed. |
| T-01's link-status check runs only in live mode. T-12's status check is `LIVE ? … : true`. | Locally, T-01 only checks `aria-current`, and T-12 never checks the status. |
| In live mode, T-04 and T-07 still read files from local disk. | The deployed site's texts and links are not what gets tested. |
| T-15/16: the comment says Edge but the test runs WebKit. `s.w` is measured but never asserted. | The layout check in other browsers is missing. |
| T-09: `click(...).catch(() => {})` | A broken submit button is hidden. |

## 2. Tests that are too weak

| Test → criterion | Weakness | Proposed test (steps → expected result) |
|---|---|---|
| **T-01** → FR-01, NFR-04 | Never checks that all six destinations exist. T-06 found only 5 header links, so Privacy is probably footer-only, which conflicts with FR-01's "navigation bar". The title match mentioned in the comment is not implemented. | On each page, collect the navigation hrefs and click each one → the set equals the 6 pages, and each target's `<title>` matches. Then fix either the site or FR-01. |
| **T-02** → FR-02, AC-03 | Tests only About and only EN→KK. The title is not asserted. "No missing-glyph boxes" is not tested (`innerText` contains the letters even when they render as boxes). | For 6 pages × 3 target languages, click the switch → same pathname, `html lang` equals the target, `title` equals the JSON title. Screenshot a span containing `әғқңөұүһі` in all 3 engines and compare it to an approved baseline → it matches. |
| **T-03** → FR-03, AC-08 | Only checks within one session. Precedence and unknown values are untested. | (a) Choose RU, save `storageState`, open a new context → page is `ru`. (b) Stored `ru` plus `?lang=en` → `en`, and storage becomes `en`. (c) Fresh context with `locale: 'kk-KZ'` → `kk`; `'ru-RU'` → `ru`; `'de-DE'` → `en`. (d) Stored `ru` plus `?lang=xx` → `ru`, storage unchanged. |
| **T-04** → AC-07, NFR-07 | Allows 6 strings identical to English (AC-07 says none). A missing key passes, because `undefined !== en[k]`. It never runs `check-i18n.js` and never looks at the rendered page. | Run `node tools/check-i18n.js` → exit code 0. On a temporary copy of `ru.json` with one key deleted, and another with one key emptied → non-zero exit. Render About and Projects in RU and scan the text nodes in `main` for Latin words of 4+ letters not on an allow-list of proper nouns → 0. |
| **T-05** → NFR-01 | Tests KK only. "No clipped text" is not tested. The menu-collapse breakpoint is not tested. | Test all 3 languages plus the 404 page. For every element with `overflow:hidden` or an ellipsis, `scrollWidth <= clientWidth`. At 719 px the menu button is visible; at 720 px it is hidden and the navigation links are visible. |
| **T-06** → AC-04, NFR-04 | Home in English only. Accepts 5 or more links. `offsetParent` does not prove a link is reachable. | On every page at 375 px, tap the menu button, then tap each link → the target page loads (2 taps). Each link's bounding box is inside the viewport. `scrollWidth <= 375` while the menu is open. Escape closes the menu and sets `aria-expanded=false`. |
| **T-08** → AC-05, FR-08 | Counts any 2 Cyrillic messages. It does not check which fields they belong to, their placement, that nothing is sent, boundary values, or KK/EN. | Empty name, `abc`, valid message → exactly the name and e-mail fields have `aria-invalid=true` and an error linked by `aria-describedby`. The message field has no error. No `mailto:` is generated. Boundaries: name 0/1/100/101, message 9/10/1500/1501, e-mail `x@y.z` (valid), `x@y` and `a b@c.d` (invalid) → accepted or rejected as specified, with messages in KK and EN as well. |
| **T-09** → AC-05, NFR-06 | Checks only the message, not the name or e-mail. It may pick up a link that existed before submit. The encoding of `&` and `%` is not asserted. | Before submit, assert no `mailto:?subject=` link exists. After submit, parse the URL: the recipient is david.torossyan@pm.me and the decoded body contains the name, e-mail and message exactly. The raw href contains `%26` and `%25` and no raw `&` inside the values. No `<b>` element appears in the page. |
| **T-10** → NFR-03 | Runs only in KK, on desktop, with the menu closed and no form errors shown. | Run axe in RU and EN, at 375 px with the menu open, and on Contact with errors shown → 0 serious or critical violations. |
| **T-11** → NFR-03 | `/BUTTON/` matches any button. A ring counts as present if `outlineStyle != none`, even with 0 px width or a transparent colour. Contact page only, and nothing is activated. | On every page, Tab through all elements → each focused element has `outlineWidth >= 2px` and a ring colour with at least 3:1 contrast to the background. Enter on KK → `lang=kk`. At 375 px, Enter on the menu button opens it. Enter on submit runs validation. |
| **T-12** → FR-10 | The 404 page's `lang=ru` is printed but not asserted. `.htaccess` is never exercised locally. | Store `ru`, open `/no-such-page` → `lang=ru`, Cyrillic `h1`, and the home link opens Home in RU. Live: status 404, and `/a/b/c` returns 404 with the CSS applied (relative paths still work). |
| **T-13** | `lang` is not asserted. | Same steps → `lang=en`, which matches the fallback content. |
| **T-14** → AC-09, FR-11 | About only. The title and navigation are not asserted. | With JavaScript off, check all 6 pages plus 404 → `h1` present, title equals the `en.json` title, the header navigation links to all pages, and the meta description is not empty. |
| **T-15/16** | Only the language switch is tested. | In Firefox and WebKit, run T-05's widths and the T-08/09 form flow. In WebKit with the iPhone device profile, tap the menu → same results as in Chromium. |
| **T-17** → NFR-02 | Uses local files and decoded size, not the deployed site with transferred size. Lazy-loaded images are missed. The photo is never checked. | Live, with the cache disabled through CDP, scroll each page to the bottom and sum the transferred bytes → under 500 KB. Fetch the photo → under 40 KB, with no `EXIF` chunk in the WebP. |

## 3. Requirements with no test

| Requirement | Proposed test (steps → expected result) |
|---|---|
| **FR-04, AC-01** | At 1280×720, open Home in each language → the name, the role equal to its JSON value, KBTU, and the photo (`naturalWidth > 0`) all have `boundingBox.bottom <= 720`. `main` links to `projects.html` and `contact.html`. |
| **FR-05** | Open About in each language → the text contains the localized forms of KBTU/CS, РФМШ, Gamma Technologies, JaiSite, 20, Black Ice and Almaty. |
| **FR-06, AC-02** | Open Projects in each language → exactly 7 project cards whose names equal the required list. Each description has 40 words or fewer and a non-empty stack, and has either an `https` link or the localized "no public link". The Gamma block has no links and mentions only cryptographic libraries and VPN infrastructure. |
| **FR-07** | Open Watches in each language → the intro paragraph and the "what I look for" text are not empty and differ between languages. No price pattern appears (`/[$€₸₽]|\d+\s?(USD|KZT|тг|руб)/`). |
| **FR-08** (contacts, Copy) | Open Contact in each language → links to `t.me/`, `github.com/` and `linkedin.com/`, plus `mailto:david.torossyan@pm.me`, and the address shown as text. Grant clipboard permission and click Copy → `navigator.clipboard.readText()` returns the address, and the confirmation appears in the current language. |
| **FR-09, AC-06** | Open Privacy in each language → it contains the rendered JSON texts for: language choice only in localStorage, no cookies, no trackers, the host's logs and technical cookie, and a contact link. |
| **FR-11** (title, meta, hreflang) | For 6 pages × 3 languages → `title` and the meta description equal the JSON values and differ between languages. The raw HTML (fetched with `request.get`, not the DOM) contains `<link rel=alternate>` entries for `kk`, `ru` and `en`. |
| **NFR-03** (alt) | On every page → every `img` has an `alt` attribute. Decorative images have `alt=""`. Content images have a non-empty `alt` that is not a filename, and the photo's `alt` names David. |
| **NFR-05** | In a fresh context, visit every page in every language, switch language and submit the form → `ctx.cookies()` is empty, every request goes to the site's own host, and the only localStorage key is the language key. Also grep the repository and `git log -p` for phone, IIN/student-ID and address patterns → no matches. |
| **NFR-06** | Live: `GET http://…/about.html` with no redirects followed → 301 with `Location: https://…/about.html`. Run `gitleaks detect` over the full history → 0 findings. Submit the name `<img src=x onerror="window.__x=1">` → `window.__x` is undefined. Static grep for `innerHTML` or `insertAdjacentHTML` taking form values → none. |

## 4. Missing test categories

- **Deployed-site checks.** Run the full suite against the live URL after every deploy. Expected: HTML and JSON are served with `charset=utf-8`, the certificate is valid, there is no mixed content, the 404 and 301 behave as above, and live link statuses are 200. Today only T-01 and T-12 do anything special in live mode.
- **Global error handling.** Fail any test on a `pageerror`, a console error, or any response with status 400 or higher (except the deliberate 404). Expected: none across all pages and languages.
- **Storage unavailable.** Use `addInitScript` to make `localStorage` throw, then open About and switch to KK. Expected: the page renders, the switch works for that page, and there are no uncaught errors (as in Safari private mode or with storage disabled).
- **External link health.** Do a weekly HEAD or GET of all external links on Projects and Contact. Expected: status below 400. This should run separately so that slow third-party sites don't make the main suite flaky.