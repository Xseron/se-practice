# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

> **Authorship of this file.** Prompts and responses are verbatim from `chat/` (`turn_*.txt`, `resp_*.md`). The *My evaluation* texts were drafted by Claude Code (`claude-opus-5-5`) from the session record and David's decisions, as disclosed in `AI_USAGE.md`; David reads and corrects them before submitting.

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Claude Opus 5.5 (`claude-opus-5-5`) via Claude Code headless mode (`claude -p --tools "" --safe-mode --no-session-persistence`): a fresh session with no file or web access, so it saw only the prompt. The prompt was assembled and sent by the Claude Code agent working with David (see AI_USAGE.md) |
| Date | 2026-12-06 |
| Context given (files, requirements, constraints) | §1–§3 draft of this report: baseline, FR/NFR, user stories, acceptance criteria, two-iteration backlog, personal-data table |

### Prompt

```text
I am planning a three-language (Kazakh, Russian, English) personal portfolio website, static HTML/CSS/JS on free InfinityFree hosting, under 500 KB per page. Below are my baseline, functional and non-functional requirements, user stories, acceptance criteria, backlog and personal-data decisions. Review them as a requirements engineer: (1) which requirements or acceptance criteria are not testable or ambiguous, and how to make them testable; (2) what important requirement is missing for this kind of site; (3) whether the backlog split into two iterations is realistic for one person in one day; (4) any privacy risk in my personal-data decisions. Be concise and concrete. Do not rewrite everything; list issues with IDs.

  ## 2. Task 1 — requirements baseline and Agile plan

  ### 2.1 Baseline

| | |
| --- | --- |
| Target audience | employers and clients (hiring, freelance orders through JaiSite) and KBTU teachers (a study portfolio) |
| User goals | in under a minute learn who David is (KBTU CS student, Go developer), see real projects, and find a working contact; a teacher checks the course requirements in any of the three languages |
| Scope | a multi-page static site: Home, About, Projects, Watches (hobby), Contact, Privacy; three full language versions; a contact form that opens the visitor's mail client |
| Constraints | free InfinityFree hosting (static files and PHP, no outgoing mail on the free plan); every page under 500 KB in total (the 512KB Club idea); no money spent; no student ID, phone, address, grades or documents |
| Risks | machine-translated Kazakh reading unnaturally; a heavy photo breaking the 500 KB budget; InfinityFree SSL delayed; NDA work at Gamma Technologies described in too much detail |
| Exclusions | no login, no blog/CMS, no database, no analytics or trackers, no grades or completed subjects, no future plans section, no phone or address |

  ### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The site has six pages: Home, About, Projects, Watches, Contact, Privacy, reachable from a navigation bar on every page. |
| FR-02 | Every page offers a language switch KK / RU / EN; switching keeps the visitor on the same page. |
| FR-03 | The chosen language is remembered between pages and visits (localStorage) and can be forced with `?lang=kk|ru|en` in the URL. |
| FR-04 | Home shows the name, a one-line role (Go developer, KBTU CS student), the photo and links to Projects and Contact. |
| FR-05 | About shows education (KBTU, CS; previous school РФМШ), work at Gamma Technologies (without NDA details), JaiSite, age 20 and residency at the Black Ice hackerspace (Almaty). |
| FR-06 | Projects lists the public projects (Cashually, Mochiron Auction, JaiSite, Alma Cup, Nairi …) with a short accurate description, a stack and a link where one is public; NDA work is named only by its kind. |
| FR-07 | Watches presents the watch-collecting hobby in all three languages. |
| FR-08 | Contact lists Telegram, GitHub, LinkedIn and the e-mail david.torossyan@pm.me, and has a form (name, e-mail, message) that validates input in the current language and opens a pre-filled e-mail. |
| FR-09 | Privacy states in all three languages what the site publishes, that it stores only the language choice in the browser, and that it has no trackers. |
| FR-10 | A missing page shows a 404 page in the current language with a way back home. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | responsiveness | Every page works without horizontal scrolling from 360 px to 1920 px wide; the navigation collapses into a menu button under 720 px. |
| NFR-02 | performance | The total transfer size of any page (HTML, CSS, JS, JSON, images, no external fonts) stays under 500 KB; the photo under 40 KB. |
| NFR-03 | accessibility | Every image has a meaningful `alt`; text contrast at least 4.5:1 on the dark theme; the whole site is usable by keyboard with a visible focus ring; axe reports no serious or critical violation. |
| NFR-04 | usability | From any page the visitor reaches any other page in one click, and Contact in at most two clicks; the current page is marked in the navigation. |
| NFR-05 | privacy | No student ID, phone number, home address, grades or documents anywhere in the source or on the site; no cookies, analytics or third-party requests; only the language choice is stored, in localStorage. |
| NFR-06 | security | Served only over HTTPS; no secrets in the repository; form input is treated as text (never inserted as HTML) and only passed to a `mailto:` URL after encoding. |
| NFR-07 | maintainability | Texts live in one JSON file per language with identical keys; a check script reports any key missing in one language; HTML and CSS are shared by all three languages. |

  ### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As an employer, I want to see David's role and stack on the first screen, so that I know in seconds whether he fits the job. |
| US-02 | As a client, I want to see real projects with links, so that I can judge the quality of work before ordering. |
| US-03 | As a Kazakh-speaking visitor, I want to switch the whole site to Kazakh and stay on the page I was reading, so that I do not lose my place. |
| US-04 | As a phone user, I want the pages and the menu to fit my screen, so that I can read without zooming. |
| US-05 | As a visitor who wants to get in touch, I want a form that tells me clearly what is wrong with my input, so that my message actually reaches David. |
| US-06 | As a cautious visitor, I want to read what the site stores about me, so that I can trust it. |
| US-07 | As a KBTU teacher, I want to read the education and the projects in Russian or English, so that I can assess the portfolio. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | I open the Home page at 1280 px | the page loads | the name, "Go developer" and "KBTU" and the photo are visible without scrolling |
| AC-02 | US-02 | I am on Projects | I look at the public projects | each has a description and a stack, and every public link opens the project's site in a new tab |
| AC-03 | US-03 | I am on About in English | I press KK | the same About page is shown in Kazakh, `<html lang>` is `kk`, and Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) display correctly |
| AC-04 | US-04 | I open any page at 375 px | I tap the menu button | the navigation opens, every link is reachable, and the page has no horizontal scroll |
| AC-05 | US-05 | I am on Contact in Russian | I submit the form with an empty name and the e-mail `abc` | the form is not sent and Russian messages name both fields; with valid input it opens a pre-filled e-mail to david.torossyan@pm.me |
| AC-06 | US-06 | I open Privacy | I read it in any language | it says that only the language choice is stored (localStorage), that there are no cookies or trackers, and how to contact David |
| AC-07 | US-07 | I chose RU on one page | I open another page or come back later | it is shown in Russian without choosing again |

  ### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Requirements, content inventory, privacy decisions | §2, §3 | must | 1 | done |
| Design: sitemap, wireframes, UML, architecture | §4 | must | 1 | planned |
| Page shell, navigation, dark theme, i18n engine with kk/ru/en JSON | FR-01–FR-03, NFR-01, NFR-07 | must | 1 | planned |
| Home, About, Projects content in three languages | FR-04–FR-06, US-01, US-02, US-07 | must | 1 | planned |
| Contact page with validated mailto form | FR-08, US-05, NFR-06 | must | 2 | planned |
| Watches and Privacy pages, 404 page | FR-07, FR-09, FR-10, US-06 | should | 2 | planned |
| Tests, axe, HTML validation, 500 KB budget check, agentic review | §7, §8, NFR-02, NFR-03 | must | 2 | planned |
| Deploy on InfinityFree with HTTPS, release tag | §9 | must | 2 | planned |
| Watch photo gallery | FR-07 | could | 3 | not planned for launch |

  ### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name | public | the site is a personal portfolio; already public on LinkedIn and GitHub |
| Photo | public | David's own choice; already on his public site |
| Age (20) | public | David's choice; it explains the early-start projects |
| University and major (KBTU, CS) and previous school (РФМШ) | public | the brief asks for education; both already public |
| Employer (Gamma Technologies) and role | public | David's choice; public on LinkedIn; no NDA details |
| Black Ice hackerspace residency | public | David's choice |
| E-mail david.torossyan@pm.me | public | a professional address David gave for the site; not his university or personal inbox |
| Telegram, GitHub, LinkedIn, Instagram, Threads | public | David's own public accounts |
| Student ID | omitted | a private identifier (brief, slide 10); also kept out of the subdomain |
| Phone number and home address | omitted | unnecessary personal data; contact goes through e-mail and Telegram |
| Grades and completed subjects | omitted | grades are forbidden; David decided completed subjects are not needed |
| Future plans | omitted | David decided not to publish plans |
| Details of NDA projects at Gamma (clients, products, code) | omitted | covered by NDA; only the kind of work is named |
```

### Response

```text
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
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

**Right and used:**
- The precedence rule for `?lang` / localStorage / browser language became FR-03 word for word, and T-03 and T-13 test it.
- The missing no-JS/SEO requirement became FR-11 (English text in every HTML file, localized `<title>`/meta, `hreflang`); T-14 tests it.
- Moving "InfinityFree account + SSL" to the first backlog item (§2.4), and the warning that the host's anti-bot cookie makes "no cookies" false: the Privacy page now says "the site itself sets no cookies; the host may set a technical cookie and keep logs" (FR-09, AC-06).
- The Telegram phone-number leak (Privacy → Phone number = Nobody) went onto David's launch checklist; EXIF stripping is verified for `img/me.webp`.
- Measurable versions of NFR-01 (widths 360–1920, `scrollWidth`), NFR-02 (transferred bytes) and NFR-04 (two taps on mobile).

**Not used:**
- "≥ 3 watches with name and note" for FR-07: David has no models he wants listed, so FR-07 asks for an intro and "what I look for" instead.
- "member of an Almaty hackerspace" instead of naming Black Ice: David decided to name it and link it.
- "drop the age": David chose to keep "20".

**Verified:** the reworded requirements are in §2.2–§2.3 of commit `712599a`; each one now has a test in §7.1.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Claude Opus 5.5 (`claude-opus-5-5`) via Claude Code headless mode (`claude -p --tools "" --safe-mode --no-session-persistence`): a fresh session with no file or web access, so it saw only the prompt. The prompt was assembled and sent by the Claude Code agent working with David (see AI_USAGE.md) |
| Date | 2026-12-06 |
| Context given (files, requirements, constraints) | §2.2–§2.3 requirements, §3 facts and personal-data decisions, §4 sitemap/architecture/design decisions, stack and constraints, the list of files to produce |

### Prompt

```text
Act as a senior front-end developer. Build the first complete version of my personal website from the requirements, design and facts below.

Stack and constraints: static HTML5 + one CSS file + vanilla JavaScript, no framework, no build step, no CDN, no web fonts (system font stack), inline SVG icons; hosted on InfinityFree (Apache, static files); every page under 500 KB total; dark "tech" theme with good contrast (WCAG AA), visible focus ring, responsive from 360 px, menu button under 720 px.

Files to produce, each complete (no placeholders, no "..."):
index.html, about.html, projects.html, watches.html, contact.html, privacy.html, 404.html,
css/style.css, js/i18n.js, js/nav.js, js/contact.js,
i18n/en.json, i18n/ru.json, i18n/kk.json (identical keys; natural, correct Kazakh with ә ғ қ ң ө ұ ү һ і),
.htaccess (301 to https, ErrorDocument 404, UTF-8 charset), tools/check-i18n.js (Node; exits 1 if a key is missing or empty in any language),
README.md (what it is, how to run locally and deploy to InfinityFree), AGENTS.md (scope, commands, conventions, acceptance criteria for coding agents).

Output format, strictly: for every file a line `=== FILE: <path> ===` followed by one fenced code block with the whole file. After all files, a short list of limitations and what I must verify myself. Do not claim you tested anything.

  ### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The site has six pages: Home, About, Projects, Watches, Contact, Privacy, reachable from a navigation bar on every page. |
| FR-02 | Every page offers a language switch KK / RU / EN; switching keeps the visitor on the same page. |
| FR-03 | The chosen language is remembered between pages and visits (localStorage) and can be forced with `?lang=kk|ru|en` in the URL. Order: `?lang` (then saved), localStorage, the browser language (kk/ru), English; an unknown value is ignored. |
| FR-04 | Home shows the name, a one-line role (Go developer, KBTU CS student), the photo and links to Projects and Contact. |
| FR-05 | About shows education (KBTU, CS; previous school РФМШ), work at Gamma Technologies (without NDA details), JaiSite, age 20 and residency at the Black Ice hackerspace (Almaty). |
| FR-06 | Projects lists exactly these public projects: Cashually, Mochiron Auction, Mochiron Cars, JaiSite, Analizy Prosto, Alma Cup, Nairi; each with a description of at most 40 words, a stack, and a link or "no public link". Gamma work is named only by its kind (cryptographic libraries, VPN infrastructure), with no client, product or code. |
| FR-07 | Watches presents the watch-collecting hobby: an intro paragraph and what David looks for in a watch, in all three languages; no invented models or prices. |
| FR-08 | Contact lists Telegram, GitHub, LinkedIn and the e-mail david.torossyan@pm.me, and has a form: name 1–100 characters, e-mail `x@y.z`, message 10–1500 characters (keeps the `mailto:` URL short). Errors appear next to each field in the current language; valid input opens a pre-filled e-mail. The address is also shown with a Copy button for visitors without a mail client. |
| FR-09 | Privacy states in all three languages what the site publishes, that it stores only the language choice in the browser, and that it has no trackers. |
| FR-10 | A missing page shows a 404 page (`.htaccess` `ErrorDocument 404`) in the current language with a way back home.
| FR-11 | Every page ships complete English text in its HTML, so it reads without JavaScript and in link previews; `<title>` and the meta description change with the language; `hreflang` links name the three versions. | |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | responsiveness | At widths 360, 375, 720, 1280 and 1920 px every page has `scrollWidth <= innerWidth` and no clipped text; the navigation collapses into a menu button under 720 px. |
| NFR-02 | performance | The transferred size of any page in any language (HTML, CSS, JS, JSON, images; cache disabled; on the deployed site) stays under 500 KB; the photo under 40 KB, EXIF stripped. |
| NFR-03 | accessibility | Every image has a meaningful `alt`; text contrast at least 4.5:1 (3:1 for large text, controls and the focus ring); decorative images `alt=""`; the whole site is usable by keyboard with a visible focus ring; axe reports no serious or critical violation. |
| NFR-04 | usability | Desktop: any page is one click from any other; under 720 px at most two taps (menu, link). The current page is marked in the navigation. |
| NFR-05 | privacy | No student ID, phone number, home address, grades or documents anywhere in the source or on the site; the site itself sets no cookies and makes no third-party requests (no analytics, fonts or CDNs); it stores only the language choice, in localStorage. The Privacy page says that the host may set a technical cookie and keep server logs. |
| NFR-06 | security | `http://` answers with a 301 redirect to `https://` (`.htaccess`); no secrets in the repository or its history; form input is never inserted as HTML (no `innerHTML` with user data) and is passed to the `mailto:` URL only through `encodeURIComponent`. |
| NFR-07 | maintainability | Texts live in one JSON file per language with identical keys; `node tools/check-i18n.js` exits non-zero if a key is missing or empty in any language; HTML and CSS are shared by all three languages. |

  ### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As an employer, I want to see David's role and stack on the first screen, so that I know in seconds whether he fits the job. |
| US-02 | As a client, I want to see real projects with links, so that I can judge the quality of work before ordering. |
| US-03 | As a Kazakh-speaking visitor, I want to switch the whole site to Kazakh and stay on the page I was reading, so that I do not lose my place. |
| US-04 | As a phone user, I want the pages and the menu to fit my screen, so that I can read without zooming. |
| US-05 | As a visitor who wants to get in touch, I want a form that tells me clearly what is wrong with my input, so that my e-mail client opens with a correct message. |
| US-06 | As a cautious visitor, I want to read what the site stores about me, so that I can trust it. |
| US-07 | As a KBTU teacher, I want to read the education and the projects in Russian or English, so that I can assess the portfolio. |
| US-08 | As a returning visitor, I want the site to remember my language, so that I do not choose it on every page. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | I open the Home page at 1280 px | the page loads | at 1280 × 720, in each language, the name, the localized role, KBTU and the photo are visible without scrolling |
| AC-02 | US-02 | I am on Projects | I look at the public projects | each of the seven has a description and a stack, and every public link opens in a new tab with `rel="noopener"` |
| AC-03 | US-03 | I am on About in English | I press KK | the same About page is shown in Kazakh, `<html lang>` is `kk`, and the Kazakh letters ә, ғ, қ, ң, ө, ұ, ү, һ, і show with no missing-glyph boxes |
| AC-04 | US-04 | I open any page at 375 px | I tap the menu button | the navigation opens, every link is reachable, and the page has no horizontal scroll |
| AC-05 | US-05 | I am on Contact in Russian | I submit the form with an empty name and the e-mail `abc` | the form is not sent and Russian messages name both fields; with valid input the generated `mailto:` link is addressed to david.torossyan@pm.me and carries the three values |
| AC-06 | US-06 | I open Privacy | I read it in any language | it says that the site stores only the language choice (localStorage), sets no cookies and has no trackers, that the host may keep logs and a technical cookie, and how to contact David |
| AC-07 | US-07 | I read About and Projects in Russian, then in English | I look for untranslated text | there is none: `node tools/check-i18n.js` passes and no English string shows on the Russian pages |
| AC-08 | US-08 | I chose RU on one page | I open another page or come back later | it is shown in Russian without choosing again |
| AC-09 | US-01 | I open a page with JavaScript disabled | the page loads | its English text, title and navigation are all there |

  ### 4.1 Sitemap and wireframes

