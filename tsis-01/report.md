# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** David Torossyan
**Group:**
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Claude Code (Anthropic's CLI agent; no Bolt.new) on the plan David already has; no tokens or subscription bought for this TSIS. This is not a free tier, which departs from the brief's 'free tokens' rule; disclosed in `AI_USAGE.md` |
| Assistant (tool) | Claude Code v2.1.332: headless `claude -p` (tools disabled) for the recorded exchanges, an agentic Claude Code session (VS Code) for the rest — see `AI_USAGE.md` |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | static HTML + CSS + vanilla JavaScript, no framework, no build step; texts in `site/i18n/{kk,ru,en}.json` |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | InfinityFree, free subdomain (recorded in §9.1 once created) |

---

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

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| InfinityFree account, subdomain and SSL requested first (hours of delay possible) | §9, NFR-06 | must | 1 | David |
| Requirements, content inventory, privacy decisions | §2, §3 | must | 1 | done |
| Design: sitemap, wireframes, UML, architecture | §4 | must | 1 | planned |
| Page shell, navigation, dark theme, i18n engine with kk/ru/en JSON | FR-01–FR-03, NFR-01, NFR-07 | must | 1 | planned |
| Home, About, Projects content in three languages | FR-04–FR-06, US-01, US-02, US-07 | must | 1 | planned |
| Contact page with validated mailto form | FR-08, US-05, NFR-06 | must | 2 | planned |
| Privacy page | FR-09, US-06, NFR-05 | must | 2 | planned |
| Watches page | FR-07 | should | 2 | planned |
| 404 page, no-JS default text, hreflang | FR-10, FR-11 | could | 2 | planned |
| Tests, axe, HTML validation, 500 KB budget check, agentic review | §7, §8, NFR-02, NFR-03 | must | 2 | planned |
| Deploy on InfinityFree with HTTPS, release tag | §9 | must | 2 | planned |
| Watch photo gallery | FR-07 | could | 3 | not planned for launch |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | | | | |
| CP2 Design | | | | |
| CP3 Prototype | | | | |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Page texts (all six pages, navigation, buttons, messages, metadata) | yes | yes | yes | written for this site from David's answers and his own published portfolio; owner David Torossyan | own content |
| Portrait photo `me.webp`, resized to 400 px | n/a | n/a | n/a | David's own photo, already published on his portfolio site; owner David Torossyan | own; David confirmed he holds the rights (2026-12-06) |
| Project names and descriptions (Cashually, Mochiron, JaiSite, Alma Cup, Nairi) | yes | yes | yes | David's own projects, as described on his public portfolio | own work; only public facts, no client data |
| Work at Gamma Technologies | yes | yes | yes | David's employment, already public on his LinkedIn and portfolio | own; NDA respected: no product or client details |
| Black Ice hackerspace (Almaty), name and link | yes | yes | yes | blackice.kz, public association; David is a resident (member) | a factual mention and a link; no logo or photos used |
| Social links: Telegram, GitHub, LinkedIn, Instagram, Threads | yes | yes | yes | David's own public accounts | own |
| Icons (menu, external link, social) | n/a | n/a | n/a | hand-written inline SVG for this site | own; no icon set reused |
| Fonts | n/a | n/a | n/a | system font stack only (no web font downloaded) | nothing reused |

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
| Phone number and home address | omitted | unnecessary personal data; contact goes through e-mail and Telegram (Telegram set to hide the phone number) |
| Photo metadata (EXIF: device, location) | omitted | stripped when the photo is resized |
| Grades and completed subjects | omitted | grades are forbidden; David decided completed subjects are not needed |
| Future plans | omitted | David decided not to publish plans |
| Details of NDA projects at Gamma (clients, products, code) | omitted | covered by NDA; only the kind of work is named |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | age, photo, employer and social accounts together make David easy to find and profile | published only what David chose in §3.2; no phone, address, student ID, grades or plans; NDA work named only by kind. The planning review (Exchange 1) warned that name + photo + age + a named Almaty hackerspace show where David is in person; David kept the Black Ice name and link deliberately |
| Copyright | a photo or icon taken from the web without a licence | only David's own photo and hand-written SVG icons; system fonts; no template; Black Ice mentioned by name and link only |
| False claims | the AI inventing an award, a project or a skill to make the page look better | every claim checked against David's published portfolio and his answers; the clean-up (§5.2) searches for anything not in that list |
| Bias in generated text | AI-written self-praise ("world-class", "expert"), or Kazakh text that is a stiff literal translation | plain factual wording; superlatives removed; Kazakh reviewed by David (§6.2) |
| Account security | someone takes over the InfinityFree, GitHub or e-mail account and defaces the site | unique passwords and 2FA where offered (GitHub, Proton); no credentials in the repository; the source is in git, so the site can be re-uploaded |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

Telegram, GitHub, LinkedIn and the e-mail `david.torossyan@pm.me`. The contact form does not send
anything to a server: it validates the input and opens the visitor's own mail client with a
pre-filled message, so no data is stored on InfinityFree and no form back end can be abused. No
phone number or address is needed: e-mail and Telegram reach David, and he decides what to share
next.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/ (index.html)            Home: name, role, photo, three cards, buttons to Projects and Contact
├── about.html            About: KBTU (CS), РФМШ, Gamma Technologies, JaiSite, Black Ice, age 20
├── projects.html         Projects: 7 public projects + Gamma work by kind (NDA)
├── watches.html          Watches: the watch-collecting hobby
├── contact.html          Contact: links, e-mail with Copy, validated form -> mailto:
├── privacy.html          Privacy statement (linked from every footer)
└── 404.html              Not found (via .htaccess), link back home
every page: header (logo, navigation, KK | RU | EN), footer (social links, Privacy)
any page + ?lang=kk|ru|en -> the same page in that language
```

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

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | no template, framework, icon set, web font or library: HTML, CSS, JS and SVG icons are written for this site | — |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
