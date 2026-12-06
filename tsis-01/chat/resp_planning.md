# Requirements review

## 1. Ambiguous or untestable items

| ID | Problem | Make it testable |
|---|---|---|
| **FR-02 / FR-03** | No precedence rule between `?lang`, localStorage and the browser language. First-visit default is undefined. Invalid `?lang=de` is undefined. | "Order: `?lang` (also saved), then localStorage, then `navigator.language` (kk/ru), then EN. An invalid value is ignored." |
| **FR-06** | "short accurate" is subjective, and "…" leaves the list open. | Fix the final project list. Description ≤ 40 words. Each item has name, description, stack, and a link or "private". |
| **FR-05 / FR-06** | "without NDA details" has no checklist. | "No client names, product names, code, screenshots or metrics from Gamma. Text approved by David (and ideally Gamma)." |
| **FR-07** | "presents the hobby" can't be verified. | Name the minimum content, e.g. an intro paragraph and ≥ 3 watches with name and a short note, in all three languages. |
| **FR-08** | The validation rules aren't stated. | Name required (1–100 chars), e-mail matches `x@y.z`, message 10–1500 chars. The 1500 limit keeps the `mailto:` URL under ~2000 chars. Error appears next to the field. |
| **FR-10** | Depends on server config. | Add "configured via `.htaccess` `ErrorDocument 404`". Test with `/nonexistent`: status 404 and localized text. |
| **NFR-01** | "works" is vague. | Test widths 360/375/720/1280/1920: `document.documentElement.scrollWidth <= innerWidth`, no overlapping or clipped text. |
| **NFR-02** | Compressed or uncompressed? Cold or warm cache? | "Measured in DevTools Network, cache disabled, *transferred* column, on the deployed site, for every page in every language." |
| **NFR-03** | "meaningful alt" is subjective. Contrast rule is incomplete. "usable by keyboard" has no task list. | Decorative images get `alt=""`. Contrast 4.5:1 for text, 3:1 for large text, UI and the focus ring. Keyboard tasks: nav, menu, language switch and form submit, with no focus trap. Run axe on 7 pages × 3 languages. |
| **NFR-04** | "one click" contradicts the mobile collapsed menu (2 taps). The Contact rule is redundant. | "Desktop: 1 click to any page. Below 720 px: at most 2 taps (menu + link)." |
| **NFR-06** | "Only over HTTPS" doesn't say how. | "`http://` returns a 301 redirect to `https://` (via `.htaccess`). Form values are encoded with `encodeURIComponent`. No `innerHTML` with user input (grep check)." |
| **NFR-07** | No pass/fail result defined. | "`node check-i18n.js` exits non-zero if any key is missing or empty in any language." |
| **AC-01** | Viewport height is missing. The literal "Go developer" fails in KK/RU. | "At 1280×720 in each language, the name, the localized role, KBTU and the photo are above the fold." |
| **AC-02** | No check for broken links or security. | "Every link returns HTTP 200 and uses `target="_blank" rel="noopener"`." |
| **AC-03** | "display correctly" is vague. | "No missing-glyph boxes in Chrome on Windows and on Android." |
| **AC-05** | "opens a pre-filled e-mail" depends on the tester's machine having a mail client. | Check the generated `mailto:` href: to, subject and body contain the three values. Add a fallback (see §2). |
| **AC-07 vs US-07** | AC-07 tests language persistence (FR-03), not the teacher reading education and projects in RU/EN. | Move AC-07 to FR-03. Add an AC for US-07: "About and Projects in RU and EN have no untranslated or fallback strings (check script passes)." |
| **US-05** | "so that my message actually reaches David": `mailto:` can't guarantee delivery. | Reword to "…so that my e-mail client opens with a correct message." |
| **Missing ACs** | No acceptance criteria for FR-10, NFR-02 or NFR-05. | Add one Given/When/Then for each. |

## 2. Missing requirements

1. **No-JS and SEO behaviour (most important).** If the text is injected from JSON, a visitor or crawler without JS sees an empty page, and link previews (Telegram, LinkedIn) show nothing. Add a requirement:
   - each HTML page ships complete default-language text (or you generate static `/kk/ /ru/ /en/` pages);
   - `<title>` and `meta description` change with the language;
   - add `hreflang` and Open Graph tags.
2. **Mail-client fallback.** Many visitors use webmail and have no mail client. Show the address visibly with a "copy" button, plus a hint if nothing opens.
3. **Kazakh translation quality.** This is listed as a risk but has no requirement or backlog item. Add: "KK texts reviewed by a native speaker before release."
4. **Supported browsers.** For example, the last 2 versions of Chrome, Firefox and Safari, plus Android Chrome.
5. **Hosting reality in the privacy text.** See §4.1.

## 3. Is the backlog realistic for one day?

Not as written. Iteration 1 alone holds design, UML, architecture, the i18n engine and three pages in three languages, which is roughly 6–8 h. Iteration 2 adds three more pages, a full test pass and deployment.

Specific problems:
- **InfinityFree is the schedule risk.** New accounts can take hours (they state up to 72 h) before the site resolves, and SSL issuance adds more. Move "create account + request SSL" to the **start of iteration 1**.
- **Kazakh translation and review** is the real bottleneck and isn't estimated.
- **Priorities are inconsistent.**
  - Privacy (FR-09, US-06, and the basis of NFR-05) should be `must`.
  - Watches should be `should` or `could`.
  - The 404 page can be `could`.
- **What to cut if time runs out.** Trim "UML, architecture" to one sitemap and one component diagram. Then cut Watches first, never Privacy or the tests.
- Add hour estimates per item so overrun is visible mid-day.

## 4. Privacy risks

1. **"No cookies" may be false.** InfinityFree's anti-bot system sets a `__test` cookie (via `aes.js`) and the host keeps access logs with IP addresses. Verify on the deployed site. Then reword the Privacy page: "The site itself sets no cookies; the host may set a technical security cookie and keep server logs." Adjust NFR-05 and AC-06 to match.
2. **Photo metadata.** Strip EXIF data (GPS, device) before upload.
3. **Telegram can leak your phone number**, which contradicts the "phone omitted" decision. Set Telegram → Privacy → Phone number = Nobody, and restrict "Who can find me by my number".
4. **Inconsistency.** §3.2 makes Instagram and Threads public, but FR-08 lists only Telegram, GitHub and LinkedIn. Decide which applies. Instagram usually exposes much more personal life than a portfolio needs.
5. **Aggregation and location.** Full name, photo, age, school, university and a named hackerspace in Almaty together point to where you regularly are physically. This is acceptable if deliberate. A lower-risk option is "member of an Almaty hackerspace".
6. **Repository.** NFR-05 says "source". Explicitly include **git history**, drafts and original images, especially anything mentioning the student ID. Run a search over the full history before making the repo public.
7. **NDA.** Even "kind of work" plus the employer name can identify a client. Get Gamma's OK on the exact wording.
8. **Stale data.** "Age 20" will become wrong. Accept that and add it to a yearly check, or drop the age.