'''text
/ (index.html)            Home: name, role, photo, three cards, buttons to Projects and Contact
├── about.html            About: KBTU (CS), РФМШ, Gamma Technologies, JaiSite, Black Ice, age 20
├── projects.html         Projects: 7 public projects + Gamma work by kind (NDA)
├── watches.html          Watches: the watch-collecting hobby
├── contact.html          Contact: links, e-mail with Copy, validated form -> mailto:
├── privacy.html          Privacy statement (linked from every footer)
└── 404.html              Not found (via .htaccess), link back home
every page: header (logo, navigation, KK | RU | EN), footer (social links, Privacy)
any page + ?lang=kk|ru|en -> the same page in that language
'''

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `design/wireframe-desktop.svg` (Home at 1280 px) |
| Mobile | `design/wireframe-mobile.svg` (Home at 375 px, menu open) |

  ### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case or sequence | `design/use-case.puml` (use case) and `design/language-switch-sequence.puml` (sequence) |
| Structure | component or class | `design/components.puml` (component) |

  ### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | seven static HTML pages sharing one stylesheet (`css/style.css`) and three small scripts: `js/i18n.js` (texts), `js/nav.js` (menu button), `js/contact.js` (form) |
| Navigation | the same header on every page: logo to Home, five links with the current one marked (`aria-current="page"`), a menu button under 720 px; Privacy in the footer |
| Language switching | three buttons KK / RU / EN; `i18n.js` loads `i18n/<lang>.json` and replaces the text of every element with `data-i18n="key"`, sets `<html lang>`, the title and the meta description, saves the choice in localStorage and puts `?lang=` in the address, so the visitor stays on the same page; the HTML carries the English text as the no-JS default |
| Storage | none on a server: all content is static files; the browser keeps only the language (`localStorage.lang`); the form keeps nothing and opens the visitor's mail client |

  ### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | one set of HTML pages with the texts in `i18n/{kk,ru,en}.json`, filled in by JavaScript | three static copies of every page (`/kk/`, `/ru/`, `/en/`) | one place per text and no duplicated markup (NFR-07), against search engines and no-JS visitors seeing only English (mitigated by FR-11: English text in the HTML, `hreflang`) |
| 2 | a contact form that validates in the browser and opens a `mailto:` link | a PHP form that sends mail from InfinityFree | nothing to break or abuse on the server and no stored data (InfinityFree's free plan has no outgoing mail anyway), against depending on the visitor's mail client, so the address is also shown with a Copy button |
| 3 | system fonts, inline SVG icons, one 400 px WebP photo, no framework | a web font, an icon library or Tailwind/Bootstrap from a CDN | stays far under the 500 KB budget (NFR-02) and makes no third-party request (NFR-05), against a plainer look on systems without nice fonts |
| 4 | dark theme only | light theme with a dark toggle | David chose the dark tech look; one theme halves the contrast checks, against no light option for visitors who prefer it |

FACTS ABOUT DAVID (use only these; invent nothing; no student ID, phone, address, grades, future plans):
- Name: David Torossyan. Age 20. Lives in Almaty.
- Studies Computer Software Engineering at KBTU (Kazakh-British Technical University), Almaty.
- Previous school: РФМШ (Republican Physics and Mathematics School). There he was "Minister of Digital Development" of the school (Sep 2023 - May 2024): digitized school processes and founded the MPD programming community.
- Golang developer at Gamma Technologies since Oct 2025: cryptographic libraries, VPN infrastructure, HSM integrations (under NDA: name only the kind of work, no clients/products/code).
- Founder of JaiSite (2022 - now): websites, mobile apps, SEO, Telegram bots, full cycle. Started freelancing at 15, startup CTO at 16 (Myextra, Apr-Dec 2023), co-founder/CFO at QuantaSoil (Sep-Nov 2023).
- Tools he uses: Go, C, Python, Docker.
- Resident (member) of the Black Ice hackerspace in Almaty (https://blackice.kz/), an independent lab and community of IT enthusiasts.
- Hobby: collects wristwatches (no specific models are given: do not invent any).
- Public projects: Cashually (finance app: import statements from Kaspi, Freedom or Forte, get analytics, budgets, forecasts, multi-currency; Next.js, iOS; beta; https://cashually.site), Mochiron Auction (car auction aggregator for Copart and IAAI: search, CARFAX, delivery calculator, logistics to 13+ countries; Nuxt.js; https://mochironauction.com), Mochiron Cars (car sales platform with catalog, filters and CMS; Next.js, Directus; no public link), JaiSite (link-in-bio page builder; Next.js; open source; https://jai-site.kz), Analizy Prosto (simplified medical test ordering via the Invitro API; Django; no public link), Alma Cup (university sports tournament platform for Kazakhstan; https://almacup.kz), Nairi (website of the Association of Armenian Cultural Centers of Kazakhstan; https://nairi.kz).
- Contact: Telegram https://t.me/DavidCoding is his channel; personal Telegram link: use https://t.me/DavidCoding only. GitHub https://github.com/Xseron, LinkedIn https://www.linkedin.com/in/david-torossyan/, Instagram https://www.instagram.com/_davidster_/, Threads https://www.threads.com/@_davidster_, e-mail david.torossyan@pm.me
- Photo: img/me.webp, 400x400 px, already prepared.
```

### Response

```text
[... 3214 lines of code omitted: the files site/{index.html, about.html, projects.html, watches.html, contact.html, privacy.html, 404.html, css/style.css, js/i18n.js, js/nav.js, js/contact.js, i18n/en.json, i18n/ru.json, i18n/kk.json, .htaccess, tools/check-i18n.js, README.md, AGENTS.md} as committed in b55dc98]

---

  ## Limitations and what you must verify yourself

I have not run, tested or validated any of this; everything below needs checking.

**Content I could not take from the facts (please correct):**
- **Alma Cup and Nairi stacks** weren't given, so their cards show "not listed yet". Fill in the real stacks (AC-02 expects a stack on all seven).
- **Watches page:** the intro's second sentence and the four "what I look for" items are draft wording I wrote to satisfy FR-07. They aren't facts. Replace them with David's real criteria.
- **Role line:** it reads "Software Engineering student at KBTU", which matches the fact "Computer Software Engineering", instead of FR-04's literal "CS student". Change it if you prefer.
- **Name in RU/KK:** the name stays in Latin script on the RU/KK pages (the bio says "Давид"). If you want "Давид Тороссян"-style spelling, confirm the correct Cyrillic spelling first.
- **Hard-coded dates:** "20", "© 2026" and "Last updated: December 2026" will go out of date.
- **Kazakh proofreading:** have a native speaker proofread the Kazakh. "шаһар" was used on About so that AC-03 can see the letter һ. РФМШ appears as "РФММ" in Kazakh.

**Technical points to verify:**
- **hreflang links:** they are relative (`about.html?lang=kk`). Search engines expect absolute URLs, so replace them once the domain is known. Also add a canonical URL and an absolute `og:image` if you want image previews.
- **InfinityFree bot check:** it serves a JavaScript challenge (the `__test` cookie and an appended `?i=1`) to clients without cookies. Link-preview bots and crawlers may see that page instead of your HTML, which undermines FR-11 on the live site. Test with a Telegram or LinkedIn preview.
- **`.htaccess`:**
  - Enable SSL before uploading it.
  - Check that there's no redirect loop.
  - Check that `ErrorDocument 404` returns status 404.
  - If you get HTTP 500, remove the `mod_headers` block.
  - Check that the CSP doesn't break anything.
- **Language loading:** RU/KK visitors get a hidden page for up to 2 s while the JSON loads. If the load fails, the English HTML is shown.
- **mailto length:** a 1500-character Cyrillic message becomes roughly 9 KB once encoded. Some mail clients (especially on Windows) may truncate long `mailto:` URLs.
- **Copy button:** the Clipboard API needs HTTPS. On HTTP it falls back to `execCommand`, then to selecting the address.
- **Checker gap:** `check-i18n.js` doesn't confirm that the English text in the HTML matches `en.json`. Keep them in sync by hand.
- **Glyph and layout checks:** check Kazakh glyphs on Windows, Android and iOS. Run the scrollWidth checks at 360/375/720/1280/1920, keyboard-only navigation, axe, and a contrast checker. Measure the transferred size per page on the deployed site.
- **Photo:** `img/me.webp` must actually be under 40 KB with EXIF removed. Check with `exiftool img/me.webp`.
- **Design files:** the `design/` wireframes and PlantUML diagrams are referenced in your spec but weren't in the requested file list, so I didn't produce them.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

**Right:** a complete, working first version: seven pages, one shared CSS file, `i18n.js` with the FR-03 precedence, English text in the HTML for no-JS, a mailto form validated in the current language, `.htaccess` with the 301 and 404, and `AGENTS.md`. Committed unchanged as `b55dc98` (§5.1).

**Wrong (fixed in `169c3d4`, §5.2):**
- It invented content: the four "what I look for" watch criteria and the intro's second sentence. It said so in its limitations list. Replaced with David's real hobby text (mechanical/automatic, Japanese and Swiss watches).
- A footer line claiming the site was "hand-written" in HTML/CSS/JS was false for an AI-built site, so it was removed.
- Alma Cup and Nairi showed "stack not listed yet"; David gave the stacks (both Nuxt.js).

**Useful warnings it gave itself:** the mailto length for Cyrillic text, the InfinityFree bot challenge, relative `hreflang`. The first was fixed after the code review (§8.3 #2), the second is checked on the live site (§9), the third waits for the final domain.

**Verified:** html-validate (21 errors on the first output, 0 after fixes), axe, the e2e suite (§7.2–§7.3).

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Claude Opus 5.5 (`claude-opus-5-5`) via Claude Code headless mode (`claude -p --tools "" --safe-mode --no-session-persistence`): a fresh session with no file or web access, so it saw only the prompt. The prompt was assembled and sent by the Claude Code agent working with David (see AI_USAGE.md) |
| Date | 2026-12-06 |
| Context given (files, requirements, constraints) | output of the first e2e run (3 of 17 failing), a debug run listing elements without a focus ring, the full Edge launch error, the code of tests T-01, T-11 and T-16, the Privacy page header and footer |

### Prompt

```text
I am testing my static personal website with a Node script that uses Playwright 1.57 (tools/e2e.mjs). Three of 17 tests fail. For each failure, tell me whether the site or the test is wrong, the most likely root cause, and the smallest fix. Be concrete; do not rewrite the whole script.

===== Test output =====
FAIL  T-01  navigation             privacy: no aria-current
PASS  T-02  language switching     after KK on About: /about.html?lang=kk, lang=kk, title="Мен туралы — David Torossyan", Kazakh letters found 9/9 (әғқңөұүһі)
PASS  T-03  language switching     projects.html opened without ?lang after RU on Home: lang=ru
PASS  T-04  language switching     strings identical to English in ru/kk: 0 ()
PASS  T-05  responsive layout      scrollWidth <= width for 6 pages x 5 widths (360-1920), Kazakh texts
PASS  T-06  responsive layout      after tap: 5 visible links, aria-expanded=true
PASS  T-07  links                  125 links on 6 pages: internal files exist, external ones target=_blank rel=noopener
PASS  T-08  forms                  empty name + "abc": 3 Russian messages: Введите имя. | Введите e-mail в формате name@example.com. | Сообщение должно содержать не менее 10 символов.
PASS  T-09  forms                  valid input -> mailto:david.torossyan@pm.me?subject=%D0%A1%D0%BE%D0%BE%D0%B1%D1%89%D0%B5%D0%BD%D0%B8%D0%B5%20%D1%81%20%D1%81%
PASS  T-10  accessibility          axe-core 4.11 on 7 pages (kk): 0 serious/critical, 0 minor/moderate
FAIL  T-11  accessibility          40 Tabs reached 28 elements; language buttons yes; focus visible on all: false
PASS  T-12  error handling         /no-such-page.html: status 404, lang=ru, link home true
PASS  T-13  error handling         kk.json blocked: page visible=visible, h1="About me", lang=en
PASS  T-14  error handling         JavaScript off: h1="About me", 1562 chars of text, title "About — David Torossyan"
PASS  T-15  browser compatibility  Firefox (Playwright Gecko build) 144.0.2: About, switch to KK -> lang=kk, JS errors 0
FAIL  T-16  browser compatibility  Microsoft Edge (installed): Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> C:\Program Files (
PASS  T-17  performance            heaviest page contact/kk: 36.1 KB (budget 500 KB)

17 tests, 14 PASS, 3 FAIL (local files)

===== Debug run: elements without a focus ring while tabbing through contact.html =====
NO RING {"tag":"BODY","cls":"","txt":"Skip to content ...","outline":"none 0px","shadow":"none"}

===== Edge launch error (full) =====
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe --disable-field-trial-config --disable-background-networking --disable-background-timer-throttling --disable-backgrounding-occluded-windows --disable-back-forward-cache --disable-breakpad --disable-client-side-phishing-detection --disable-component-extensions-with-background-pages --disable-component-update --no-default-browser-check --disable-default-apps --disable-dev-shm-usage --disable-extensions --disable-features=AcceptCHFrame,AvoidUnnecessaryBeforeUnloadCheckSync,DestroyProfileOnBrowserClose,DialMediaRouteProvider,GlobalMediaControls,HttpsUpgrades,LensOverlay,MediaRouter,PaintHolding,ThirdPartyStoragePartitioning,Translate,AutoDeElevate,RenderDocument,OptimizationHints --enable-features=CDPScreenshotNewSurface --allow-pre-commit-input --disable-hang-monitor --disable-ipc-flooding-protection --disable-popup-blocking --disable-prompt-on-repost --disable-renderer-backgrounding --force-color-profile=srgb --metrics-recording-only --no-first-run --password-store=basic --use-mock-keychain --no-service-autorun --export-tagged-pdf --disable-search-engine-choice-screen --unsafely-disable-devtools-self-xss-warnings --edge-skip-compat-layer-relaunch --enable-automation --disable-infobars --disable-search-engine-choice-screen --disable-sync --headless --hide-scrollbars --mute-audio --blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4 --no-sandbox --user-data-dir=C:\Temp\playwright_chromiumdev_profile-Lu2q1b --remote-debugging-pipe --no-startup-window
<launched> pid=32344
Call log:
[2m  - <launching> C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe --disable-field-trial-config --disable-background-networking --disable-background-timer-throttling --disable-backgrounding-occluded-windows --disable-back-forward-cache --disable-breakpad --disable-client-side-phishing-detection --disable-component-extensions-with-background-pages --disable-component-update --no-default-browser-check --disable-default-apps --disable-dev-shm-usage --disable-extensions --disable-features=AcceptCHFrame,AvoidUnnecessaryBeforeUnloadCheckSync,DestroyProfileOnBrowserClose,DialMediaRouteProvider,GlobalMediaControls,HttpsUpgrades,LensOverlay,MediaRouter,PaintHolding,ThirdPartyStoragePartitioning,Translate,AutoDeElevate,RenderDocument,OptimizationHints --enable-features=CDP

===== tools/e2e.mjs: tests T-01, T-11, T-16 =====
// T-01 navigation: every nav link of every page leads to a page with the matching title, current page marked
{
  let bad = [];
  for (const p of PAGES) {
    await page.goto(`${BASE}/${p}.html?lang=en`); await settle(page);
    const cur = await page.$$eval('nav a[aria-current="page"]', (a) => a.map((x) => x.getAttribute('href')));
    if (!cur.some((h) => h.includes(p === 'index' ? 'index' : p) || (p === 'index' && (h === './' || h === '/')))) bad.push(`${p}: no aria-current`);
    const links = await page.$$eval('header nav a', (a) => a.map((x) => x.getAttribute('href')));
    for (const h of links) { const r = await page.request.get(new URL(h, page.url()).href).catch(() => null); if (LIVE && (!r || r.status() !== 200)) bad.push(`${h} -> ${r && r.status()}`); }
  }
  rec('T-01', 'navigation', bad.length === 0, bad.length ? bad.join('; ') : 'six pages, header links resolve, current page has aria-current');
}
// T-11 keyboard: Tab reaches language buttons and the form submit, focus visible
{
  await page.goto(`${BASE}/contact.html?lang=en`); await settle(page);
  const seen = new Set(); let ring = true;
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('Tab');
    const f = await page.evaluate(() => { const e = document.activeElement; const cs = getComputedStyle(e); return { tag: e.tagName, txt: (e.textContent || e.id || '').trim().slice(0, 12), ring: cs.outlineStyle !== 'none' || cs.boxShadow !== 'none' }; });
    seen.add(`${f.tag}:${f.txt}`); if (!f.ring) ring = false;
  }
  const s = [...seen].join(' ');
  rec('T-11', 'accessibility', /KK/.test(s) && /BUTTON/.test(s) && ring, `40 Tabs reached ${seen.size} elements; language buttons ${/KK/.test(s) ? 'yes' : 'no'}; focus visible on all: ${ring}`);
}
// T-15/16 browser compatibility: Firefox (Gecko) and Microsoft Edge
for (const [id, bt, opts, name] of [['T-15', firefox, {}, 'Firefox (Playwright Gecko build)'], ['T-16', chromium, { channel: 'msedge' }, 'Microsoft Edge (installed)']]) {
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
===== privacy.html: header nav and footer =====
      <nav id="site-nav" class="site-nav" aria-label="Main navigation" data-i18n-attr="aria-label:nav.label">
        <ul>
          <li><a href="index.html" data-i18n="nav.home">Home</a></li>
          <li><a href="about.html" data-i18n="nav.about">About</a></li>
          <li><a href="projects.html" data-i18n="nav.projects">Projects</a></li>
          <li><a href="watches.html" data-i18n="nav.watches">Watches</a></li>
          <li><a href="contact.html" data-i18n="nav.contact">Contact</a></li>
        </ul>
      </nav>
      <p class="footer-links"><a href="privacy.html" aria-current="page" data-i18n="nav.privacy">Privacy</a> <span aria-hidden="true">·</span> <span>© 2026 David Torossyan</span></p>
```

### Response

```text
  # Three failures: 2 test bugs, 1 environment problem, 0 site bugs

  ## T-01: test is wrong

**Root cause:** On `privacy.html`, the Privacy link is in the footer (`<p class="footer-links">`), not inside a `<nav>`. The site marks it correctly with `aria-current="page"`, but the test only looks for `nav a[aria-current="page"]`. Privacy is the only page not in the header nav, so it is the only one that fails.

**Fix (test):** widen the selector.

'''js
const cur = await page.$$eval('a[aria-current="page"]', (a) => a.map((x) => x.getAttribute('href')));
'''

`'privacy.html'.includes('privacy')` then passes. If you want to keep it strict, use `'nav a[aria-current="page"], .footer-links a[aria-current="page"]'`.

  ## T-11: test is wrong

**Root cause:** The only element without a ring is `BODY`. Its `textContent` starts with "Skip to content", which is why the debug line shows that text. Tab wraps around: after the last focusable element, focus leaves the document and `document.activeElement` falls back to `<body>`. With 40 presses and about 27 focusable elements, the loop is guaranteed to hit that state once. `body` is not a focus stop, so it has no focus ring, and the site is fine.

**Fix (test):** ignore the document fallback.

'''js
seen.add(`${f.tag}:${f.txt}`); if (f.tag !== 'BODY' && f.tag !== 'HTML' && !f.ring) ring = false;
'''

Your size count will drop to 27 real elements. That is expected.

  ## T-16: neither site nor test; local Edge environment

**Root cause:** `<launched> pid=32344` followed immediately by "Target … closed" means `msedge.exe` started and then exited before Playwright could connect over `--remote-debugging-pipe`. Your page code never ran. The most likely causes on Windows, in order:

1. **An Edge update is pending.** If a `new_msedge.exe` file exists in `C:\Program Files (x86)\Microsoft\Edge\Application\`, Edge relaunches itself, which kills the pipe. Fix: open Edge, go to `edge://settings/help`, and restart Edge or reboot.
2. **A policy blocks automation.** Check `edge://policy` for `RemoteDebuggingAllowed = false` or `HeadlessModeEnabled = false`. This is common on managed machines or with some security software. Fix: remove the policy, or run T-16 on a machine without it.
3. **The installed Edge is too old or too new for Playwright 1.57.** Compare `edge://version` against the Edge/Chromium version that Playwright 1.57 supports. Fix: update Edge, or run `npx playwright install msedge` from an admin shell.

**To confirm which one it is,** capture Edge's own stderr, which Playwright truncates by default:

'''powershell
$env:DEBUG="pw:browser*"; node tools/e2e.mjs
'''

You can also try `open(bt, { channel: 'msedge', headless: false })`. If headed mode works, the problem is headless-specific or policy-related.

**Optional small test hardening:** move `await b.close()` into a `finally` block. Right now an exception after launch leaks the browser process. This is not the cause of this failure, though.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

**Right:**
- **T-01:** the test was wrong, not the site. Privacy then lived only in the footer, and the test looked only in `nav`. Fixed in the test. (Later, after code review #3, Privacy moved into the menu, so T-01 is strict again: exactly one `aria-current` in the menu.)
- **T-11:** the only "element without a ring" was `BODY`, which receives focus when Tab wraps past the last element. The test now ignores `BODY`/`HTML`. Confirmed: the rerun found a ring on every real element.

**Partly right:**
- **T-16 (Edge):** its third cause was the right one. There was no pending update and no blocking policy in `edge://policy`, but the installed Edge 158 is newer than Playwright 1.57 supports, and the ranking put the version mismatch last. I replaced the Edge test with WebKit (the Safari engine), which still covers a third engine. It now runs in Firefox and WebKit.

**Used:** the `finally` hint for closing browsers.

**Verified:** next run, 17/17 PASS (`79cd8ce`).

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Claude Opus 5.5 (`claude-opus-5-5`) via Claude Code headless mode (`claude -p --tools "" --safe-mode --no-session-persistence`): a fresh session with no file or web access, so it saw only the prompt. The prompt was assembled and sent by the Claude Code agent working with David (see AI_USAGE.md) |
| Date | 2026-12-06 |
| Context given (files, requirements, constraints) | §2.2–§2.3 requirements and acceptance criteria, the full `tools/e2e.mjs`, the output of the last run |

### Prompt

```text
Review the end-to-end test suite of my static three-language personal website against its acceptance criteria. Which acceptance criteria or requirements are not tested, or tested too weakly, and which important test categories are missing (navigation, language switching, responsive layout, links, forms, accessibility, browser compatibility, error handling, deployed-site checks)? For each gap, propose one concrete test with steps and the expected result. Do not rewrite the suite; be concise.

  ### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The site has six pages: Home, About, Projects, Watches, Contact, Privacy, reachable from a navigation bar on every page. |
| FR-02 | Every page offers a language switch KK / RU / EN; switching keeps the visitor on the same page. |
| FR-03 | The chosen language is remembered between pages and visits (localStorage) and can be forced with `?lang=kk|ru|en` in the URL. Order: `?lang` (then saved), localStorage, the browser language (kk/ru), English; an unknown value is ignored. |
| FR-04 | Home shows the name, a one-line role (Go developer, KBTU CS student), the photo and links to Projects and Contact. |
| FR-05 | About shows education (KBTU, CS; previous school РФМШ), work at Gamma Technologies (without NDA details), JaiSite, age 20 and residency at the Black Ice hackerspace (Almaty). |
| FR-06 | Projects lists exactly these public projects: Cashually, Mochiron Auction, Mochiron Cars, JaiSite, Analizy Prosto, Alma Cup, Nairi; each with a description of at most 40 words, a stack, and a link or "no public link". Gamma work is named only by its kind (cryptographic libraries, VPN infrastructure), with no client, product or code. |
| FR-07 | Watches presents the watch-collecting hobby: an intro paragraph and what David looks for in a watch, in all three languages; no invented models or prices. |
| FR-08 | Contact lists Telegram, GitHub, LinkedIn and the e-mail david.torossyan@pm.me, and has a form: name 1–100 characters, e-mail `x@y.z`, message 10–1500 characters (keeps the `mailto:` URL short). Errors appear next to each field in the current language; valid input opens a pre-filled e-mail. The address is also shown with a Copy button for visitors without a mail client. |
| FR-09 | Privacy states in all three languages what the site publishes, that it stores only the language choice in the browser, and that it has no trackers. |
| FR-10 | A missing page shows a 404 page (`.htaccess` `ErrorDocument 404`) in the current language with a way back home.
| FR-11 | Every page ships complete English text in its HTML, so it reads without JavaScript and in link previews; `<title>` and the meta description change with the language; `hreflang` links name the three versions. | |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | responsiveness | At widths 360, 375, 720, 1280 and 1920 px every page has `scrollWidth <= innerWidth` and no clipped text; the navigation collapses into a menu button under 720 px. |
| NFR-02 | performance | The transferred size of any page in any language (HTML, CSS, JS, JSON, images; cache disabled; on the deployed site) stays under 500 KB; the photo under 40 KB, EXIF stripped. |
| NFR-03 | accessibility | Every image has a meaningful `alt`; text contrast at least 4.5:1 (3:1 for large text, controls and the focus ring); decorative images `alt=""`; the whole site is usable by keyboard with a visible focus ring; axe reports no serious or critical violation. |
| NFR-04 | usability | Desktop: any page is one click from any other; under 720 px at most two taps (menu, link). The current page is marked in the navigation. |
| NFR-05 | privacy | No student ID, phone number, home address, grades or documents anywhere in the source or on the site; the site itself sets no cookies and makes no third-party requests (no analytics, fonts or CDNs); it stores only the language choice, in localStorage. The Privacy page says that the host may set a technical cookie and keep server logs. |
| NFR-06 | security | `http://` answers with a 301 redirect to `https://` (`.htaccess`); no secrets in the repository or its history; form input is never inserted as HTML (no `innerHTML` with user data) and is passed to the `mailto:` URL only through `encodeURIComponent`. |
| NFR-07 | maintainability | Texts live in one JSON file per language with identical keys; `node tools/check-i18n.js` exits non-zero if a key is missing or empty in any language; HTML and CSS are shared by all three languages. |

  ### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As an employer, I want to see David's role and stack on the first screen, so that I know in seconds whether he fits the job. |
| US-02 | As a client, I want to see real projects with links, so that I can judge the quality of work before ordering. |
| US-03 | As a Kazakh-speaking visitor, I want to switch the whole site to Kazakh and stay on the page I was reading, so that I do not lose my place. |
| US-04 | As a phone user, I want the pages and the menu to fit my screen, so that I can read without zooming. |
| US-05 | As a visitor who wants to get in touch, I want a form that tells me clearly what is wrong with my input, so that my e-mail client opens with a correct message. |
| US-06 | As a cautious visitor, I want to read what the site stores about me, so that I can trust it. |
| US-07 | As a KBTU teacher, I want to read the education and the projects in Russian or English, so that I can assess the portfolio. |
| US-08 | As a returning visitor, I want the site to remember my language, so that I do not choose it on every page. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | I open the Home page at 1280 px | the page loads | at 1280 × 720, in each language, the name, the localized role, KBTU and the photo are visible without scrolling |
| AC-02 | US-02 | I am on Projects | I look at the public projects | each of the seven has a description and a stack, and every public link opens in a new tab with `rel="noopener"` |
| AC-03 | US-03 | I am on About in English | I press KK | the same About page is shown in Kazakh, `<html lang>` is `kk`, and the Kazakh letters ә, ғ, қ, ң, ө, ұ, ү, һ, і show with no missing-glyph boxes |
| AC-04 | US-04 | I open any page at 375 px | I tap the menu button | the navigation opens, every link is reachable, and the page has no horizontal scroll |
| AC-05 | US-05 | I am on Contact in Russian | I submit the form with an empty name and the e-mail `abc` | the form is not sent and Russian messages name both fields; with valid input the generated `mailto:` link is addressed to david.torossyan@pm.me and carries the three values |
| AC-06 | US-06 | I open Privacy | I read it in any language | it says that the site stores only the language choice (localStorage), sets no cookies and has no trackers, that the host may keep logs and a technical cookie, and how to contact David |
| AC-07 | US-07 | I read About and Projects in Russian, then in English | I look for untranslated text | there is none: `node tools/check-i18n.js` passes and no English string shows on the Russian pages |
| AC-08 | US-08 | I chose RU on one page | I open another page or come back later | it is shown in Russian without choosing again |
| AC-09 | US-01 | I open a page with JavaScript disabled | the page loads | its English text, title and navigation are all there |

===== tools/e2e.mjs =====
// End-to-end checks of the site, served from disk through Playwright's request routing (no server).
// Usage: npm i && node tools/e2e.mjs [baseUrl]   (baseUrl given = test the deployed site instead)
import { chromium, firefox, webkit } from 'playwright';
import { readFileSync, existsSync } from 'node:fs';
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
  rec('T-04', 'language switching', same.length <= 6, `strings identical to English in ru/kk: ${same.length} (${same.slice(0, 6).join(', ')})`);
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
  await page.fill('#cf-name', 'Тест'); await page.fill('#cf-email', 'test@example.org'); await page.fill('#cf-message', 'Привет! <b>проверка</b> & 100%');
  await page.click('form button[type="submit"]').catch(() => {}); await page.waitForTimeout(400);
  mailto = await page.evaluate(() => { const a = [...document.querySelectorAll('a[href^="mailto:"]')].find((x) => x.href.includes('?subject=')); return a ? a.href : null; });
  const ok = !!mailto && mailto.startsWith('mailto:david.torossyan@pm.me') && decodeURIComponent(mailto).includes('<b>проверка</b>');
  rec('T-09', 'forms', ok, `valid input -> ${mailto ? mailto.slice(0, 110) : 'no mailto captured'}`);
}
// T-10 accessibility: axe on all pages in KK, no serious/critical
{
  const axe = readFileSync(path.join(ROOT, 'node_modules/axe-core/axe.min.js'), 'utf8');
  let bad = [], total = 0;
  for (const p of [...PAGES, '404']) {
    await page.goto(`${BASE}/${p}.html?lang=kk`); await settle(page);
    await page.addScriptTag({ content: axe });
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
  rec('T-12', 'error handling', (LIVE ? r.status() === 404 : true) && t404.home, `/no-such-page.html: status ${r.status()}, lang=${t404.lang}, link home ${t404.home}`);
  const p2 = await ctx.newPage();
  await p2.route('**/i18n/kk.json', (rt) => rt.abort());
  await p2.goto(`${BASE}/about.html?lang=kk`); await p2.waitForTimeout(2600);
  const fb = await p2.evaluate(() => ({ lang: document.documentElement.lang, vis: getComputedStyle(document.body).visibility, h1: document.querySelector('h1')?.textContent }));
  rec('T-13', 'error handling', fb.vis !== 'hidden' && !!fb.h1, `kk.json blocked: page visible=${fb.vis}, h1="${fb.h1}", lang=${fb.lang}`);
  await p2.close();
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
if (errors.length) console.log('page errors:', errors);
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length} tests, ${results.length - failed} PASS, ${failed} FAIL${LIVE ? ' on ' + BASE : ' (local files)'}`);
process.exitCode = failed ? 1 : 0;
===== last run =====
PASS  T-01  navigation             six pages, header links resolve, current page has aria-current
PASS  T-02  language switching     after KK on About: /about.html?lang=kk, lang=kk, title="Мен туралы — David Torossyan", Kazakh letters found 9/9 (әғқңөұүһі)
PASS  T-03  language switching     projects.html opened without ?lang after RU on Home: lang=ru
PASS  T-04  language switching     strings identical to English in ru/kk: 0 ()
PASS  T-05  responsive layout      scrollWidth <= width for 6 pages x 5 widths (360-1920), Kazakh texts
PASS  T-06  responsive layout      after tap: 5 visible links, aria-expanded=true
PASS  T-07  links                  125 links on 6 pages: internal files exist, external ones target=_blank rel=noopener
PASS  T-08  forms                  empty name + "abc": 3 Russian messages: Введите имя. | Введите e-mail в формате name@example.com. | Сообщение должно содержать не менее 10 символов.
PASS  T-09  forms                  valid input -> mailto:david.torossyan@pm.me?subject=%D0%A1%D0%BE%D0%BE%D0%B1%D1%89%D0%B5%D0%BD%D0%B8%D0%B5%20%D1%81%20%D1%81%
PASS  T-10  accessibility          axe-core 4.11 on 7 pages (kk): 0 serious/critical, 0 minor/moderate
PASS  T-11  accessibility          40 Tabs reached 27 elements; language buttons yes; focus visible on all: true
PASS  T-12  error handling         /no-such-page.html: status 404, lang=ru, link home true
PASS  T-13  error handling         kk.json blocked: page visible=visible, h1="About me", lang=en
PASS  T-14  error handling         JavaScript off: h1="About me", 1562 chars of text, title "About — David Torossyan"
PASS  T-15  browser compatibility  Firefox (Playwright Gecko build) 144.0.2: About, switch to KK -> lang=kk, JS errors 0
PASS  T-16  browser compatibility  WebKit (Safari engine, Playwright build) 26.0: About, switch to KK -> lang=kk, JS errors 0
PASS  T-17  performance            heaviest page projects/kk: 36.1 KB (budget 500 KB)

17 tests, 17 PASS, 0 FAIL (local files)
```

### Response

```text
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
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

**Right and used:**
- **Suite-wide problems:** `pageerror` events were collected but never failed a test. Now T-21 fails on any JavaScript error.
- **Too-weak tests, tightened:**
  - T-04 allowed 6 English leftovers; it now allows 0 and also runs `check-i18n.js`.
  - T-09 swallowed a broken submit button with `.catch(() => {})`. It now checks the recipient and the `%26`/`%25` encoding, and submits an `<img onerror>` payload in the name (not executed, nothing injected).
  - T-12 printed the 404 page's `lang` without asserting it; T-13 likewise.
- **Missing categories, added:**
  - T-19, privacy: no cookies, no other hosts, only the `lang` key.
  - T-20: `localStorage` throwing, as in private mode.
- **T-06 found only 5 header links,** so Privacy was footer-only, contradicting FR-01. The code review raised the same point later, and it was fixed there (§8.3 #1).

**Not used (yet):**
- The pixel-baseline screenshot test for Kazakh glyphs: the screenshots in §9 are checked by eye instead.
- The full boundary matrix for the form, and a weekly external-link check: too much for the deadline.

**Verified:** 20/20 PASS after the changes, then 23/23 after the review fixes (§7.2).

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Claude Opus 5.5 (`claude-opus-5-5`) via Claude Code headless mode (`claude -p --tools "" --safe-mode --no-session-persistence`): a fresh session with no file or web access, so it saw only the prompt. The prompt was assembled and sent by the Claude Code agent working with David (see AI_USAGE.md) |
| Date | 2026-12-06 |
| Context given (files, requirements, constraints) | the problem (header and footer copied into seven pages), constraints (no framework, FR-11, < 500 KB, deploy by uploading files), `index.html` and `js/nav.js` |

### Prompt

```text
Refactor proposal needed. My static site has seven HTML pages (no build step, hosted as plain files on InfinityFree). The header (logo, navigation, language switch, menu button) and the footer (social links, badges, licence) are copied into every page, about 90 lines each. Propose the best way to remove this duplication while keeping: no framework, pages readable without JavaScript (FR-11), under 500 KB, deployable by uploading files. Compare at least two options, recommend one, and show the code for it.

===== index.html =====
<!DOCTYPE html>
<html lang="en" data-page="home">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>David Torossyan — Go developer</title>
  <meta name="description" content="David Torossyan, Go developer at Gamma Technologies and Software Engineering student at KBTU in Almaty. Projects, background and contacts.">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#0b0f14">
  <meta property="og:type" content="website">
  <meta property="og:title" content="David Torossyan — Go developer">
  <meta property="og:description" content="David Torossyan, Go developer at Gamma Technologies and Software Engineering student at KBTU in Almaty. Projects, background and contacts.">
  <link rel="alternate" hreflang="kk" href="index.html?lang=kk">
  <link rel="alternate" hreflang="ru" href="index.html?lang=ru">
  <link rel="alternate" hreflang="en" href="index.html?lang=en">
  <link rel="alternate" hreflang="x-default" href="index.html">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/i18n.js"></script>
  <script src="js/nav.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main" data-i18n="common.skip">Skip to content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="index.html">
        <span class="brand-mark" aria-hidden="true">DT</span>
        <span class="brand-name">David Torossyan</span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span data-i18n="nav.menu">Menu</span>
      </button>
      <nav id="site-nav" class="site-nav" aria-label="Main navigation" data-i18n-attr="aria-label:nav.label">
        <ul>
          <li><a href="index.html" aria-current="page" data-i18n="nav.home">Home</a></li>
          <li><a href="about.html" data-i18n="nav.about">About</a></li>
          <li><a href="projects.html" data-i18n="nav.projects">Projects</a></li>
          <li><a href="watches.html" data-i18n="nav.watches">Watches</a></li>
          <li><a href="contact.html" data-i18n="nav.contact">Contact</a></li>
        </ul>
      </nav>
      <div class="lang-switch" role="group" aria-label="Language" data-i18n-attr="aria-label:lang.label">
        <a href="?lang=kk" hreflang="kk" lang="kk" data-lang="kk" title="Қазақша">KK</a>
        <a href="?lang=ru" hreflang="ru" lang="ru" data-lang="ru" title="Русский">RU</a>
        <a href="?lang=en" hreflang="en" lang="en" data-lang="en" title="English" aria-current="true">EN</a>
      </div>
    </div>
  </header>

  <main id="main" class="container" tabindex="-1">
    <section class="hero" aria-labelledby="hero-name">
      <div class="hero-text">
        <p class="eyebrow" data-i18n="home.hello">Hi, I'm</p>
        <h1 id="hero-name">David Torossyan</h1>
        <p class="role" data-i18n="home.role">Go developer · Software Engineering student at KBTU</p>
        <p class="lead" data-i18n="home.lead">I write Go at Gamma Technologies — cryptographic libraries and VPN infrastructure — and have been building websites and apps with my studio JaiSite since 2022. I live in Almaty.</p>
        <p class="chips-label" data-i18n="home.stackLabel">Tools I use</p>
        <ul class="chips">
          <li>Go</li>
          <li>C</li>
          <li>Python</li>
          <li>Docker</li>
        </ul>
        <div class="actions">
          <a class="btn btn-primary" href="projects.html">
            <span data-i18n="home.ctaProjects">See projects</span>
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
          <a class="btn btn-secondary" href="contact.html" data-i18n="home.ctaContact">Get in touch</a>
        </div>
      </div>
      <div class="hero-photo">
        <img src="img/me.webp" width="400" height="400" alt="Portrait of David Torossyan" data-i18n-attr="alt:home.photoAlt" fetchpriority="high" decoding="async">
      </div>
    </section>

    <section aria-labelledby="cards-title">
      <h2 id="cards-title" data-i18n="home.cardsTitle">What I do</h2>
      <div class="grid">
        <article class="card">
          <svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/></svg>
          <h3 class="card-title" data-i18n="home.card1Title">Go at Gamma Technologies</h3>
          <p data-i18n="home.card1Text">Cryptographic libraries, VPN infrastructure and HSM integrations. The details stay under NDA.</p>
        </article>
        <article class="card">
          <svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14h8"/></svg>
          <h3 class="card-title" data-i18n="home.card2Title">JaiSite studio</h3>
          <p data-i18n="home.card2Text">My studio since 2022: websites, mobile apps, SEO and Telegram bots, from idea to launch.</p>
        </article>
        <article class="card">
          <svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/></svg>
          <h3 class="card-title" data-i18n="home.card3Title">Black Ice hackerspace</h3>
          <p data-i18n="home.card3Text">Resident of an independent lab and community of IT enthusiasts in Almaty.</p>
        </article>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <nav class="social-nav" aria-label="Social links" data-i18n-attr="aria-label:footer.social">
      <ul class="social">
        <li><a href="https://t.me/DavidCoding" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2l-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg><span class="sr-only">Telegram</span></a></li>
        <li><a href="https://github.com/Xseron" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg><span class="sr-only">GitHub</span></a></li>
        <li><a href="https://www.linkedin.com/in/david-torossyan/" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z"/></svg><span class="sr-only">LinkedIn</span></a></li>
        <li><a href="https://www.instagram.com/_davidster_/" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg><span class="sr-only">Instagram</span></a></li>
        <li><a href="https://www.threads.com/@_davidster_" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M17 8.5C16.2 5.6 14.3 4 11.8 4 8 4 5.5 7 5.5 12s2.5 8 6.3 8c3 0 5.2-1.7 5.2-4.3 0-2.4-1.9-3.9-4.6-3.9-2.2 0-3.6 1.1-3.6 2.6 0 1.4 1.1 2.3 2.7 2.3 2.3 0 3.5-1.8 3.5-4.7"/></svg><span class="sr-only">Threads</span></a></li>
        <li><a href="mailto:david.torossyan@pm.me"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><span class="sr-only">E-mail: david.torossyan@pm.me</span></a></li>
      </ul>
      </nav>
      <p class="footer-note" data-i18n="footer.note">This site sets no cookies and has no trackers.</p>
      <p class="footer-links"><a href="privacy.html" data-i18n="nav.privacy">Privacy</a> <span aria-hidden="true">·</span> <span>© 2026 David Torossyan</span> <span aria-hidden="true">·</span> <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener noreferrer">CC BY-NC-SA 4.0</a></p>
      <ul class="badges">
        <li><a class="badge b-512" href="https://512kb.club/" target="_blank" rel="noopener noreferrer"><span>512KB</span><span>~40 KB</span></a></li>
        <li><span class="badge b-any"><span>Viewable in</span><span>ANY browser</span></span></li>
        <li><a href="https://jigsaw.w3.org/css-validator/check/referer" target="_blank" rel="noopener noreferrer"><img class="badge-img" src="img/vcss-blue.png" width="88" height="31" alt="Valid CSS (W3C)"></a></li>
        <li><span class="badge b-free"><span>KEEP THE WEB</span><span>FREE</span></span></li>
        <li><span class="badge b-troll"><span>we do a little</span><span>trolling</span></span></li>
      </ul>
    </div>
  </footer>
</body>
</html>
===== js/nav.js =====
/*
 * nav.js — menu button for widths under 720 px.
 * Without JavaScript the navigation is always visible (CSS uses html.js).
 */
(() => {
  'use strict';

  const button = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!button || !nav) return;

  const mobile = window.matchMedia('(max-width: 719.98px)');

  const isOpen = () => button.getAttribute('aria-expanded') === 'true';

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  button.addEventListener('click', () => {
    setOpen(!isOpen());
  });

  // Close after choosing a link.
  nav.addEventListener('click', (event) => {
    if (event.target.closest && event.target.closest('a')) setOpen(false);
  });

  // Escape closes the menu and returns focus to the button.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });

  // Click outside closes the menu.
  document.addEventListener('click', (event) => {
    if (!isOpen()) return;
    if (nav.contains(event.target) || button.contains(event.target)) return;
    setOpen(false);
  });

  // Growing past 720 px resets the state.
  const onChange = (event) => {
    if (!event.matches) setOpen(false);
  };
  if (typeof mobile.addEventListener === 'function') mobile.addEventListener('change', onChange);
  else if (typeof mobile.addListener === 'function') mobile.addListener(onChange);
})();
```

### Response

```text
  # Removing the duplicated header and footer

  ## Options compared

| | A. JS include (`fetch` or custom element) | B. Server-side include (PHP `include` / SSI) | **C. Partials plus a sync script (recommended)** | D. Static site generator (Hugo, 11ty) |
|---|---|---|---|---|
| Works without JS (FR-11) | ❌ Without JS there's no nav or footer. Crawlers and `curl` also see a bare page. | ✅ The server sends full HTML. | ✅ The files on disk are full HTML. | ✅ |
| No framework | ✅ | ✅ | ✅ About 100 lines of Go, standard library only. | ⚠️ It's a tool with its own templating conventions. |
| Deploy = upload files | ✅ | ⚠️ Depends on the host (see below). | ✅ You upload the same `*.html` files as today. | ⚠️ You upload a generated `public/` folder instead of your sources. |
| Size impact | Extra requests and a layout shift (the header pops in). | None | None. The bytes are identical to today. | None |
| URLs | Unchanged | Change to `.php`, unless you get `.html` parsed as PHP via `.htaccess`. Whether that works on InfinityFree is not guaranteed. | Unchanged | Unchanged |
| Local preview | Needs a local server (`fetch` fails on `file://`). | Needs PHP or Apache locally. | Double-click the file, as now. | Needs the dev server. |
| Host lock-in | None | Tied to PHP or SSI. Many free hosts disable `mod_include`. | None | None |
| Failure mode | Users see a broken page. | Users see a broken page. | You forget to run it, so one page has a stale header. A `-check` flag catches this. | The build breaks. |

**A** is ruled out by FR-11. **B** works, but it ties the site to InfinityFree's PHP setup, changes your URLs (which affects hreflang links and existing links), and makes local preview harder. **D** is too heavy for seven pages and adds a separate output folder.

  ## Recommendation: C, "single source, synced copies"

- The header and footer live once, in `partials/`.
- Each page marks where they go with HTML comments.
- `go run tools/sync/main.go` rewrites the content between the markers.

The pages stay complete, valid, JS-free HTML. What you upload is exactly what you edit, and the site still works if you never run the script. This isn't really a build step: there's no output folder and nothing to compile before deploying. The script only refreshes copies.

The active nav item, which is the only per-page difference, comes from the `data-page` attribute you already have on `<html>`.

  ### Layout

'''
/
├── index.html, about.html, …      ← deployed (unchanged URLs)
├── css/  js/  img/                ← deployed
├── partials/
│   ├── header.html                ← single source of truth
│   └── footer.html
└── tools/sync/main.go             ← not deployed
'''

  ### 1. `partials/header.html`

This is your current header plus the skip link. The only change is the `{{current NAME}}` placeholders.

'''html
  <a class="skip-link" href="#main" data-i18n="common.skip">Skip to content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="index.html">
        <span class="brand-mark" aria-hidden="true">DT</span>
        <span class="brand-name">David Torossyan</span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span data-i18n="nav.menu">Menu</span>
      </button>
      <nav id="site-nav" class="site-nav" aria-label="Main navigation" data-i18n-attr="aria-label:nav.label">
        <ul>
          <li><a href="index.html"{{current home}} data-i18n="nav.home">Home</a></li>
          <li><a href="about.html"{{current about}} data-i18n="nav.about">About</a></li>
          <li><a href="projects.html"{{current projects}} data-i18n="nav.projects">Projects</a></li>
          <li><a href="watches.html"{{current watches}} data-i18n="nav.watches">Watches</a></li>
          <li><a href="contact.html"{{current contact}} data-i18n="nav.contact">Contact</a></li>
        </ul>
      </nav>
      <div class="lang-switch" role="group" aria-label="Language" data-i18n-attr="aria-label:lang.label">
        <a href="?lang=kk" hreflang="kk" lang="kk" data-lang="kk" title="Қазақша">KK</a>
        <a href="?lang=ru" hreflang="ru" lang="ru" data-lang="ru" title="Русский">RU</a>
        <a href="?lang=en" hreflang="en" lang="en" data-lang="en" title="English" aria-current="true">EN</a>
      </div>
    </div>
  </header>
'''

  ### 2. `partials/footer.html`

Cut the block from `  <footer class="site-footer">` through `  </footer>` out of `index.html` and paste it in **verbatim**. It has no per-page variation, so it needs no placeholders.

  ### 3. Pages: replace the blocks with markers

Do this once per page. The content between the markers is generated, so you can leave the old content there and the first sync will overwrite it.

'''html
<body>
  <!-- include:header -->
  <!-- /include:header -->

  <main id="main" class="container" tabindex="-1">
    …page content…
  </main>

  <!-- include:footer -->
  <!-- /include:footer -->
</body>
'''

Make sure every page has `data-page="…"` on `<html>`. Pages with a value that isn't in the nav, such as `privacy`, simply get no `aria-current`.

  ### 4. `tools/sync/main.go`

'''go
// sync — copies partials/*.html into every page between
// <!-- include:NAME --> and <!-- /include:NAME --> markers.
//
//   go run tools/sync/main.go          update pages
//   go run tools/sync/main.go -check   exit 1 if any page is out of date
//
// {{current NAME}} in a partial becomes ` aria-current="page"` when NAME
// equals the page's <html data-page="…">, otherwise it is removed.
package main

import (
	"bytes"
	"errors"
	"flag"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"strings"
)

var (
	pageAttr   = regexp.MustCompile(`<html[^>]*\bdata-page="([a-z0-9-]+)"`)
	openMarker = regexp.MustCompile(`<!-- include:([a-z0-9-]+) -->`)
	currentTag = regexp.MustCompile(`\{\{current ([a-z0-9-]+)\}\}`)
)

func main() {
	root := flag.String("root", ".", "site root")
	check := flag.Bool("check", false, "report out-of-date pages without writing")
	flag.Parse()

	partials, err := loadPartials(filepath.Join(*root, "partials"))
	if err != nil {
		fail(err)
	}

	pages, err := filepath.Glob(filepath.Join(*root, "*.html"))
	if err != nil {
		fail(err)
	}

	stale := 0
	for _, path := range pages {
		src, err := os.ReadFile(path)
		if err != nil {
			fail(err)
		}
		out, err := render(src, partials)
		if err != nil {
			fail(fmt.Errorf("%s: %w", path, err))
		}
		if bytes.Equal(src, out) {
			continue
		}
		stale++
		if *check {
			fmt.Println("out of date:", path)
			continue
		}
		if err := os.WriteFile(path, out, 0o644); err != nil {
			fail(err)
		}
		fmt.Println("updated:", path)
	}

	if *check && stale > 0 {
		os.Exit(1)
	}
}

// loadPartials reads partials/NAME.html with line endings normalised to \n.
func loadPartials(dir string) (map[string]string, error) {
	files, err := filepath.Glob(filepath.Join(dir, "*.html"))
	if err != nil {
		return nil, err
	}
	m := make(map[string]string, len(files))
	for _, f := range files {
		b, err := os.ReadFile(f)
		if err != nil {
			return nil, err
		}
		body := strings.ReplaceAll(string(b), "\r\n", "\n")
		m[strings.TrimSuffix(filepath.Base(f), ".html")] = strings.TrimRight(body, "\n")
	}
	return m, nil
}

func render(src []byte, partials map[string]string) ([]byte, error) {
	m := pageAttr.FindSubmatch(src)
	if m == nil {
		return nil, errors.New(`missing data-page="…" on <html>`)
	}
	page := string(m[1])

	// Keep the page's own line endings (CRLF on Windows checkouts).
	nl := "\n"
	if bytes.Contains(src, []byte("\r\n")) {
		nl = "\r\n"
	}

	out := src
	seen := map[string]bool{}
	for _, sub := range openMarker.FindAllSubmatch(src, -1) {
		name := string(sub[1])
		if seen[name] {
			continue
		}
		seen[name] = true

		body, ok := partials[name]
		if !ok {
			return nil, fmt.Errorf("no partials/%s.html", name)
		}
		body = currentTag.ReplaceAllStringFunc(body, func(tag string) string {
			if currentTag.FindStringSubmatch(tag)[1] == page {
				return ` aria-current="page"`
			}
			return ""
		})
		body = strings.ReplaceAll(body, "\n", nl)

		q := regexp.QuoteMeta(name)
		block := regexp.MustCompile(`(?s)(<!-- include:` + q + ` -->).*?([ \t]*<!-- /include:` + q + ` -->)`)
		if !block.Match(out) {
			return nil, fmt.Errorf("<!-- include:%s --> has no closing marker", name)
		}
		// ReplaceAllFunc, not ReplaceAll: partial bodies may contain "$".
		out = block.ReplaceAllFunc(out, func(match []byte) []byte {
			g := block.FindSubmatch(match)
			var b bytes.Buffer
			b.Write(g[1])
			b.WriteString(nl + body + nl)
			b.Write(g[2])
			return b.Bytes()
		})
	}
	return out, nil
}

func fail(err error) {
	fmt.Fprintln(os.Stderr, "sync:", err)
	os.Exit(1)
}
'''

  ### Workflow

'''powershell
  # edit partials/header.html, then:
go run tools/sync/main.go
  # upload *.html (plus css/ js/ img/ if they changed) as before
'''

- **Idempotent:** running the script twice changes nothing, and the output is byte-for-byte what you'd write by hand.
- **Safety net (optional):** add a `.git/hooks/pre-commit` that runs `go run tools/sync/main.go -check`. Then a stale page can't be committed.
- **Don't upload `partials/` or `tools/`.** If they slip onto the server, they're harmless fragments, but excluding them keeps crawlers from indexing headless snippets.
- **Constraints check:** FR-11 holds because every served page is complete HTML and `nav.js` still only enhances. The page weight is unchanged and well under 500 KB. There's no framework and no runtime dependency, and you deploy by uploading files as before.

If you later want to deduplicate the shared `<head>` lines too (stylesheet, scripts, `color-scheme`), add `partials/head-assets.html` and a marker pair in `<head>`. Keep `<title>`, the description and the per-page `hreflang` URLs inline, because those differ per page.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

**Right:** the comparison is sound.
- A JS include breaks FR-11 (no navigation without JS).
- PHP/SSI ties the site to the host and changes URLs.
- A static site generator is too heavy for seven pages.
- "Partials + sync script" keeps complete HTML files and the same upload-only deploy.

**Corrected:**
- **Language:** it wrote the script in Go. The project already uses Node for `check-i18n.js` and the tests, so I wrote the same design as `tools/sync.mjs`: markers, `{{current NAME}}` from `data-page`, `--check`, keeping CRLF/LF, and a function replacement so `$` in partials is safe.
- **Its header partial** had only five links and no way to give `404.html` absolute paths. I added Privacy and a `{{root}}` placeholder (`/` on the 404 page).

**Why it mattered:** the first sync run fixed two real divergences:
- `contact.html` had no Instagram/Threads links;
- `about.html` had a corrupted GitHub icon path (`2.330.66`).

**Verified:**
- T-23: `sync.mjs --check` exits 0; 6 menu links, 1 `aria-current` and 6 social links on every page.
- T-24: the 404 page at `/a/b/c` is styled and every image loads.
- html-validate 0 problems.
- `AGENTS.md` now says to edit only `partials/`.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Claude Opus 5.5 (`claude-opus-5-5`) via Claude Code headless mode (`claude -p --tools "" --safe-mode --no-session-persistence`): a fresh session with no file or web access, so it saw only the prompt. The prompt was assembled and sent by the Claude Code agent working with David (see AI_USAGE.md) |
| Date | 2026-12-06 |
| Context given (files, requirements, constraints) | §2.2–§2.3 requirements and acceptance criteria, the repository map, and in full: `index.html`, `contact.html`, `js/i18n.js`, `js/nav.js`, `js/contact.js`, `css/style.css`, `.htaccess`, `i18n/kk.json` |

### Prompt

```text
Act as a code reviewer. Review this static three-language personal website against my requirements (below), and for security, accessibility and maintainability. Report findings ordered by severity; for each give the file and line or selector, why it matters, and a concrete fix. Mark which findings you are certain of and which need verification. Do not praise; at most 12 findings.

  ### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The site has six pages: Home, About, Projects, Watches, Contact, Privacy, reachable from a navigation bar on every page. |
| FR-02 | Every page offers a language switch KK / RU / EN; switching keeps the visitor on the same page. |
| FR-03 | The chosen language is remembered between pages and visits (localStorage) and can be forced with `?lang=kk|ru|en` in the URL. Order: `?lang` (then saved), localStorage, the browser language (kk/ru), English; an unknown value is ignored. |
| FR-04 | Home shows the name, a one-line role (Go developer, KBTU CS student), the photo and links to Projects and Contact. |
| FR-05 | About shows education (KBTU, CS; previous school РФМШ), work at Gamma Technologies (without NDA details), JaiSite, age 20 and residency at the Black Ice hackerspace (Almaty). |
| FR-06 | Projects lists exactly these public projects: Cashually, Mochiron Auction, Mochiron Cars, JaiSite, Analizy Prosto, Alma Cup, Nairi; each with a description of at most 40 words, a stack, and a link or "no public link". Gamma work is named only by its kind (cryptographic libraries, VPN infrastructure), with no client, product or code. |
| FR-07 | Watches presents the watch-collecting hobby: an intro paragraph and what David looks for in a watch, in all three languages; no invented models or prices. |
| FR-08 | Contact lists Telegram, GitHub, LinkedIn and the e-mail david.torossyan@pm.me, and has a form: name 1–100 characters, e-mail `x@y.z`, message 10–1500 characters (keeps the `mailto:` URL short). Errors appear next to each field in the current language; valid input opens a pre-filled e-mail. The address is also shown with a Copy button for visitors without a mail client. |
| FR-09 | Privacy states in all three languages what the site publishes, that it stores only the language choice in the browser, and that it has no trackers. |
| FR-10 | A missing page shows a 404 page (`.htaccess` `ErrorDocument 404`) in the current language with a way back home.
| FR-11 | Every page ships complete English text in its HTML, so it reads without JavaScript and in link previews; `<title>` and the meta description change with the language; `hreflang` links name the three versions. | |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | responsiveness | At widths 360, 375, 720, 1280 and 1920 px every page has `scrollWidth <= innerWidth` and no clipped text; the navigation collapses into a menu button under 720 px. |
| NFR-02 | performance | The transferred size of any page in any language (HTML, CSS, JS, JSON, images; cache disabled; on the deployed site) stays under 500 KB; the photo under 40 KB, EXIF stripped. |
| NFR-03 | accessibility | Every image has a meaningful `alt`; text contrast at least 4.5:1 (3:1 for large text, controls and the focus ring); decorative images `alt=""`; the whole site is usable by keyboard with a visible focus ring; axe reports no serious or critical violation. |
| NFR-04 | usability | Desktop: any page is one click from any other; under 720 px at most two taps (menu, link). The current page is marked in the navigation. |
| NFR-05 | privacy | No student ID, phone number, home address, grades or documents anywhere in the source or on the site; the site itself sets no cookies and makes no third-party requests (no analytics, fonts or CDNs); it stores only the language choice, in localStorage. The Privacy page says that the host may set a technical cookie and keep server logs. |
| NFR-06 | security | `http://` answers with a 301 redirect to `https://` (`.htaccess`); no secrets in the repository or its history; form input is never inserted as HTML (no `innerHTML` with user data) and is passed to the `mailto:` URL only through `encodeURIComponent`. |
| NFR-07 | maintainability | Texts live in one JSON file per language with identical keys; `node tools/check-i18n.js` exits non-zero if a key is missing or empty in any language; HTML and CSS are shared by all three languages. |

  ### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As an employer, I want to see David's role and stack on the first screen, so that I know in seconds whether he fits the job. |
| US-02 | As a client, I want to see real projects with links, so that I can judge the quality of work before ordering. |
| US-03 | As a Kazakh-speaking visitor, I want to switch the whole site to Kazakh and stay on the page I was reading, so that I do not lose my place. |
| US-04 | As a phone user, I want the pages and the menu to fit my screen, so that I can read without zooming. |
| US-05 | As a visitor who wants to get in touch, I want a form that tells me clearly what is wrong with my input, so that my e-mail client opens with a correct message. |
| US-06 | As a cautious visitor, I want to read what the site stores about me, so that I can trust it. |
| US-07 | As a KBTU teacher, I want to read the education and the projects in Russian or English, so that I can assess the portfolio. |
| US-08 | As a returning visitor, I want the site to remember my language, so that I do not choose it on every page. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | I open the Home page at 1280 px | the page loads | at 1280 × 720, in each language, the name, the localized role, KBTU and the photo are visible without scrolling |
| AC-02 | US-02 | I am on Projects | I look at the public projects | each of the seven has a description and a stack, and every public link opens in a new tab with `rel="noopener"` |
| AC-03 | US-03 | I am on About in English | I press KK | the same About page is shown in Kazakh, `<html lang>` is `kk`, and the Kazakh letters ә, ғ, қ, ң, ө, ұ, ү, һ, і show with no missing-glyph boxes |
| AC-04 | US-04 | I open any page at 375 px | I tap the menu button | the navigation opens, every link is reachable, and the page has no horizontal scroll |
| AC-05 | US-05 | I am on Contact in Russian | I submit the form with an empty name and the e-mail `abc` | the form is not sent and Russian messages name both fields; with valid input the generated `mailto:` link is addressed to david.torossyan@pm.me and carries the three values |
| AC-06 | US-06 | I open Privacy | I read it in any language | it says that the site stores only the language choice (localStorage), sets no cookies and has no trackers, that the host may keep logs and a technical cookie, and how to contact David |
| AC-07 | US-07 | I read About and Projects in Russian, then in English | I look for untranslated text | there is none: `node tools/check-i18n.js` passes and no English string shows on the Russian pages |
| AC-08 | US-08 | I chose RU on one page | I open another page or come back later | it is shown in Russian without choosing again |
| AC-09 | US-01 | I open a page with JavaScript disabled | the page loads | its English text, title and navigation are all there |

===== repository map =====
./.gitignore
./.htaccess
./404.html
./AGENTS.md
./LICENSE.md
./README.md
./about.html
./contact.html
./css/style.css
./i18n/en.json
./i18n/kk.json
./i18n/ru.json
./img/me.webp
./img/vcss-blue.png
./index.html
./js/contact.js
./js/i18n.js
./js/nav.js
./package-lock.json
./package.json
./privacy.html
./projects.html
./tools/check-i18n.js
./tools/e2e.mjs
./watches.html
===== index.html =====
<!DOCTYPE html>
<html lang="en" data-page="home">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>David Torossyan — Go developer</title>
  <meta name="description" content="David Torossyan, Go developer at Gamma Technologies and Software Engineering student at KBTU in Almaty. Projects, background and contacts.">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#0b0f14">
  <meta property="og:type" content="website">
  <meta property="og:title" content="David Torossyan — Go developer">
  <meta property="og:description" content="David Torossyan, Go developer at Gamma Technologies and Software Engineering student at KBTU in Almaty. Projects, background and contacts.">
  <link rel="alternate" hreflang="kk" href="index.html?lang=kk">
  <link rel="alternate" hreflang="ru" href="index.html?lang=ru">
  <link rel="alternate" hreflang="en" href="index.html?lang=en">
  <link rel="alternate" hreflang="x-default" href="index.html">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/i18n.js"></script>
  <script src="js/nav.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main" data-i18n="common.skip">Skip to content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="index.html">
        <span class="brand-mark" aria-hidden="true">DT</span>
        <span class="brand-name">David Torossyan</span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span data-i18n="nav.menu">Menu</span>
      </button>
      <nav id="site-nav" class="site-nav" aria-label="Main navigation" data-i18n-attr="aria-label:nav.label">
        <ul>
          <li><a href="index.html" aria-current="page" data-i18n="nav.home">Home</a></li>
          <li><a href="about.html" data-i18n="nav.about">About</a></li>
          <li><a href="projects.html" data-i18n="nav.projects">Projects</a></li>
          <li><a href="watches.html" data-i18n="nav.watches">Watches</a></li>
          <li><a href="contact.html" data-i18n="nav.contact">Contact</a></li>
        </ul>
      </nav>
      <div class="lang-switch" role="group" aria-label="Language" data-i18n-attr="aria-label:lang.label">
        <a href="?lang=kk" hreflang="kk" lang="kk" data-lang="kk" title="Қазақша">KK</a>
        <a href="?lang=ru" hreflang="ru" lang="ru" data-lang="ru" title="Русский">RU</a>
        <a href="?lang=en" hreflang="en" lang="en" data-lang="en" title="English" aria-current="true">EN</a>
      </div>
    </div>
  </header>

  <main id="main" class="container" tabindex="-1">
    <section class="hero" aria-labelledby="hero-name">
      <div class="hero-text">
        <p class="eyebrow" data-i18n="home.hello">Hi, I'm</p>
        <h1 id="hero-name">David Torossyan</h1>
        <p class="role" data-i18n="home.role">Go developer · Software Engineering student at KBTU</p>
        <p class="lead" data-i18n="home.lead">I write Go at Gamma Technologies — cryptographic libraries and VPN infrastructure — and have been building websites and apps with my studio JaiSite since 2022. I live in Almaty.</p>
        <p class="chips-label" data-i18n="home.stackLabel">Tools I use</p>
        <ul class="chips">
          <li>Go</li>
          <li>C</li>
          <li>Python</li>
          <li>Docker</li>
        </ul>
        <div class="actions">
          <a class="btn btn-primary" href="projects.html">
            <span data-i18n="home.ctaProjects">See projects</span>
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
          <a class="btn btn-secondary" href="contact.html" data-i18n="home.ctaContact">Get in touch</a>
        </div>
      </div>
      <div class="hero-photo">
        <img src="img/me.webp" width="400" height="400" alt="Portrait of David Torossyan" data-i18n-attr="alt:home.photoAlt" fetchpriority="high" decoding="async">
      </div>
    </section>

    <section aria-labelledby="cards-title">
      <h2 id="cards-title" data-i18n="home.cardsTitle">What I do</h2>
      <div class="grid">
        <article class="card">
          <svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/></svg>
          <h3 class="card-title" data-i18n="home.card1Title">Go at Gamma Technologies</h3>
          <p data-i18n="home.card1Text">Cryptographic libraries, VPN infrastructure and HSM integrations. The details stay under NDA.</p>
        </article>
        <article class="card">
          <svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14h8"/></svg>
          <h3 class="card-title" data-i18n="home.card2Title">JaiSite studio</h3>
          <p data-i18n="home.card2Text">My studio since 2022: websites, mobile apps, SEO and Telegram bots, from idea to launch.</p>
        </article>
        <article class="card">
          <svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/></svg>
          <h3 class="card-title" data-i18n="home.card3Title">Black Ice hackerspace</h3>
          <p data-i18n="home.card3Text">Resident of an independent lab and community of IT enthusiasts in Almaty.</p>
        </article>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <nav class="social-nav" aria-label="Social links" data-i18n-attr="aria-label:footer.social">
      <ul class="social">
        <li><a href="https://t.me/DavidCoding" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2l-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg><span class="sr-only">Telegram</span></a></li>
        <li><a href="https://github.com/Xseron" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg><span class="sr-only">GitHub</span></a></li>
        <li><a href="https://www.linkedin.com/in/david-torossyan/" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z"/></svg><span class="sr-only">LinkedIn</span></a></li>
        <li><a href="https://www.instagram.com/_davidster_/" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg><span class="sr-only">Instagram</span></a></li>
        <li><a href="https://www.threads.com/@_davidster_" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M17 8.5C16.2 5.6 14.3 4 11.8 4 8 4 5.5 7 5.5 12s2.5 8 6.3 8c3 0 5.2-1.7 5.2-4.3 0-2.4-1.9-3.9-4.6-3.9-2.2 0-3.6 1.1-3.6 2.6 0 1.4 1.1 2.3 2.7 2.3 2.3 0 3.5-1.8 3.5-4.7"/></svg><span class="sr-only">Threads</span></a></li>
        <li><a href="mailto:david.torossyan@pm.me"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><span class="sr-only">E-mail: david.torossyan@pm.me</span></a></li>
      </ul>
      </nav>
      <p class="footer-note" data-i18n="footer.note">This site sets no cookies and has no trackers.</p>
      <p class="footer-links"><a href="privacy.html" data-i18n="nav.privacy">Privacy</a> <span aria-hidden="true">·</span> <span>© 2026 David Torossyan</span> <span aria-hidden="true">·</span> <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener noreferrer">CC BY-NC-SA 4.0</a></p>
      <ul class="badges">
        <li><a class="badge b-512" href="https://512kb.club/" target="_blank" rel="noopener noreferrer"><span>512KB</span><span>~40 KB</span></a></li>
        <li><span class="badge b-any"><span>Viewable in</span><span>ANY browser</span></span></li>
        <li><a href="https://jigsaw.w3.org/css-validator/check/referer" target="_blank" rel="noopener noreferrer"><img class="badge-img" src="img/vcss-blue.png" width="88" height="31" alt="Valid CSS (W3C)"></a></li>
        <li><span class="badge b-free"><span>KEEP THE WEB</span><span>FREE</span></span></li>
        <li><span class="badge b-troll"><span>we do a little</span><span>trolling</span></span></li>
      </ul>
    </div>
  </footer>
</body>
</html>
===== contact.html =====
<!DOCTYPE html>
<html lang="en" data-page="contact">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Contact — David Torossyan</title>
  <meta name="description" content="Write to David Torossyan by e-mail, Telegram, GitHub or LinkedIn, or use the contact form.">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#0b0f14">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Contact — David Torossyan">
  <meta property="og:description" content="Write to David Torossyan by e-mail, Telegram, GitHub or LinkedIn, or use the contact form.">
  <link rel="alternate" hreflang="kk" href="contact.html?lang=kk">
  <link rel="alternate" hreflang="ru" href="contact.html?lang=ru">
  <link rel="alternate" hreflang="en" href="contact.html?lang=en">
  <link rel="alternate" hreflang="x-default" href="contact.html">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/i18n.js"></script>
  <script src="js/nav.js" defer></script>
  <script src="js/contact.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main" data-i18n="common.skip">Skip to content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="index.html">
        <span class="brand-mark" aria-hidden="true">DT</span>
        <span class="brand-name">David Torossyan</span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span data-i18n="nav.menu">Menu</span>
      </button>
      <nav id="site-nav" class="site-nav" aria-label="Main navigation" data-i18n-attr="aria-label:nav.label">
        <ul>
          <li><a href="index.html" data-i18n="nav.home">Home</a></li>
          <li><a href="about.html" data-i18n="nav.about">About</a></li>
          <li><a href="projects.html" data-i18n="nav.projects">Projects</a></li>
          <li><a href="watches.html" data-i18n="nav.watches">Watches</a></li>
          <li><a href="contact.html" aria-current="page" data-i18n="nav.contact">Contact</a></li>
        </ul>
      </nav>
      <div class="lang-switch" role="group" aria-label="Language" data-i18n-attr="aria-label:lang.label">
        <a href="?lang=kk" hreflang="kk" lang="kk" data-lang="kk" title="Қазақша">KK</a>
        <a href="?lang=ru" hreflang="ru" lang="ru" data-lang="ru" title="Русский">RU</a>
        <a href="?lang=en" hreflang="en" lang="en" data-lang="en" title="English" aria-current="true">EN</a>
      </div>
    </div>
  </header>

  <main id="main" class="container" tabindex="-1">
    <header class="page-head">
      <h1 data-i18n="contact.title">Contact</h1>
      <p class="lead" data-i18n="contact.intro">You can write to me by e-mail or find me on the platforms below.</p>
    </header>

    <div class="contact-grid">
      <section class="card" aria-labelledby="email-title">
        <h2 id="email-title" data-i18n="contact.emailTitle">E-mail</h2>
        <div class="email-row">
          <a id="email-address" class="email-address" href="mailto:david.torossyan@pm.me">david.torossyan@pm.me</a>
          <button type="button" id="copy-email" class="btn btn-secondary" data-copy="david.torossyan@pm.me" hidden>
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>
            <span data-i18n="contact.copy">Copy address</span>
          </button>
        </div>
        <p id="copy-status" class="status" role="status"></p>
      </section>

      <section class="card" aria-labelledby="links-title">
        <h2 id="links-title" data-i18n="contact.linksTitle">Elsewhere</h2>
        <ul class="link-list">
          <li>
            <a href="https://t.me/DavidCoding" target="_blank" rel="noopener noreferrer">
              <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2l-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg>
              <span class="link-text"><span data-i18n="contact.telegram">Telegram channel</span> <span class="link-handle">@DavidCoding</span></span>
              <span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href="https://github.com/Xseron" target="_blank" rel="noopener noreferrer">
              <svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
              <span class="link-text">GitHub <span class="link-handle">Xseron</span></span>
              <span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/david-torossyan/" target="_blank" rel="noopener noreferrer">
              <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z"/></svg>
              <span class="link-text">LinkedIn <span class="link-handle">david-torossyan</span></span>
              <span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/_davidster_/" target="_blank" rel="noopener noreferrer">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              <span class="link-text">Instagram <span class="link-handle">@_davidster_</span></span>
              <span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href="https://www.threads.com/@_davidster_" target="_blank" rel="noopener noreferrer">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/></svg>
              <span class="link-text">Threads <span class="link-handle">@_davidster_</span></span>
              <span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </section>
    </div>

    <section class="form-section" aria-labelledby="form-title">
      <h2 id="form-title" data-i18n="contact.formTitle">Write a message</h2>
      <p class="muted" data-i18n="contact.formIntro">The form sends nothing by itself: it opens your e-mail app with the message filled in.</p>

      <form id="contact-form" class="form" action="mailto:david.torossyan@pm.me" method="post" enctype="text/plain">
        <div class="field">
          <label for="cf-name" data-i18n="contact.nameLabel">Your name</label>
          <input id="cf-name" name="name" type="text" autocomplete="name" required maxlength="100" aria-describedby="cf-name-hint cf-name-error">
          <p id="cf-name-hint" class="hint" data-i18n="contact.nameHint">1–100 characters.</p>
          <p id="cf-name-error" class="field-error"></p>
        </div>

        <div class="field">
          <label for="cf-email" data-i18n="contact.emailLabel">Your e-mail</label>
          <input id="cf-email" name="email" type="email" autocomplete="email" inputmode="email" required maxlength="254" spellcheck="false" aria-describedby="cf-email-hint cf-email-error">
          <p id="cf-email-hint" class="hint" data-i18n="contact.emailHint">For example, name@example.com.</p>
          <p id="cf-email-error" class="field-error"></p>
        </div>

        <div class="field">
          <label for="cf-message" data-i18n="contact.messageLabel">Message</label>
          <textarea id="cf-message" name="message" rows="7" required minlength="10" maxlength="1500" aria-describedby="cf-message-hint cf-message-error"></textarea>
          <div class="field-foot">
            <p id="cf-message-hint" class="hint" data-i18n="contact.messageHint">10–1500 characters.</p>
            <p id="cf-message-count" class="hint counter">0 of 1500 characters</p>
          </div>
          <p id="cf-message-error" class="field-error"></p>
        </div>

        <div class="actions">
          <button type="submit" class="btn btn-primary">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
            <span data-i18n="contact.submit">Open in e-mail app</span>
          </button>
        </div>

        <p id="form-status" class="status" role="status"></p>
        <p><a id="mailto-link" class="btn btn-secondary" href="mailto:david.torossyan@pm.me" hidden data-i18n="contact.openAgain">Open the prepared e-mail</a></p>
      </form>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <nav class="social-nav" aria-label="Social links" data-i18n-attr="aria-label:footer.social">
      <ul class="social">
        <li><a href="https://t.me/DavidCoding" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2l-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg><span class="sr-only">Telegram</span></a></li>
        <li><a href="https://github.com/Xseron" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg><span class="sr-only">GitHub</span></a></li>
        <li><a href="https://www.linkedin.com/in/david-torossyan/" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z"/></svg><span class="sr-only">LinkedIn</span></a></li>
        <li><a href="mailto:david.torossyan@pm.me"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><span class="sr-only">E-mail: david.torossyan@pm.me</span></a></li>
      </ul>
      </nav>
      <p class="footer-note" data-i18n="footer.note">This site sets no cookies and has no trackers.</p>
      <p class="footer-links"><a href="privacy.html" data-i18n="nav.privacy">Privacy</a> <span aria-hidden="true">·</span> <span>© 2026 David Torossyan</span> <span aria-hidden="true">·</span> <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener noreferrer">CC BY-NC-SA 4.0</a></p>
      <ul class="badges">
        <li><a class="badge b-512" href="https://512kb.club/" target="_blank" rel="noopener noreferrer"><span>512KB</span><span>~40 KB</span></a></li>
        <li><span class="badge b-any"><span>Viewable in</span><span>ANY browser</span></span></li>
        <li><a href="https://jigsaw.w3.org/css-validator/check/referer" target="_blank" rel="noopener noreferrer"><img class="badge-img" src="img/vcss-blue.png" width="88" height="31" alt="Valid CSS (W3C)"></a></li>
        <li><span class="badge b-free"><span>KEEP THE WEB</span><span>FREE</span></span></li>
        <li><span class="badge b-troll"><span>we do a little</span><span>trolling</span></span></li>
      </ul>
    </div>
  </footer>
</body>
</html>
===== js/i18n.js =====
/*
 * i18n.js — language detection, loading and switching.
 * Loaded synchronously in <head> on every page (tiny, no dependencies).
 *
 * Order of precedence (FR-03):
 *   1. ?lang=kk|ru|en in the URL (valid value is also saved)
 *   2. localStorage "lang"
 *   3. the browser language (first of navigator.languages that is kk/ru/en)
 *   4. English
 * Unknown values are ignored at every step.
 *
 * Texts: every element with data-i18n="key" gets textContent = dict[key].
 * Attributes: data-i18n-attr="attr:key;attr2:key2".
 * Page meta: <html data-page="X"> uses keys X.metaTitle and X.metaDesc.
 * Never uses innerHTML.
 */
(() => {
  'use strict';

  const SUPPORTED = ['kk', 'ru', 'en'];
  const DEFAULT_LANG = 'en';
  const STORAGE_KEY = 'lang';
  const PENDING_CLASS = 'i18n-pending';
  const PENDING_TIMEOUT_MS = 2000;

  const root = document.documentElement;
  const scriptSrc = document.currentScript && document.currentScript.src;
  // Resolve dictionaries relative to this script, so 404.html works at any URL depth.
  const dictBase = new URL('../i18n/', scriptSrc || window.location.href);

  root.classList.add('js');

  const isSupported = (value) => SUPPORTED.includes(value);

  const storage = (() => {
    try {
      const probe = '__i18n_probe__';
      window.localStorage.setItem(probe, probe);
      window.localStorage.removeItem(probe);
      return window.localStorage;
    } catch (err) {
      return null;
    }
  })();

  function readSaved() {
    if (!storage) return null;
    try {
      const value = storage.getItem(STORAGE_KEY);
      return isSupported(value) ? value : null;
    } catch (err) {
      return null;
    }
  }

  function save(lang) {
    if (!storage) return;
    try {
      storage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* storage full or blocked: ignore */
    }
  }

  function readUrl() {
    try {
      const raw = new URLSearchParams(window.location.search).get('lang');
      const value = raw ? raw.trim().toLowerCase() : '';
      return isSupported(value) ? value : null;
    } catch (err) {
      return null;
    }
  }

  function readBrowser() {
    const list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ''];
    for (const tag of list) {
      const primary = String(tag).toLowerCase().split('-')[0];
      if (isSupported(primary)) return primary;
    }
    return null;
  }

  function detect() {
    const fromUrl = readUrl();
    if (fromUrl) {
      save(fromUrl);
      return fromUrl;
    }
    return readSaved() || readBrowser() || DEFAULT_LANG;
  }

  const dicts = Object.create(null);
  const inflight = Object.create(null);
  let current = DEFAULT_LANG; // the HTML ships English

  function load(lang) {
    if (dicts[lang]) return Promise.resolve(dicts[lang]);
    if (!inflight[lang]) {
      const url = new URL(lang + '.json', dictBase).href;
      inflight[lang] = fetch(url, { credentials: 'same-origin' })
        .then((res) => {
          if (!res.ok) throw new Error('HTTP ' + res.status + ' for ' + url);
          return res.json();
        })
        .then((data) => {
          if (!data || typeof data !== 'object') throw new Error('Invalid dictionary: ' + url);
          dicts[lang] = data;
          return data;
        })
        .finally(() => {
          delete inflight[lang];
        });
    }
    return inflight[lang];
  }

  /** Translate a key; {name} placeholders are replaced from vars (as plain text). */
  function t(key, vars) {
    let str = (dicts[current] && dicts[current][key]) || (dicts.en && dicts.en[key]);
    if (typeof str !== 'string' || !str) return key;
    if (vars) {
      str = str.replace(/\{(\w+)\}/g, (match, name) =>
        Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match);
    }
    return str;
  }

  function setMeta(selector, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  }

  function isText(value) {
    return typeof value === 'string' && value.trim() !== '';
  }

  // If localStorage is unavailable, carry the language in internal links instead.
  function decorateLinks(lang) {
    if (storage) return;
    document.querySelectorAll('a[href]').forEach((a) => {
      if (a.hasAttribute('data-lang')) return;
      const href = a.getAttribute('href');
      if (!href || /^(mailto:|tel:|#)/i.test(href)) return;
      let url;
      try {
        url = new URL(href, window.location.href);
      } catch (err) {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (!/(\.html|\/)$/.test(url.pathname)) return;
      url.searchParams.set('lang', lang);
      a.setAttribute('href', url.pathname + url.search + url.hash);
    });
  }

  function apply(lang) {
    const dict = dicts[lang];
    if (!dict) return;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = dict[el.getAttribute('data-i18n')];
      if (isText(value)) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.getAttribute('data-i18n-attr').split(';').forEach((pair) => {
        const idx = pair.indexOf(':');
        if (idx < 1) return;
        const attr = pair.slice(0, idx).trim();
        const value = dict[pair.slice(idx + 1).trim()];
        if (attr && isText(value)) el.setAttribute(attr, value);
      });
    });

    root.setAttribute('lang', lang);

    const page = root.getAttribute('data-page');
    if (page) {
      const title = dict[page + '.metaTitle'];
      const desc = dict[page + '.metaDesc'];
      if (isText(title)) {
        document.title = title;
        setMeta('meta[property="og:title"]', title);
      }
      if (isText(desc)) {
        setMeta('meta[name="description"]', desc);
        setMeta('meta[property="og:description"]', desc);
      }
    }

    document.querySelectorAll('a[data-lang]').forEach((a) => {
      if (a.getAttribute('data-lang') === lang) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });

    current = lang;
    decorateLinks(lang);
    document.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang } }));
  }

  function updateUrl(lang) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
    } catch (err) {
      /* file:// or very old browser: ignore */
    }
  }

  let pendingTimer = 0;
  function unhide() {
    root.classList.remove(PENDING_CLASS);
    if (pendingTimer) {
      clearTimeout(pendingTimer);
      pendingTimer = 0;
    }
  }

  function setLang(lang, opts) {
    const options = opts || {};
    if (!isSupported(lang)) return Promise.resolve(current);
    return load(lang)
      .then(() => {
        apply(lang);
        if (options.save) save(lang);
        if (options.updateUrl) updateUrl(lang);
        return lang;
      })
      .catch((err) => {
        console.warn('[i18n] could not load "' + lang + '":', err);
        return current;
      })
      .finally(unhide);
  }

  // ---- start-up ----
  const initial = detect();
  if (initial !== DEFAULT_LANG) {
    root.classList.add(PENDING_CLASS);
    pendingTimer = setTimeout(unhide, PENDING_TIMEOUT_MS);
  }
  load(initial).catch(() => null); // start the request while the page parses

  function start() {
    setLang(initial);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }

  // KK / RU / EN links: switch in place and stay on the same page (FR-02).
  document.addEventListener('click', (event) => {
    const target = event.target;
    const link = target && target.closest ? target.closest('a[data-lang]') : null;
    if (!link) return;
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const lang = link.getAttribute('data-lang');
    if (!isSupported(lang)) return;
    event.preventDefault();
    setLang(lang, { save: true, updateUrl: true });
  });

  // Page restored from the back/forward cache: catch up with a newer choice.
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    const saved = readSaved();
    if (saved && saved !== current) setLang(saved, { updateUrl: true });
  });

  window.I18N = Object.freeze({
    t,
    setLang: (lang) => setLang(lang, { save: true, updateUrl: true }),
    get lang() {
      return current;
    },
    supported: SUPPORTED.slice()
  });
})();
===== js/nav.js =====
/*
 * nav.js — menu button for widths under 720 px.
 * Without JavaScript the navigation is always visible (CSS uses html.js).
 */
(() => {
  'use strict';

  const button = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!button || !nav) return;

  const mobile = window.matchMedia('(max-width: 719.98px)');

  const isOpen = () => button.getAttribute('aria-expanded') === 'true';

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  button.addEventListener('click', () => {
    setOpen(!isOpen());
  });

  // Close after choosing a link.
  nav.addEventListener('click', (event) => {
    if (event.target.closest && event.target.closest('a')) setOpen(false);
  });

  // Escape closes the menu and returns focus to the button.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });

  // Click outside closes the menu.
  document.addEventListener('click', (event) => {
    if (!isOpen()) return;
    if (nav.contains(event.target) || button.contains(event.target)) return;
    setOpen(false);
  });

  // Growing past 720 px resets the state.
  const onChange = (event) => {
    if (!event.matches) setOpen(false);
  };
  if (typeof mobile.addEventListener === 'function') mobile.addEventListener('change', onChange);
  else if (typeof mobile.addListener === 'function') mobile.addListener(onChange);
})();
===== js/contact.js =====
/*
 * contact.js — Copy button and the contact form (FR-08).
 * - Validates in the browser, shows errors next to each field in the current language.
 * - Valid input opens a pre-filled mailto: link. User input reaches the URL only
 *   through encodeURIComponent and the page only through textContent (NFR-06).
 * - Without JavaScript the form falls back to native validation + mailto: action.
 */
(() => {
  'use strict';

  const EMAIL = 'david.torossyan@pm.me';
  const NAME_MAX = 100;
  const MSG_MIN = 10;
  const MSG_MAX = 1500;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /** Translated text, or '' when the key is not available. */
  function tr(key, vars) {
    if (!window.I18N || typeof window.I18N.t !== 'function') return '';
    const value = window.I18N.t(key, vars);
    return value === key ? '' : value;
  }

  // ---------- Copy button ----------
  const copyBtn = document.getElementById('copy-email');
  const copyStatus = document.getElementById('copy-status');
  const emailNode = document.getElementById('email-address');
  let copyKey = null;

  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.className = 'offscreen';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } finally {
      area.remove();
    }
    if (!ok) throw new Error('copy failed');
  }

  function selectNode(node) {
    if (!node || !window.getSelection) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function renderCopy() {
    if (copyStatus) copyStatus.textContent = copyKey ? tr(copyKey) : '';
  }

  if (copyBtn) {
    copyBtn.hidden = false;
    copyBtn.addEventListener('click', async () => {
      const value = copyBtn.getAttribute('data-copy') || EMAIL;
      try {
        await copyText(value);
        copyKey = 'contact.copied';
      } catch (err) {
        copyKey = 'contact.copyFailed';
        selectNode(emailNode);
      }
      copyBtn.focus();
      renderCopy();
    });
  }

  // ---------- Form ----------
  const form = document.getElementById('contact-form');
  if (!form) {
    document.addEventListener('i18n:change', renderCopy);
    return;
  }

  form.noValidate = true;

  const status = document.getElementById('form-status');
  const mailLink = document.getElementById('mailto-link');
  const counter = document.getElementById('cf-message-count');

  const fields = {
    name: {
      input: form.elements.namedItem('name'),
      check(value) {
        const v = value.trim();
        if (!v) return 'contact.errNameEmpty';
        if (v.length > NAME_MAX) return 'contact.errNameLong';
        return null;
      }
    },
    email: {
      input: form.elements.namedItem('email'),
      check(value) {
        return EMAIL_RE.test(value.trim()) ? null : 'contact.errEmail';
      }
    },
    message: {
      input: form.elements.namedItem('message'),
      check(value) {
        const v = value.trim();
        if (v.length < MSG_MIN) return 'contact.errMsgShort';
        if (v.length > MSG_MAX) return 'contact.errMsgLong';
        return null;
      }
    }
  };

  const names = Object.keys(fields);
  names.forEach((name) => {
    const field = fields[name];
    field.error = document.getElementById(field.input.id + '-error');
    field.key = null;
  });

  let submitted = false;
  let statusKey = null;

  function renderField(field) {
    if (field.key) {
      field.error.textContent = tr(field.key) || field.input.validationMessage || '';
      field.input.setAttribute('aria-invalid', 'true');
    } else {
      field.error.textContent = '';
      field.input.removeAttribute('aria-invalid');
    }
  }

  function validate(name) {
    const field = fields[name];
    field.key = field.check(field.input.value);
    renderField(field);
    return !field.key;
  }

  function renderCounter() {
    if (!counter) return;
    const n = String(fields.message.input.value.length);
    counter.textContent = tr('contact.counter', { n, max: String(MSG_MAX) }) || (n + ' / ' + MSG_MAX);
  }

  function renderStatus() {
    if (status) status.textContent = statusKey ? tr(statusKey) : '';
  }

  names.forEach((name) => {
    const field = fields[name];
    field.input.addEventListener('input', () => {
      if (submitted || field.key) validate(name);
      if (name === 'message') renderCounter();
    });
    field.input.addEventListener('blur', () => {
      if (field.input.value.trim() !== '') validate(name);
    });
  });

  function buildMailto(name, email, message) {
    const subject = tr('contact.subject', { name }) || name;
    const replyTo = tr('contact.replyTo', { email }) || email;
    const body = message + '\r\n\r\n— ' + name + '\r\n' + replyTo;
    return 'mailto:' + EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitted = true;

    const firstInvalid = names.map((name) => (validate(name) ? null : name)).find(Boolean);
    if (firstInvalid) {
      statusKey = null;
      renderStatus();
      if (mailLink) mailLink.hidden = true;
      fields[firstInvalid].input.focus();
      return;
    }

    const url = buildMailto(
      fields.name.input.value.trim(),
      fields.email.input.value.trim(),
      fields.message.input.value.trim()
    );

    if (mailLink) {
      mailLink.href = url;
      mailLink.hidden = false;
    }
    statusKey = 'contact.opened';
    renderStatus();
    window.location.href = url;
  });

  document.addEventListener('i18n:change', () => {
    names.forEach((name) => renderField(fields[name]));
    renderCounter();
    renderStatus();
    renderCopy();
  });

  renderCounter();
})();
===== css/style.css =====
/* ==========================================================================
   David Torossyan — personal site
   One stylesheet for all pages and all three languages. Dark theme only.
   Contrast targets (WCAG AA): text >= 4.5:1, controls/focus >= 3:1.
   ========================================================================== */

:root {
  --bg: #0b0f14;
  --surface: #121a23;
  --surface-2: #192330;
  --border: #2b3746;
  --control: #6f8195;      /* control borders: ~4.6:1 on --bg */
  --text: #e8eef4;         /* ~16:1 on --bg */
  --muted: #a9b6c3;        /* ~8.5:1 on --surface */
  --accent: #5eea9a;       /* ~12:1 on --bg */
  --accent-strong: #8ff5ba;
  --on-accent: #04140b;    /* text on accent buttons */
  --danger: #ff9b9b;       /* ~8:1 on --bg */
  --focus: #ffd166;        /* focus ring, ~12:1 on --bg */

  --radius: 12px;
  --maxw: 1100px;
  --header-h: 64px;

  --font: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Helvetica Neue", Arial, sans-serif;
  --mono: ui-monospace, "Cascadia Mono", "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;

  color-scheme: dark;
}

/* ---------- Base ---------- */

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}

@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(1200px 600px at 85% -10%, rgba(94, 234, 154, 0.07), transparent 60%),
    var(--bg);
  color: var(--text);
  font-family: var(--font);
  font-size: 1.0625rem;
  line-height: 1.6;
  overflow-wrap: break-word;
}

/* Hide the English placeholder text while a kk/ru dictionary loads
   (class is set by js/i18n.js and always removed within 2 s). */
html.i18n-pending body {
  visibility: hidden;
}

main {
  flex: 1 0 auto;
  outline: none;
}

img,
svg {
  max-width: 100%;
}

img {
  display: block;
  height: auto;
}

a {
  color: var(--accent);
  text-underline-offset: 0.18em;
}

a:hover {
  color: var(--accent-strong);
}

:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 3px;
  border-radius: 4px;
}

h1,
h2,
h3 {
  line-height: 1.2;
  letter-spacing: -0.01em;
}

h1 {
  font-size: clamp(2rem, 5vw, 3rem);
  margin: 0 0 0.5rem;
}

h2 {
  font-size: clamp(1.35rem, 3vw, 1.75rem);
  margin: 2.5rem 0 1rem;
}

h3 {
  font-size: 1.125rem;
  margin: 0 0 0.25rem;
}

p {
  margin: 0 0 1rem;
}

.muted {
  color: var(--muted);
}

.sr-only {
  position: absolute !important;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

.offscreen {
  position: fixed;
  top: 0;
  left: -9999px;
  opacity: 0;
}

.skip-link {
  position: absolute;
  left: 1rem;
  top: -100px;
  z-index: 100;
  padding: 0.6rem 1rem;
  background: var(--accent);
  color: var(--on-accent);
  font-weight: 700;
  border-radius: 8px;
  text-decoration: none;
}

.skip-link:focus {
  top: 0.75rem;
  color: var(--on-accent);
}

.container {
  width: 100%;
  max-width: var(--maxw);
  margin-inline: auto;
  padding-inline: clamp(1rem, 4vw, 2rem);
}

.icon {
  width: 20px;
  height: 20px;
  flex: none;
  vertical-align: -0.2em;
}

.icon-sm {
  width: 15px;
  height: 15px;
  vertical-align: -0.1em;
}

/* ---------- Header and navigation ---------- */

.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(11, 15, 20, 0.94);
  border-bottom: 1px solid var(--border);
}

@supports (backdrop-filter: blur(8px)) {
  .site-header {
    background: rgba(11, 15, 20, 0.82);
    backdrop-filter: blur(8px);
  }
}

.header-inner {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1rem;
  min-height: var(--header-h);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin-right: auto;
  color: var(--text);
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
}

.brand:hover {
  color: var(--text);
}

.brand-mark {
  display: inline-grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--accent);
  border-radius: 10px;
  color: var(--accent);
  font-family: var(--mono);
  font-size: 0.95rem;
}

.site-nav {
  order: 1;
}

.site-nav ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.site-nav a {
  display: block;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  color: var(--text);
  text-decoration: none;
}

.site-nav a:hover {
  background: var(--surface-2);
  color: var(--text);
}

.site-nav a[aria-current="page"] {
  color: var(--accent);
  background: var(--surface);
  box-shadow: inset 0 -2px 0 var(--accent);
}

.lang-switch {
  order: 2;
  display: flex;
  gap: 0.2rem;
  padding: 3px;
  border: 1px solid var(--border);
  border-radius: 10px;
}

.lang-switch a {
  display: inline-grid;
  place-items: center;
  min-width: 40px;
  min-height: 36px;
  border-radius: 7px;
  color: var(--muted);
  font-family: var(--mono);
  font-size: 0.875rem;
  text-decoration: none;
}

.lang-switch a:hover {
  color: var(--text);
  background: var(--surface-2);
}

.lang-switch a[aria-current="true"] {
  background: var(--accent);
  color: var(--on-accent);
  font-weight: 700;
}

.menu-toggle {
  display: none;
  align-items: center;
  gap: 0.4rem;
  min-height: 44px;
  padding: 0 0.8rem;
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--control);
  border-radius: 10px;
  font: inherit;
  cursor: pointer;
}

.menu-toggle:hover {
  background: var(--surface-2);
}

.menu-toggle[aria-expanded="true"] {
  border-color: var(--accent);
}

@media (max-width: 719.98px) {
  .header-inner {
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .lang-switch {
    order: 2;
  }

  .js .menu-toggle {
    display: inline-flex;
    order: 3;
  }

  .site-nav {
    order: 4;
    flex-basis: 100%;
  }

  /* Without JavaScript the nav stays visible as a wrapped row. */
  html:not(.js) .site-nav {
    padding-bottom: 0.5rem;
  }

  .js .site-nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    padding: 0.5rem clamp(1rem, 4vw, 2rem) 1rem;
    background: var(--bg);
    border-bottom: 1px solid var(--border);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.45);
  }

  .js .site-nav.is-open {
    display: block;
  }

  .js .site-nav ul {
    flex-direction: column;
  }

  .js .site-nav a {
    display: flex;
    align-items: center;
    min-height: 44px;
    padding: 0.6rem 1rem;
  }
}

@media (max-width: 559.98px) {
  .brand-name {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    white-space: nowrap;
  }
}

/* ---------- Page sections ---------- */

.page-head {
  padding-block: clamp(2rem, 6vw, 3.5rem) 0.5rem;
}

.lead {
  max-width: 65ch;
  color: var(--muted);
  font-size: 1.125rem;
}

.prose,
.prose-page p {
  max-width: 68ch;
}

.list {
  margin: 0 0 1rem;
  padding-left: 1.25rem;
}

.list li {
  margin-bottom: 0.4rem;
}

.list li::marker {
  color: var(--accent);
}

.more {
  margin-top: 2rem;
}

/* ---------- Home hero ---------- */

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: 2rem;
  align-items: center;
  padding-block: clamp(1.5rem, 4vw, 2.5rem);
}

.eyebrow {
  margin: 0 0 0.25rem;
  color: var(--accent);
  font-weight: 600;
}

.role {
  margin: 0 0 0.75rem;
  font-size: clamp(1.1rem, 2.4vw, 1.35rem);
  font-weight: 600;
}

.hero .lead {
  margin-bottom: 1rem;
}

.chips-label {
  margin: 0 0 0.35rem;
  color: var(--muted);
  font-size: 0.95rem;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0 0 1.5rem;
  padding: 0;
  list-style: none;
}

.chips li {
  padding: 0.2rem 0.65rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 999px;
  font-family: var(--mono);
  font-size: 0.875rem;
}

.hero-photo img {
  width: min(100%, 280px);
  aspect-ratio: 1 / 1;
  object-fit: cover;
  margin-inline: auto;
  border: 1px solid var(--border);
  border-radius: 24px;
  box-shadow: 0 0 0 6px rgba(94, 234, 154, 0.08);
}

@media (max-width: 719.98px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .hero-photo {
    order: -1;
  }

  .hero-photo img {
    width: 150px;
    margin-inline: 0;
    border-radius: 20px;
  }
}

/* ---------- Buttons ---------- */

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.6rem 1.1rem;
  border: 1px solid transparent;
  border-radius: 10px;
  font: inherit;
  font-weight: 600;
  line-height: 1.2;
  text-decoration: none;
  cursor: pointer;
}

.btn[hidden] {
  display: none;
}

.btn-primary {
  background: var(--accent);
  color: var(--on-accent);
}

.btn-primary:hover {
  background: var(--accent-strong);
  color: var(--on-accent);
}

.btn-secondary {
  background: transparent;
  color: var(--text);
  border-color: var(--control);
}

.btn-secondary:hover {
  background: var(--surface-2);
  color: var(--text);
}

/* ---------- Cards and grids ---------- */

.grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr));
}

.card {
  min-width: 0;
  padding: 1.25rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.card h2 {
  margin-top: 0;
}

.card p {
  margin: 0.5rem 0 0;
  color: var(--muted);
}

.card-title {
  margin: 0;
  font-size: 1.2rem;
}

.card-icon {
  width: 28px;
  height: 28px;
  margin-bottom: 0.75rem;
  color: var(--accent);
}

.project {
  display: flex;
  flex-direction: column;
}

.project > p {
  flex: 1 0 auto;
}

.meta {
  display: grid;
  gap: 0.35rem;
  margin: 1rem 0 0;
  padding-top: 0.75rem;
  border-top: 1px solid var(--border);
  font-size: 0.95rem;
}

.meta div {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.meta dt {
  color: var(--muted);
}

.meta dt::after {
  content: ":";
}

.meta dd {
  margin: 0;
  min-width: 0;
}

.ext-link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  word-break: break-word;
}

.notice {
  margin-top: 2.5rem;
  padding: 1.25rem;
  border: 1px dashed var(--control);
  border-radius: var(--radius);
}

.notice h2 {
  margin-top: 0;
}

.notice p {
  margin: 0;
  color: var(--muted);
}

/* ---------- About timeline ---------- */

.timeline {
  display: grid;
  gap: 1.25rem;
}

.entry {
  padding-left: 1rem;
  border-left: 2px solid var(--border);
}

.entry p,
.entry ul {
  max-width: 68ch;
  margin-bottom: 0;
  color: var(--muted);
}

.entry .entry-meta {
  margin: 0 0 0.35rem;
  color: var(--accent);
  font-size: 0.95rem;
  font-weight: 600;
}

/* ---------- Watches ---------- */

.split {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 200px;
  gap: 2rem;
  align-items: start;
}

.deco-watch {
  width: 180px;
  height: auto;
  margin-top: 3rem;
  color: var(--border);
}

@media (max-width: 719.98px) {
  .split {
    grid-template-columns: 1fr;
  }

  .deco-watch {
    display: none;
  }
}

/* ---------- Contact ---------- */

.contact-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  align-items: start;
}

.email-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.email-address {
  font-size: 1.15rem;
  font-weight: 600;
  word-break: break-all;
}

.link-list {
  display: grid;
  gap: 0.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.link-list a {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 44px;
  padding: 0.4rem 0.5rem;
  border-radius: 8px;
  color: var(--text);
  text-decoration: none;
}

.link-list a:hover {
  background: var(--surface-2);
  color: var(--text);
}

.link-list .icon {
  color: var(--accent);
}

.link-text {
  min-width: 0;
}

.link-handle {
  color: var(--muted);
  word-break: break-all;
}

.form-section {
  margin-top: 1rem;
}

.form {
  display: grid;
  gap: 1.25rem;
  max-width: 640px;
}

.field label {
  display: block;
  margin-bottom: 0.35rem;
  font-weight: 600;
}

.field input,
.field textarea {
  display: block;
  width: 100%;
  min-height: 44px;
  padding: 0.65rem 0.8rem;
  background: var(--bg);
  color: var(--text);
  border: 1px solid var(--control);
  border-radius: 8px;
  font: inherit;
}

.field textarea {
  min-height: 9rem;
  resize: vertical;
}

.field input:focus-visible,
.field textarea:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 1px;
  border-radius: 8px;
}

.field [aria-invalid="true"] {
  border: 2px solid var(--danger);
}

.field-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 1rem;
}

.hint {
  margin: 0.3rem 0 0;
  color: var(--muted);
  font-size: 0.9rem;
}

.field-error {
  margin: 0.35rem 0 0;
  color: var(--danger);
  font-size: 0.95rem;
  font-weight: 600;
}

.field-error:empty,
.status:empty {
  display: none;
}

.status {
  margin: 0.75rem 0 0;
  color: var(--text);
}

/* ---------- 404 ---------- */

.notfound {
  padding-block: clamp(3rem, 10vw, 5rem);
  text-align: center;
}

.notfound .lead {
  margin-inline: auto;
}

.code {
  margin: 0 0 0.5rem;
  color: var(--accent);
  font-family: var(--mono);
  font-size: clamp(4rem, 15vw, 7rem);
  font-weight: 700;
  line-height: 1;
}

/* ---------- Footer ---------- */

.site-footer {
  margin-top: 3rem;
  padding-block: 1.5rem;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.95rem;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2rem;
}

.footer-inner p {
  margin: 0;
}

.social {
  display: flex;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.social a {
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--border);
  border-radius: 10px;
  color: var(--text);
}

.social a:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.footer-links a[aria-current="page"] {
  font-weight: 700;
}

/* ---------- Accessibility modes ---------- */

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition: none !important;
    animation: none !important;
  }
}

@media (forced-colors: active) {
  .lang-switch a[aria-current="true"],
  .site-nav a[aria-current="page"] {
    border: 2px solid CanvasText;
  }

  .btn,
  .card,
  .menu-toggle {
    border: 1px solid CanvasText;
  }
}

/* Retro 88x31 buttons, drawn in CSS (no third-party images) */
.badges { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; margin: 12px 0 0; padding: 0; width: 100%; }
.badge { display: inline-flex; width: 88px; height: 31px; box-sizing: border-box; border: 1px solid #000; font: 700 9px/1.05 "Courier New", monospace; text-decoration: none; overflow: hidden; }
.badge span { display: flex; align-items: center; justify-content: center; text-align: center; }
.b-512 { background: #ffd23f; color: #111; }
.b-512 span:first-child { width: 44%; background: #c9a227; }
.b-512 span:last-child { width: 56%; }
.b-any, .b-troll { flex-direction: column; justify-content: center; background: #d4d0c8; color: #000; border: 2px outset #fff; }
.b-css { background: #fff; color: #1d5fa8; }
.b-css span:first-child { width: 45%; background: #1d5fa8; color: #fff; font-size: 12px; }
.b-css span:last-child { width: 55%; color: #0a7d2c; }
.b-free { flex-direction: column; justify-content: center; background: #000; color: #39ff14; letter-spacing: .5px; }
.badge:focus-visible { outline: 2px solid var(--accent, #4ade80); outline-offset: 2px; }

.social-nav { display: block; }
.badge-img { display: block; width: 88px; height: 31px; }
===== .htaccess =====
  # ---------------------------------------------------------------
  # David Torossyan — personal site (InfinityFree, Apache-compatible)
  # ---------------------------------------------------------------

  # --- Charset and MIME types ---
AddDefaultCharset UTF-8
AddCharset UTF-8 .html .css .js .json .txt
AddType application/json .json
AddType image/webp .webp

  # --- Index and error pages ---
DirectoryIndex index.html
ErrorDocument 404 /404.html

  # --- No directory listings ---
Options -Indexes

<IfModule mod_rewrite.c>
  RewriteEngine On

  # 301 http -> https.
  # Both conditions must be true, so a proxy that terminates TLS
  # (X-Forwarded-Proto: https) does not cause a redirect loop.
  RewriteCond %{HTTPS} off
  RewriteCond %{HTTP:X-Forwarded-Proto} !https
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

  # Repository-only files must not be served even if uploaded by mistake.
  RewriteRule ^(tools|design|\.git)(/|$) - [R=404,L]
  RewriteRule ^(README|AGENTS)\.md$ - [R=404,L]
</IfModule>

  # --- Security headers (remove this block if the host answers 500) ---
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "DENY"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), interest-cohort=()"
  Header always set Content-Security-Policy "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; connect-src 'self'; form-action 'self' mailto:; base-uri 'self'; object-src 'none'; frame-ancestors 'none'"
</IfModule>

  # --- Caching: short for texts (translations change), longer for the photo ---
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType text/css "access plus 1 hour"
  ExpiresByType application/javascript "access plus 1 hour"
  ExpiresByType text/javascript "access plus 1 hour"
  ExpiresByType application/json "access plus 1 hour"
  ExpiresByType image/webp "access plus 30 days"
</IfModule>
===== i18n/kk.json =====
{
  "common.skip": "Негізгі мазмұнға өту",
  "common.newTab": "(жаңа қойындыда ашылады)",
  "common.noLink": "Ашық сілтеме жоқ",
  "nav.label": "Негізгі навигация",
  "nav.home": "Басты бет",
  "nav.about": "Мен туралы",
  "nav.projects": "Жобалар",
  "nav.watches": "Сағаттар",
  "nav.contact": "Байланыс",
  "nav.privacy": "Құпиялылық",
  "nav.menu": "Мәзір",
  "lang.label": "Тіл",
  "footer.social": "Әлеуметтік желілер",
  "footer.note": "Сайт cookie орнатпайды және трекер қолданбайды.",
  "home.metaTitle": "David Torossyan — Go әзірлеушісі",
  "home.metaDesc": "David Torossyan — Gamma Technologies компаниясындағы Go әзірлеушісі және ҚБТУ студенті (бағдарламалық инженерия), Алматы. Жобалар, тәжірибе және байланыс.",
  "home.hello": "Сәлем, мен",
  "home.role": "Go әзірлеушісі · ҚБТУ студенті, бағдарламалық инженерия",
  "home.lead": "Gamma Technologies компаниясында Go тілінде криптографиялық кітапханалар мен VPN инфрақұрылымын жасаймын, ал 2022 жылдан бері өзімнің JaiSite студиямда сайттар мен қосымшалар әзірлеймін. Алматыда тұрамын.",
  "home.stackLabel": "Құралдарым",
  "home.ctaProjects": "Жобаларды көру",
  "home.ctaContact": "Байланысу",
  "home.photoAlt": "David Torossyan портреті",
  "home.cardsTitle": "Немен айналысамын",
  "home.card1Title": "Go әзірлеу: Gamma Technologies",
  "home.card1Text": "Криптографиялық кітапханалар, VPN инфрақұрылымы және HSM интеграциялары. Толық мәліметтер NDA бойынша құпия.",
  "home.card2Title": "JaiSite студиясы",
  "home.card2Text": "2022 жылдан бері менің студиям: сайттар, мобильді қосымшалар, SEO және Telegram боттары — идеядан іске қосуға дейін.",
  "home.card3Title": "Black Ice хакерспейсі",
  "home.card3Text": "Алматыдағы IT әуесқойларының тәуелсіз зертханасы мен қауымдастығының резиденті.",
  "about.metaTitle": "Мен туралы — David Torossyan",
  "about.metaDesc": "ҚБТУ мен Республикалық физика-математика мектебіндегі оқу, Gamma Technologies компаниясындағы Go бойынша жұмыс, JaiSite студиясы және Black Ice хакерспейсі.",
  "about.title": "Мен туралы",
  "about.intro": "Менің атым Давид, 20 жастамын, Алматыда тұратын Go әзірлеушісімін. 15 жасымда фриланс жұмысын бастадым, содан бері нақты клиенттерге бағдарламалар жасап келемін.",
  "about.eduTitle": "Білім",
  "about.kbtuTitle": "Қазақстан-Британ техникалық университеті (ҚБТУ)",
  "about.kbtuText": "Қазір бағдарламалық инженерия (Computer Software Engineering) мамандығы бойынша оқимын, Алматы.",
  "about.schoolTitle": "Республикалық физика-математика мектебі (РФММ)",
  "about.schoolText": "Мектептің «цифрлық даму министрі» болдым (2023 жылғы қыркүйек – 2024 жылғы мамыр): мектеп процестерін цифрландырып, MPD бағдарламашылар қауымдастығын құрдым.",
  "about.workTitle": "Жұмыс",
  "about.gammaTitle": "Gamma Technologies — Golang әзірлеушісі",
  "about.gammaMeta": "2025 жылғы қазаннан бері",
  "about.gammaText": "Криптографиялық кітапханалар, VPN инфрақұрылымы және HSM интеграцияларымен жұмыс істеймін. Клиенттер, өнімдер мен код NDA бойынша құпия, сондықтан тек жұмыс түрін ғана сипаттаймын.",
  "about.jaisiteTitle": "JaiSite — негізін қалаушы",
  "about.jaisiteMeta": "2022 – қазір",
  "about.jaisiteText": "Толық циклді студия: сайттар, мобильді қосымшалар, SEO және Telegram боттары — алғашқы идеядан іске қосуға дейін.",
  "about.earlyTitle": "Бұрын",
  "about.early1": "15 жасымнан бастап фриланс әзірлеу.",
  "about.early2": "16 жасымда Myextra стартапының CTO-сы болдым (2023 жылғы сәуір – желтоқсан).",
  "about.early3": "QuantaSoil жобасының тең негізін қалаушысы және CFO-сы (2023 жылғы қыркүйек – қараша).",
  "about.toolsTitle": "Құралдар",
  "about.toolsText": "Жұмыста қолданатын тілдер мен құралдарым:",
  "about.communityTitle": "Қауымдастық",
  "about.communityText": "Мен Black Ice хакерспейсінің резидентімін. Бұл — Алматы шаһарындағы IT әуесқойларының тәуелсіз зертханасы мен қауымдастығы.",
  "about.hobbyTitle": "Кодтан тыс",
  "about.hobbyText": "Қол сағаттарын жинаймын.",
  "about.hobbyLink": "Хоббиім туралы толығырақ",
  "projects.metaTitle": "Жобалар — David Torossyan",
  "projects.metaDesc": "Ашық жобалар: Cashually, Mochiron Auction, Mochiron Cars, JaiSite, Analizy Prosto, Alma Cup және Nairi. Авторы — David Torossyan.",
  "projects.title": "Жобалар",
  "projects.intro": "Мен жұмыс істеген ашық жобалар. Әр карточкада стек пен сілтеме (бар болса) көрсетілген.",
  "projects.stackLabel": "Стек",
  "projects.linkLabel": "Сілтеме",
  "projects.cashuallyText": "Жеке қаржыға арналған қосымша: Kaspi, Freedom немесе Forte шот үзінділерін жүктеп, талдау, бюджет, болжам және мультивалюталық шоттар алыңыз. Қазір бета нұсқада.",
  "projects.mochironAuctionText": "Copart және IAAI автоаукциондарының агрегаторы: іздеу, CARFAX есептері, жеткізу құнының калькуляторы және 13-тен астам елге логистика.",
  "projects.mochironCarsText": "Каталогы, сүзгілері және контентті басқару жүйесі бар автокөлік сату платформасы.",
  "projects.jaisiteText": "Ашық бастапқы кодты link-in-bio бет құрастырушысы: барлық сілтемеңіз бір қарапайым бетте.",
  "projects.analizyText": "Invitro API арқылы медициналық талдауларға оңай тапсырыс беру.",
  "projects.almacupText": "Қазақстандағы университеттер арасындағы спорт турнирлеріне арналған платформа.",
  "projects.nairiText": "Қазақстан армян мәдени орталықтары қауымдастығының сайты.",
  "projects.ndaTitle": "NDA бойынша коммерциялық жұмыс",
  "projects.ndaText": "Gamma Technologies компаниясында Go тілінде криптографиялық кітапханалар мен VPN инфрақұрылымын жазамын. Клиенттер, өнімдер мен код құпия, сондықтан мұнда көрсетілмейді.",
  "projects.githubText": "Басқа кодтарым GitHub-та:",
  "watches.metaTitle": "Сағаттар — David Torossyan",
  "watches.metaDesc": "David Torossyan қол сағаттарын жинайды: механика және автоқұрау, жапон және швейцар сағаттары.",
  "watches.title": "Сағаттар",
  "watches.intro": "Пернетақтадан тыс кезде қол сағаттарын жинаймын, көбіне механикалық сағаттарды.",
  "watches.lookTitle": "Не жинаймын",
  "watches.look1": "Механикалық механизмдер, әсіресе қолда өзі бұралатын автоқұрау.",
  "watches.look2": "Жапон сағаттары, мысалы Seiko және Orient.",
  "watches.look3": "Швейцар сағаттары.",
  "watches.ctaText": "Сағаттар туралы сөйлескіңіз келе ме?",
  "watches.ctaLink": "Маған жазыңыз",
  "contact.metaTitle": "Байланыс — David Torossyan",
  "contact.metaDesc": "Байланыс: e-mail, Telegram, GitHub, LinkedIn және хат жазу формасы.",
  "contact.title": "Байланыс",
  "contact.intro": "Маған e-mail арқылы жазыңыз немесе төмендегі платформалардан табыңыз.",
  "contact.emailTitle": "Электрондық пошта",
  "contact.copy": "Мекенжайды көшіру",
  "contact.copied": "Мекенжай көшірілді.",
  "contact.copyFailed": "Көшіру мүмкін болмады. Мекенжайды белгілеп, қолмен көшіріңіз.",
  "contact.linksTitle": "Мені тағы қайдан табуға болады",
  "contact.telegram": "Telegram арнасы",
  "contact.formTitle": "Хабарлама жазу",
  "contact.formIntro": "Форма өзі ештеңе жібермейді: ол толтырылған хатпен пошта қолданбаңызды ашады.",
  "contact.nameLabel": "Атыңыз",
  "contact.nameHint": "1–100 таңба.",
  "contact.emailLabel": "E-mail мекенжайыңыз",
  "contact.emailHint": "Мысалы, name@example.com.",
  "contact.messageLabel": "Хабарлама",
  "contact.messageHint": "10–1500 таңба.",
  "contact.counter": "{n} / {max} таңба",
  "contact.submit": "Пошта қолданбасында ашу",
  "contact.errNameEmpty": "Атыңызды енгізіңіз.",
  "contact.errNameLong": "Аты 100 таңбадан аспауы керек.",
  "contact.errEmail": "E-mail мекенжайын name@example.com түрінде енгізіңіз.",
  "contact.errMsgShort": "Хабарлама кемінде 10 таңбадан тұруы керек.",
  "contact.errMsgLong": "Хабарлама 1500 таңбадан аспауы керек.",
  "contact.subject": "Сайттан хабарлама: {name}",
  "contact.replyTo": "Жауап беру мекенжайы: {email}",
  "contact.opened": "Қазір пошта қолданбасы ашылуы керек. Ештеңе болмаса, төмендегі сілтемені пайдаланыңыз немесе жоғарыдағы мекенжайды көшіріңіз.",
  "contact.openAgain": "Дайын хатты ашу",
  "privacy.metaTitle": "Құпиялылық — David Torossyan",
  "privacy.metaDesc": "Сайт нені жариялайды және сақтайды: тек таңдалған тіл; сайт cookie орнатпайды және трекер қолданбайды.",
  "privacy.title": "Құпиялылық",
  "privacy.updated": "Соңғы жаңарту: 2026 жылғы желтоқсан.",
  "privacy.pubTitle": "Сайт нені жариялайды",
  "privacy.pubText": "Менің атым, суретім, жасым, қалам, білімім, жұмысымның түрі, ашық жобаларым мен ашық байланыс сілтемелерім. Келушілер туралы ештеңе жарияланбайды.",
  "privacy.storeTitle": "Браузеріңізде не сақталады",
  "privacy.storeText": "Тек таңдалған тіл (KK, RU немесе EN) ғана сақталады: басқа беттер де сол тілде ашылуы үшін ол localStorage ішінде «lang» кілтімен жазылады. Бұл мәлімет браузеріңізден шықпайды. Оны өшіру үшін браузер баптауларында осы сайттың деректерін тазалаңыз.",
  "privacy.cookiesTitle": "Cookie және трекерлер",
  "privacy.cookiesText": "Сайттың өзі cookie орнатпайды, сондай-ақ аналитика, трекер, жарнама, сыртқы қаріптер мен CDN қолданбайды. Барлық файл осы сайттан жүктеледі.",
  "privacy.hostTitle": "Хостинг",
  "privacy.hostText": "Сайт InfinityFree хостингінде орналасқан. Хостинг техникалық cookie орнатуы (мысалы, боттардан қорғау үшін) және IP мекенжай, уақыт, сұралған бет сияқты сервер журналдарын сақтауы мүмкін. Оларды сайт емес, хостинг басқарады.",
  "privacy.formTitle": "Байланыс формасы",
  "privacy.formText": "Байланыс формасы сайтқа ештеңе жібермейді және ештеңе сақтамайды. Ол тек өз пошта қолданбаңызды толтырылған хатпен ашады.",
  "privacy.contactTitle": "Сұрақтар",
  "privacy.contactText": "Осы бет туралы сұрақтарыңыз болса, маған жазыңыз:",
  "notfound.metaTitle": "Бет табылмады — David Torossyan",
  "notfound.metaDesc": "Мұндай бет жоқ.",
  "notfound.title": "Бет табылмады",
  "notfound.text": "Сіз іздеген бет жоқ немесе басқа жерге көшірілген.",
  "notfound.home": "Басты бетке оралу"
}
```

### Response

```text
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
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

Decisions for each finding are in report §8.3.

**Accepted:**
- **#3, Privacy in the menu:** I measured the header and moved the menu breakpoint to 1080 px.
- **#1, mailto URL limit of 2000 characters:** T-22.
- **#11, `.htaccess`:** blocked files, HSTS, no `IfModule` around the redirect.
- **#5, 404 at nested paths:** the only real defect was the badge image. T-24.
- **#12, W3C badge link.**
- **#6, divergence:** confirmed by the sync run.

**Rejected:**
- **#7, remove "HSM integrations":** David's decision; the wording is already public in his portfolio. The "CS" vs "Software Engineering" half was accepted by correcting the requirements.
- **#2, leave InfinityFree:** the assignment requires it. The bot challenge is instead checked on the live site.

**Deferred:**
- #4 (`?lang` in history), #8 (absolute `hreflang`, canonical; they need the domain), #9 (mobile focus order), #10 (language link names). They are listed as known limitations.

**Quality of the review:**
- It said which files it had not seen and marked findings that need verification. That was accurate: #5 was "probably", and most of it was already handled.
- It found no false security issue.

**Verified:** 23/23 e2e tests, html-validate 0, W3C CSS 0 errors, `check-i18n` OK, after commit `59e6973`.

---
