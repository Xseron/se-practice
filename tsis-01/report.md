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
| Vibe-coding platform and plan (`free` and its name) | Claude Code (Anthropic's CLI agent; no Bolt.new) on David's existing **Claude Max** subscription (paid); no tokens or subscription bought for this TSIS. This is not a free tier, which departs from the brief's 'free tokens' rule; disclosed in `AI_USAGE.md` |
| Assistant (tool) | Claude Code v2.1.332: headless `claude -p` (tools disabled) for the recorded exchanges, an agentic Claude Code session (VS Code) for the rest — see `AI_USAGE.md` |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | static HTML + CSS + vanilla JavaScript, no framework, no build step; texts in `site/i18n/{kk,ru,en}.json` |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | **Not InfinityFree:** David's own VPS (Ubuntu 24.04, nginx 1.24) at `https://se.dtorossyan.dev`, a subdomain of his own domain `dtorossyan.dev`, with a Let's Encrypt certificate (certbot). David's decision on 2026-12-06; the server and the domain existed before and host his other sites, so nothing was bought for this TSIS. This departs from the brief's InfinityFree requirement (§9.1, §9.3). The nginx config is `deploy/nginx-se.dtorossyan.dev.conf`; `site/.htaccess` is kept for an Apache host |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | employers and clients (hiring, freelance orders through JaiSite) and KBTU teachers (a study portfolio) |
| User goals | in under a minute learn who David is (KBTU Software Engineering student, Go developer), see real projects, and find a working contact; a teacher checks the course requirements in any of the three languages |
| Scope | a multi-page static site: Home, About, Projects, Watches (hobby), Contact, Privacy; three full language versions; a contact form that opens the visitor's mail client |
| Constraints | free InfinityFree hosting (static files and PHP, no outgoing mail on the free plan); every page under 500 KB in total (the 512KB Club idea); no money spent; no student ID, phone, address, grades or documents |
| Risks | machine-translated Kazakh reading unnaturally; a heavy photo breaking the 500 KB budget; InfinityFree SSL delayed; NDA work at Gamma Technologies described in too much detail |
| Exclusions | no login, no blog/CMS, no database, no analytics or trackers, no grades or completed subjects, no future plans section, no phone or address |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The site has six pages: Home, About, Projects, Watches, Contact, Privacy, reachable from the navigation bar on every page (all six links in the menu; Privacy is also linked in the footer). |
| FR-02 | Every page offers a language switch KK / RU / EN; switching keeps the visitor on the same page. |
| FR-03 | The chosen language is remembered between pages and visits (localStorage) and can be forced with `?lang=kk|ru|en` in the URL. Order: `?lang` (then saved), localStorage, the browser language (kk/ru), English; an unknown value is ignored. |
| FR-04 | Home shows the name, a one-line role (Go developer, KBTU Software Engineering student), the photo and links to Projects and Contact. |
| FR-05 | About shows education (KBTU, Computer Software Engineering; previous school РФМШ), work at Gamma Technologies (without NDA details), JaiSite, age 20 and residency at the Black Ice hackerspace (Almaty). |
| FR-06 | Projects lists exactly these public projects: Cashually, Mochiron Auction, Mochiron Cars, JaiSite, Analizy Prosto, Alma Cup, Nairi; each with a description of at most 40 words, a stack, and a link or "no public link". Gamma work is named only by its kind (cryptographic libraries, VPN infrastructure, HSM integrations — the same wording as David's public portfolio), with no client, product or code. |
| FR-07 | Watches presents the watch-collecting hobby: an intro paragraph and what David looks for in a watch, in all three languages; no invented models or prices. |
| FR-08 | Contact lists Telegram, GitHub, LinkedIn and the e-mail david.torossyan@pm.me, and has a form: name 1–100 characters, e-mail `x@y.z`, message 10–1500 characters, and the finished `mailto:` URL at most 2000 characters (some mail handlers cut longer links; a Cyrillic letter takes 6 characters once encoded). Errors appear next to each field in the current language; valid input opens a pre-filled e-mail. The address is also shown with a Copy button for visitors without a mail client. |
| FR-09 | Privacy states in all three languages what the site publishes, that it stores only the language choice in the browser, and that it has no trackers. |
| FR-10 | A missing page shows a 404 page (nginx `error_page 404` on the live server; `ErrorDocument 404` in `.htaccess` for Apache) in the current language with a way back home.
| FR-11 | Every page ships complete English text in its HTML, so it reads without JavaScript and in link previews; `<title>` and the meta description change with the language; `hreflang` links name the three versions. | |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | responsiveness | At widths 360, 375, 720, 1280 and 1920 px every page has `scrollWidth <= innerWidth` and no clipped text; the navigation collapses into a menu button under 1080 px (six links in KK/RU need about 1060 px on one row). |
| NFR-02 | performance | The transferred size of any page in any language (HTML, CSS, JS, JSON, images; cache disabled; on the deployed site) stays under 500 KB; the photo under 40 KB, EXIF stripped. |
| NFR-03 | accessibility | Every image has a meaningful `alt`; text contrast at least 4.5:1 (3:1 for large text, controls and the focus ring); decorative images `alt=""`; the whole site is usable by keyboard with a visible focus ring; axe reports no serious or critical violation. |
| NFR-04 | usability | Desktop: any page is one click from any other; under 1080 px at most two taps (menu, link). The current page is marked in the navigation. |
| NFR-05 | privacy | No student ID, phone number, home address, grades or documents anywhere in the source or on the site; the site itself sets no cookies and makes no third-party requests (no analytics, fonts or CDNs); it stores only the language choice, in localStorage. The Privacy page says that the host may set a technical cookie and keep server logs. |
| NFR-06 | security | `http://` answers with a 301 redirect to `https://` (nginx on the live server, `.htaccess` for Apache); no secrets in the repository or its history; form input is never inserted as HTML (no `innerHTML` with user data) and is passed to the `mailto:` URL only through `encodeURIComponent`. |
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
| InfinityFree account, subdomain and SSL requested first (hours of delay possible) | §9, NFR-06 | must | 1 | replaced: David's own VPS, A record `se` and Let's Encrypt certificate (2026-12-06) |
| Requirements, content inventory, privacy decisions | §2, §3 | must | 1 | done |
| Design: sitemap, wireframes, UML, architecture | §4 | must | 1 | done |
| Page shell, navigation, dark theme, i18n engine with kk/ru/en JSON | FR-01–FR-03, NFR-01, NFR-07 | must | 1 | done |
| Home, About, Projects content in three languages | FR-04–FR-06, US-01, US-02, US-07 | must | 1 | done |
| Contact page with validated mailto form | FR-08, US-05, NFR-06 | must | 2 | done |
| Privacy page | FR-09, US-06, NFR-05 | must | 2 | done |
| Watches page | FR-07 | should | 2 | done |
| 404 page, no-JS default text, hreflang | FR-10, FR-11 | could | 2 | done |
| Tests, axe, HTML validation, 500 KB budget check, agentic review | §7, §8, NFR-02, NFR-03 | must | 2 | done |
| Deploy on InfinityFree with HTTPS, release tag | §9 | must | 2 | done on David's VPS (`se.dtorossyan.dev`), not InfinityFree |
| Watch photo gallery | FR-07 | could | 3 | not planned for launch |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-06 | `712599a` | — | §1–§3: baseline, FR-01–FR-11, NFR-01–NFR-07, US/AC, backlog, content inventory, personal-data decisions and privacy risks; planning review by AI (`chat/turn_planning.txt`) led to FR-11 and the testable AC wording |
| CP2 Design | 2026-12-06 | `cb8502c` | — | §4: sitemap, desktop and mobile wireframes, use-case / sequence / component diagrams (`design/`), architecture and design decisions |
| CP3 Prototype | 2026-12-06 | `b55dc98`, `169c3d4` | — | `b55dc98`: first AI output, committed unchanged; `169c3d4`: clean-up of invented content (watch criteria, false "hand-written" footer, stacks), real photo, Instagram/Threads (§5.2) |
| CP4 Quality | 2026-12-06 | `79cd8ce`, `59e6973` | — | `79cd8ce`: e2e suite, html-validate and W3C CSS clean, licence and badges; `59e6973`: agentic review fixes (§8.3), `partials/` + `tools/sync.mjs`, tests T-22–T-24 |
| CP5 Launch | 2026-12-06 | `c388a2b` | — | deployed to https://se.dtorossyan.dev (David's VPS instead of InfinityFree, Let's Encrypt), Privacy hosting text updated, screenshots, 23/23 tests on the public URL, tag `tsis-01-release` |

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
| University and major (KBTU, Computer Software Engineering) and previous school (РФМШ) | public | the brief asks for education; both already public |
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
| Navigation | the same header on every page: logo to Home, six links with the current one marked (`aria-current="page"`), a menu button under 1080 px; Privacy also in the footer. Header and footer live once in `partials/` and are copied into the pages by `tools/sync.mjs` |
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
| W3C "Valid CSS" badge (`img/vcss-blue.png`) | footer badges, linked to the W3C CSS validator | W3C badge, used as W3C allows for pages whose CSS validates (verified in §7.3) |
| Brand icons drawn after the GitHub, LinkedIn, Telegram, Instagram and Threads logos (inline SVG paths) | footer and Contact links | trademarks of their owners, used only to link to David's own profiles |
| Playwright 1.57.0, axe-core 4.11.0 (dev dependencies, not deployed) | `tools/e2e.mjs` tests | Apache-2.0 (Playwright), MPL-2.0 (axe-core) |

No template, CSS framework, icon library or web font. The site's own content is published under CC BY-NC-SA 4.0 (`site/LICENSE.md`).

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `b55dc98` (`tsis-01: first AI output, unchanged`)

The exact initial prompt (headless `claude -p`, claude-opus-5-5, 2026-12-06). Its first part, verbatim:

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

[then, in the same message and verbatim: §2.2 and §2.3 of this report (FR-01–FR-11, NFR-01–NFR-07,
US-01–US-08, AC-01–AC-09), §4.1–§4.4 (sitemap, wireframe and diagram files, architecture, design
decisions), and a FACTS block with David's published background, projects and contact links.
The whole prompt is chat/turn_impl.txt and Exchange 2 of ai-evidence.md]
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | searched for keys and CSS never referenced (`node tools/check-i18n.js` lists unused keys) and read every script: removed the now-unused keys `projects.stackUnknown` and `watches.look4`; no dead functions found |
| Placeholder text | grep for Lorem, John Doe, TODO, example.com, "not listed yet": two project cards said "not listed yet" for the stack; replaced with Nuxt.js after David gave the stacks. `name@example.com` remains on purpose, as the e-mail format hint |
| Fabricated claims | compared every sentence with David's answers and his public portfolio: the Watches page had four invented "what I look for" points and an invented sentence about engineering; replaced with David's real interests (mechanical/automatic, Japanese such as Seiko and Orient, Swiss). The footer claimed "Hand-written HTML, CSS and JavaScript": false for AI-generated code, removed |
| Exposed secrets | grep for key/token/password patterns and the checker's W2/W3 scans: none found; the site has no keys at all |
| Unnecessary packages | none on the site (no dependencies); `package.json` holds only the dev tools Playwright and axe-core for the tests, never uploaded |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Navigation: Home | navigation | Басты бет | Главная | Home |
| Navigation: Contact | navigation | Байланыс | Контакты | Contact |
| Navigation: Privacy (footer) | navigation | Құпиялылық | Конфиденциальность | Privacy |
| Button: send the form | button | Пошта қолданбасында ашу | Открыть в почтовом клиенте | Open in e-mail app |
| Button: copy the e-mail | button | Мекенжайды көшіру | Скопировать адрес | Copy address |
| Validation: empty name | validation | Атыңызды енгізіңіз. | Введите имя. | Enter your name. |
| Validation: bad e-mail | validation | E-mail мекенжайын name@example.com түрінде енгізіңіз. | Введите e-mail в формате name@example.com. | Enter an e-mail address like name@example.com. |
| Validation: message too short | validation | Хабарлама кемінде 10 таңбадан тұруы керек. | Сообщение должно содержать не менее 10 символов. | The message must be at least 10 characters. |
| Metadata: Home title | metadata | David Torossyan — Go әзірлеушісі | David Torossyan — Go-разработчик | David Torossyan — Go developer |
| Metadata: About description | metadata | ҚБТУ мен Республикалық физика-математика мектебіндегі оқу, Gamma Technologies компаниясындағы Go бойынша жұмыс, JaiSite студиясы және Black Ice хакерспейсі. | Учёба в КБТУ и РФМШ, работа на Go в Gamma Technologies, студия JaiSite и хакерспейс Black Ice. | Education at KBTU and the Republican Physics and Mathematics School, Go work at Gamma Technologies, the JaiSite studio and the Black Ice hackerspace. |
| Content: role line | content | Go әзірлеушісі · ҚБТУ студенті, бағдарламалық инженерия | Go-разработчик · студент КБТУ, программная инженерия | Go developer · Software Engineering student at KBTU |
| Content: Black Ice | content | Мен Black Ice хакерспейсінің резидентімін. Бұл — Алматы шаһарындағы IT әуесқойларының тәуелсіз зертханасы мен қауымдастығы. | Я резидент Black Ice — хакерспейса в Алматы, независимой лаборатории и сообщества IT-энтузиастов. | I'm a resident of Black Ice, a hackerspace in Almaty: an independent lab and community of IT enthusiasts. |
| Content: 404 heading | content | Бет табылмады | Страница не найдена | Page not found |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | the AI (claude-opus-5-5) wrote all three versions from the English facts; `node tools/check-i18n.js` (133 keys, none missing or empty) and test T-04 (no Russian or Kazakh string left identical to English); David's own reading of the Russian and Kazakh pages: see the note under this table |
| How the switch keeps the visitor on the same page | the KK / RU / EN links are `?lang=` links to the current page; `i18n.js` swaps the texts in place, saves the choice in localStorage and keeps `?lang=` in the address (tests T-02, T-03) |
| `lang` attribute per language | `<html lang="en">` in the HTML, switched by `i18n.js` to `kk` / `ru` / `en`; the language links carry `hreflang` and `lang` (T-02: `lang=kk` after the switch) |
| UTF-8 and Kazakh letters checked on the deployed site | `<meta charset="utf-8">`, and `charset utf-8` in the nginx config (`AddDefaultCharset UTF-8` in `.htaccess` for Apache); locally all nine letters ә ғ қ ң ө ұ ү һ і found on About in Kazakh (T-02); on the deployed site: §9.2 |

David's review of the Russian and Kazakh texts: **done** on 2026-12-06. He read the texts and
approved all of them without changes.

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-04, NFR-01 | T-05 (layout) and the Home screenshot `evidence/launch-desktop.png` | PASS |
| AC-02 | FR-06 | T-07 | PASS |
| AC-03 | FR-02, FR-03 | T-02 | PASS |
| AC-04 | NFR-01, NFR-04 | T-05, T-06, T-23 | PASS |
| AC-05 | FR-08, NFR-06 | T-08, T-09, T-22 | PASS |
| AC-06 | FR-09, NFR-05 | manual: Privacy read in all three languages (§7.4), T-04 | PASS |
| AC-07 | FR-02, NFR-07 | T-04, `node tools/check-i18n.js` | PASS |
| AC-08 | FR-03 | T-03 | PASS |
| AC-09 | FR-11 | T-14 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | open each of the six pages; follow the header links | every link resolves to an existing page; exactly the current page has `aria-current="page"` in the menu | six pages, header links resolve, current page has aria-current | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-02 | language switching | About in English, press KK | same page, `?lang=kk`, `<html lang="kk">`, Kazakh title, all nine Kazakh letters | after KK on About: /about.html?lang=kk, lang=kk, title="Мен туралы — David Torossyan", Kazakh letters found 9/9 (әғқңөұүһі) | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-03 | language switching | choose RU on Home, then open projects.html without `?lang` | Projects opens in Russian | projects.html opened without ?lang after RU on Home: lang=ru | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-04 | language switching | compare every ru/kk string with English; run `check-i18n.js` | no string left identical to English; checker exits 0 | strings identical to English in ru/kk: 0; check-i18n.js ok | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-05 | responsive layout | 6 pages in Kazakh at 360, 375, 720, 1280, 1920 px | `scrollWidth <= width` everywhere | scrollWidth <= width for 6 pages x 5 widths (360-1920), Kazakh texts | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-06 | responsive layout | Home at 375 px, tap the menu button | six links visible, `aria-expanded=true` | after tap: 6 visible links, aria-expanded=true | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-07 | links | collect every `a[href]` on six pages | internal files exist; external links `target=_blank` with `noopener` | 145 links on 6 pages: internal files exist, external ones target=_blank rel=noopener | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-08 | forms | Contact in RU: empty name, e-mail `abc`, empty message, submit | not sent; a Russian error next to each field | empty name + "abc": 3 Russian messages: Введите имя. / Введите e-mail в формате name@example.com. / Сообщение должно содержать не менее 10 символов. | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-09 | forms | valid input; the name carries `<img src=x onerror=…>`, the message `<b>`, `&` and `%`; submit | a `mailto:david.torossyan@pm.me` link with encoded values (`%26`, `%25`); the payload is not executed and no element is injected | valid input (name with an <img onerror> payload) -> mailto:david.torossyan@pm.me?subject=%D0%A1%D0%BE%D0%BE%D0%B1%D1%89%D0...; & and % encoded: true; payload executed: false; injected elements: 0 | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-10 | accessibility | axe-core 4.11 on seven pages in Kazakh | no serious or critical violation | axe-core 4.11 on 7 pages (kk): 0 serious/critical, 0 minor/moderate | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-11 | accessibility | Tab 40 times through Contact | language links and the submit button reached, visible focus on every element | 40 Tabs reached 31 elements; language buttons yes; focus visible on all: true | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-12 | error handling | save RU, open `/no-such-page.html` | status 404, the 404 page in Russian, a link home | /no-such-page.html: status 404, lang=ru, link home true | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-13 | error handling | block `i18n/kk.json`, open About with `?lang=kk` | page stays visible in English (`lang=en`), no blank page | kk.json blocked: page visible=visible, h1="About me", lang=en | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-14 | error handling | JavaScript disabled, open About | full English text, title and navigation | JavaScript off: h1="About me", 1578 chars of text, title "About — David Torossyan" | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-15 | browser compatibility | About in Firefox (Gecko), switch to KK | lang=kk, no JavaScript error | Firefox (Playwright Gecko build) 144.0.2: About, switch to KK -> lang=kk, JS errors 0 | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-16 | browser compatibility | About in WebKit (Safari engine), switch to KK | lang=kk, no JavaScript error | WebKit (Safari engine, Playwright build) 26.0: About, switch to KK -> lang=kk, JS errors 0 | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-17 | performance | load every page in every language, sum all response bodies | heaviest page under 500 KB | heaviest page contact/kk: 37.6 KB (budget 500 KB) | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-18 | deployed-site | run `node tools/e2e.mjs https://se.dtorossyan.dev` (all other tests against the public URL) and the `curl` checks in §9.2 | the same 23 checks pass on the public URL; `http://` → 301; missing page → 404 | 23 tests, 23 PASS, 0 FAIL on https://se.dtorossyan.dev; 301 to https; `/a/b/c` 404; heaviest page index/kk 64.8 KB | PASS | David's VPS (nginx 1.24, Let's Encrypt), from Chromium/Firefox/WebKit in Playwright 1.57, 2026-12-06 |
| T-19 | privacy | fresh browser: 6 pages × 3 languages | no cookies, no request to another host, only the `lang` key in localStorage | 18 page loads: cookies 0, other hosts 0, localStorage keys [lang] | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-20 | error handling | make `localStorage` throw (private mode), open About, switch to KK | page works, lang=kk, no uncaught error | localStorage throws: switch to KK -> lang=kk, uncaught errors 0 | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-21 | error handling | collect `pageerror` events during T-01–T-14 and T-22–T-24 | no JavaScript error on any page | JavaScript errors on all pages during T-01 to T-14 and T-22 to T-24: 0 | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-22 | forms | Contact in RU: a valid 1399-character Russian message, submit; then a short message | long: localized error on the message field, no `mailto:` link (URL would exceed 2000 characters); short: link of at most 2000 characters | 1399-char Russian message: error "Слишком длинно для почтовой ссылки. Сокр...", aria-invalid=true, mailto shown false; short message: mailto shown true, 450 chars | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-23 | maintainability | `node tools/sync.mjs --check`; open the six pages | exit 0 (every page matches `partials/`); 6 menu links, 1 `aria-current`, 6 social links on each page | sync.mjs --check exit 0 (all 7 pages up to date); 6 pages: 6 nav links, 1 aria-current, 6 social links each | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |
| T-24 | error handling | open the nested missing URL `/a/b/c` | 404 page styled, home link `/`, all images load (absolute paths) | /a/b/c: stylesheet applied true, h1="Page not found", home link "/", images loaded true | PASS | local build in Playwright 1.57 (`node tools/e2e.mjs`) |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| axe-core 4.11 (in T-10) | WCAG rules on seven pages in Kazakh | 0 violations of any impact |
| `node tools/sync.mjs --check` (in T-23) | header and footer of all seven pages equal `partials/` | exit 0, all 7 pages up to date |
| html-validate 9.7.2 (`npx html-validate *.html`) | HTML of the seven pages | first run 21 errors (lower-case doctype; `aria-label` on `<ul>`), fixed; second run 0 problems; rerun after the review fixes 0 problems |
| W3C CSS Validator (jigsaw.w3.org, CSS level 3 + SVG) | `css/style.css` | no error, 11 warnings (vendor prefix, CSS variables not checked, deprecated `clip` and `break-word`); same result after the breakpoint change |
| `node tools/check-i18n.js` | the same keys, none empty, in kk/ru/en | OK, 134 keys (133 + `contact.errMsgEncoded` from the review) |
| Playwright page-weight measure (T-17) | bytes of every page per language | heaviest 37.6 KB (contact/kk) |

```text
$ node tools/e2e.mjs      (run after the review fixes, commit 59e6973)
PASS  T-01  navigation             six pages, header links resolve, current page has aria-current
PASS  T-02  language switching     after KK on About: /about.html?lang=kk, lang=kk, title="Мен туралы — David Torossyan", Kazakh letters found 9/9 (әғқңөұүһі)
PASS  T-03  language switching     projects.html opened without ?lang after RU on Home: lang=ru
PASS  T-04  language switching     strings identical to English in ru/kk: 0; check-i18n.js ok
PASS  T-05  responsive layout      scrollWidth <= width for 6 pages x 5 widths (360-1920), Kazakh texts
PASS  T-06  responsive layout      after tap: 6 visible links, aria-expanded=true
PASS  T-07  links                  145 links on 6 pages: internal files exist, external ones target=_blank rel=noopener
PASS  T-08  forms                  empty name + "abc": 3 Russian messages: Введите имя. | Введите e-mail в формате name@example.com. | Сообщение должно содержать не менее 10 символов.
PASS  T-09  forms                  valid input (name with an <img onerror> payload) -> mailto:david.torossyan@pm.me?subject=%D0%A1%D0%BE%D0%BE%D0%B1%D1%89%D0...; & and % encoded: true; payload executed: false; injected elements: 0
PASS  T-10  accessibility          axe-core 4.11 on 7 pages (kk): 0 serious/critical, 0 minor/moderate
PASS  T-11  accessibility          40 Tabs reached 31 elements; language buttons yes; focus visible on all: true
PASS  T-12  error handling         /no-such-page.html: status 404, lang=ru, link home true
PASS  T-13  error handling         kk.json blocked: page visible=visible, h1="About me", lang=en
PASS  T-22  forms                  1399-char Russian message: error "Слишком длинно для почтовой ссылки. Сокр...", aria-invalid=true, mailto shown false; short message: mailto shown true, 450 chars
PASS  T-23  maintainability        sync.mjs --check exit 0 (all 7 pages up to date); 6 pages: 6 nav links, 1 aria-current, 6 social links each
PASS  T-24  error handling         /a/b/c: stylesheet applied true, h1="Page not found", home link "/", images loaded true
PASS  T-14  error handling         JavaScript off: h1="About me", 1578 chars of text, title "About — David Torossyan"
PASS  T-15  browser compatibility  Firefox (Playwright Gecko build) 144.0.2: About, switch to KK -> lang=kk, JS errors 0
PASS  T-16  browser compatibility  WebKit (Safari engine, Playwright build) 26.0: About, switch to KK -> lang=kk, JS errors 0
PASS  T-17  performance            heaviest page contact/kk: 37.6 KB (budget 500 KB)
PASS  T-19  privacy                18 page loads: cookies 0, other hosts 0, localStorage keys [lang]
PASS  T-20  error handling         localStorage throws: switch to KK -> lang=kk, uncaught errors 0
PASS  T-21  error handling         JavaScript errors on all pages during T-01 to T-14 and T-22 to T-24: 0

23 tests, 23 PASS, 0 FAIL (local files)

$ npx html-validate@9 *.html      (second run, after the fixes)
(no output: 0 problems)

$ curl -F file=@css/style.css ... https://jigsaw.w3.org/css-validator/validator
W3C CSS Validator results for style.css

Congratulations! No Error Found.

This document validates as CSS level 3 + SVG !
[...]
Warnings (11)

URI : file://localhost/style.css

Line : 40 -  “-webkit-text-size-adjust” is a vendor extension
Line : 59 -  Due to their dynamic nature, CSS variables are currently not statically checked
Line : 138 -  The property “clip” is deprecated
Line : 138 -  Invalid separator in shape definition. It must be a comma.
Line : 237 -  Due to their dynamic nature, CSS variables are currently not statically checked
Line : 289 -  Due to their dynamic nature, CSS variables are currently not statically checked
Line : 387 -  The property “clip” is deprecated
Line : 387 -  Invalid separator in shape definition. It must be a comma.
Line : 473 -  Due to their dynamic nature, CSS variables are currently not statically checked
Line : 631 -  The value “break-word” is deprecated
Line : 850 -  Due to their dynamic nature, CSS variables are currently not statically checked



Valid CSS information
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| David himself (the site's owner) | went through the deployed site on 2026-12-06; in his words: "я протестировал ничего не нашел" ("I tested it, found nothing"). He did not record the individual steps | nothing | nothing |
| a second tester (another person, not David) | tested the deployed site at https://se.dtorossyan.dev on 2026-12-06, at David's request | nothing reported (as David relayed it) | nothing |

The individual steps of either test were not written down, so this record is thinner than the
brief asks for; the tester's name is left out as the template asks.

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | ok | live: nginx answers `http://se.dtorossyan.dev/about.html` with `301 Location: https://se.dtorossyan.dev/about.html`; Let's Encrypt certificate (CN=se.dtorossyan.dev, valid to 2027-03-06, renewed by certbot); HSTS `max-age=31536000`; CSP and the other headers present (§9.2) |
| Input validation | ok | name 1–100, e-mail pattern, message 10–1500, finished `mailto:` URL ≤ 2000 characters in `js/contact.js`; values only through `encodeURIComponent` into `mailto:`; no `innerHTML` anywhere (grep: only a comment saying so); T-08, T-09 |
| Secret handling | ok | no keys, tokens or passwords exist; checker W2/W3 scans clean; `.gitignore` excludes `node_modules/` and `.env` |
| Authentication (`none`, or the threat model) | none | no login: everything on the site is public by David's choice (§3.2); nothing private to protect |
| Graceful failure | ok | missing page → localized 404 (T-12); a translation file that fails to load leaves the English page visible (T-13); no JavaScript → full English text (T-14); the photo has width/height and `alt`, so a broken image keeps the layout |
| Backup of source files | ok | the whole source is in git (branch `tsis-01`, pushed to GitHub); the VPS holds only an uploaded copy (`/var/www/se.dtorossyan.dev`) |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | Every prompt after planning starts with §2.2 (FR-01–FR-11, NFR-01–NFR-07) and §2.3 (US-01–US-08, AC-01–AC-09) pasted verbatim, so the assistant checks against IDs rather than a summary. The test-review and code-review answers cite those IDs (`chat/resp_testing.md`, `chat/resp_review.md`). |
| Repository map | A `===== repository map =====` block with the file list of `site/` (without `node_modules/`), so the assistant knows which files exist even when they are not pasted. The reviewer used it to say which files it had *not* seen and which findings therefore need verification. |
| Constraints | Stated in the first lines of each prompt (static HTML/CSS/vanilla JS, no framework or build step, no CDN or web fonts, InfinityFree, < 500 KB per page, pages readable without JS) and kept as rules in `site/AGENTS.md`: facts only from the site, no personal data beyond §3.2, NDA wording, no third-party requests, no `innerHTML`, CSP `'self'`. |
| Relevant files | Only the files the task touches, each in full under a `===== path =====` header: the failing tests, test output and the privacy page header/footer for debugging (`turn_debug.txt`); `tools/e2e.mjs` plus the last run for the test review; `index.html` and `js/nav.js` for the refactor; index, contact, all JS, CSS, `.htaccess` and `kk.json` for the code review. |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Act as a code reviewer. Review this static three-language personal website against my requirements (below), and for security, accessibility and maintainability. Report findings ordered by severity; for each give the file and line or selector, why it matters, and a concrete fix. Mark which findings you are certain of and which need verification. Do not praise; at most 12 findings.

[§2.2 Requirements and §2.3 User stories and acceptance criteria of this report, pasted verbatim]

===== repository map =====
[file list of site/, 25 files]

===== index.html =====
===== contact.html =====
===== js/i18n.js =====
===== js/nav.js =====
===== js/contact.js =====
===== css/style.css =====
===== .htaccess =====
===== i18n/kk.json =====
[each file pasted in full under its header]
```

The full prompt as sent, with all files, is `chat/turn_review.txt`; the answer is `chat/resp_review.md` (12 findings). Sent to `claude-opus-5-5` in a fresh session with no tools (`claude -p --tools ""`), so the reviewer saw only what is above.

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Review #3: Privacy is missing from the main navigation (FR-01); check that six labels fit in KK/RU | accepted | FR-01 requires all six pages in the navigation bar, and on Privacy no menu item could carry `aria-current`. Measuring the header after the change showed 2–3 rows between 720 and 1040 px in KK/RU, so the menu breakpoint moved to 1080 px (CSS and `nav.js`); NFR-01/NFR-04 updated | `59e6973`; T-01, T-06 (6 links after tap), T-23 (6 nav links, 1 `aria-current` on each page) |
| 2 | Review #1: a 1500-character Russian message makes a `mailto:` URL of ~9000 characters, which mail handlers cut | accepted | The arithmetic is right (a Cyrillic letter is 6 characters encoded). The submit handler now checks the finished URL (≤ 2000 characters) and shows a new localized error `contact.errMsgEncoded` next to the message; FR-08 updated | `site/js/contact.js` (`MAILTO_MAX`), T-22: 1399-character Russian message → error, no link; short message → 450-character link |
| 3 | Review #11: `.htaccess` gaps — `package*.json`, `.gitignore`, `LICENSE.md` not blocked, no HSTS, HTTPS redirect inside `<IfModule>` | accepted | Removed the `<IfModule>` around the redirect so a missing module fails loudly; blocked `partials/`, `node_modules/`, `package*.json`, `.gitignore`, `LICENSE.md`; added HSTS for HTTPS responses | `site/.htaccess`; checked with `curl` on the deployed site in §9.2 |
| 4 | Review #5: the 404 page breaks at nested URLs if it uses relative paths | accepted | `404.html` already used absolute paths for CSS, JS and links, but the footer's W3C badge image was still relative (`img/vcss-blue.png`) and broke at `/a/b/c`. The sync script now writes `{{root}}` = `/` into the 404 page's header and footer | T-24: `/a/b/c` → stylesheet applied, home link `/`, all images loaded |
| 5 | Review #12: the "Valid CSS" badge links to `check/referer` with `rel="noreferrer"`, so the validator gets no page to check | accepted | Correct: `noreferrer` and the `strict-origin-when-cross-origin` policy both remove the page URL. The badge now links to `validator?uri=<site>/css/style.css` (filled from `SITE_ORIGIN` in `tools/sync.mjs` after deploy; until then, the validator's home page). The claim itself was verified: W3C CSS validator 0 errors (§7.3) | `site/partials/footer.html`, `site/tools/sync.mjs` |
| 6 | Refactor (`chat/resp_refactor.md`): keep the header and footer once in `partials/` and copy them into the pages with a sync script, written in Go | corrected | The idea fits FR-11 (pages stay complete HTML, no JS include) and the "upload files" deploy. Corrected: written as `tools/sync.mjs` in Node instead of Go, because the project already uses Node for `check-i18n.js` and the e2e tests and Go would add a second toolchain for one script; the AI's header partial also lacked the Privacy item and the 404 page's absolute paths, so I added `{{root}}` and the sixth link. The first sync run fixed two real divergences the review reported (#6): `contact.html` had no Instagram/Threads links and `about.html` had a corrupted GitHub icon path (`2.330.66`) | `site/partials/`, `site/tools/sync.mjs`, AGENTS.md rule; T-23 (`sync.mjs --check` exit 0, 6 social links on every page) |
| 7 | Review #7: remove "HSM integrations" from the Gamma Technologies texts as an extra NDA detail | rejected | David's decision: the same wording is already public in his own portfolio, so the site discloses nothing new. FR-06 and AGENTS.md now name HSM integrations explicitly. The other half of #7 was accepted: FR-04/FR-05 said "CS", the site says Software Engineering, so the requirements were corrected to match the facts | `report.md` §2.2 FR-04–FR-06 |
| 8 | Review #2: InfinityFree's bot/JS challenge may hide the HTML from no-JS visitors and link-preview bots; move to GitHub Pages / Netlify | corrected | First rejected because the brief requires InfinityFree. Then David decided to host on his own VPS instead (nginx, Let's Encrypt), which removes the challenge without GitHub Pages or Netlify; this departs from the brief (§1, §9.3). The `.htaccess` rules were translated into the nginx config | `deploy/nginx-se.dtorossyan.dev.conf`; §9.2: a bot user agent and a no-JS browser get the real HTML |

Not done before launch: #4 (an old `?lang` in history can override a newer saved choice), #8 (absolute `hreflang`, canonical, `og:image` — they need the final domain), #9 (mobile focus order: Menu before the language links), #10 (language links announced as "K K"). They stay in §9.1 *Known limitations*.

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://se.dtorossyan.dev |
| Final commit | `c388a2b` (the files uploaded to the server; later commits change only the report, tests and docs) |
| Release tag | `tsis-01-release` |
| Launch date | 2026-12-06 |
| Hosting limitations | Not InfinityFree: David's own VPS (Ubuntu 24.04, nginx 1.24), shared with his other sites; subdomain of his own domain; Let's Encrypt certificate renewed by certbot (expires 2027-03-06 if renewal fails). This departs from the brief's InfinityFree requirement (David's decision). nginx ignores `.htaccess`, so its rules are repeated in `deploy/nginx-se.dtorossyan.dev.conf`. The server keeps nginx access logs for 14 days (stated on the Privacy page) |
| Known limitations | Russian and Kazakh are rendered in the browser, so no-JS visitors and link-preview bots see English; `hreflang` links are relative and there is no canonical or `og:image` (review #8); an old `?lang` in the address can override a newer saved choice on Back/reload (review #4); on mobile the Tab order is Menu before the language links (review #9); the language links are announced as "K K", "R U" (review #10); the contact form needs a mail app (the Copy button is the fallback); "20" and "© 2026" are hard-coded; both user tests were done without written steps (§7.4) |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | T-02, T-03, T-04 on the public URL: KK/RU/EN switch on the same page, `lang` and title change, all nine Kazakh letters, nothing left in English; screenshots `evidence/lang-kk.png`, `lang-ru.png`, `lang-en.png` |
| Every navigation path | PASS | T-01 (every menu link on six pages resolves, one `aria-current`), T-06 (6 links after tapping Menu at 375 px), T-07 (145 links), T-12/T-24 (404 at `/no-such-page.html` and `/a/b/c` with a link home); `http://` → 301 to `https://` |
| Every asset (images, fonts, styles) | PASS | `css/style.css`, `i18n/*.json`, `img/me.webp` answer 200 with the right type and `charset=utf-8`; T-24 all images load; T-19 no request to another host; no web fonts by design |
| Every form | PASS | T-08 (Russian errors), T-09 (correct `mailto:`, the `<img onerror>` payload not executed), T-22 (over-long Cyrillic message refused) on the public URL |
| Mobile layout | PASS | T-05 (no horizontal scroll at 360/375/720/1280/1920 px), T-06 (menu); screenshot `evidence/launch-mobile.png` |

```text
$ node tools/e2e.mjs https://se.dtorossyan.dev
PASS  T-01  navigation             six pages, header links resolve, current page has aria-current
PASS  T-02  language switching     after KK on About: /about.html?lang=kk, lang=kk, title="Мен туралы — David Torossyan", Kazakh letters found 9/9 (әғқңөұүһі)
PASS  T-03  language switching     projects.html opened without ?lang after RU on Home: lang=ru
PASS  T-04  language switching     strings identical to English in ru/kk: 0; check-i18n.js ok
PASS  T-05  responsive layout      scrollWidth <= width for 6 pages x 5 widths (360-1920), Kazakh texts
PASS  T-06  responsive layout      after tap: 6 visible links, aria-expanded=true
PASS  T-07  links                  145 links on 6 pages: internal files exist, external ones target=_blank rel=noopener
PASS  T-08  forms                  empty name + "abc": 3 Russian messages: Введите имя. | Введите e-mail в формате name@example.com. | Сообщение должно содержать не менее 10 символов.
PASS  T-09  forms                  valid input (name with an <img onerror> payload) -> mailto:david.torossyan@pm.me?subject=%D0%A1%D0%BE%D0%BE%D0%B1%D1%89%D0...; & and % encoded: true; payload executed: false; injected elements: 0
PASS  T-10  accessibility          axe-core 4.11 on 7 pages (kk): 0 serious/critical, 0 minor/moderate
PASS  T-11  accessibility          40 Tabs reached 31 elements; language buttons yes; focus visible on all: true
PASS  T-12  error handling         /no-such-page.html: status 404, lang=ru, link home true
PASS  T-13  error handling         kk.json blocked: page visible=visible, h1="About me", lang=en
PASS  T-22  forms                  1399-char Russian message: error "Слишком длинно для почтовой ссылки. Сокр...", aria-invalid=true, mailto shown false; short message: mailto shown true, 450 chars
PASS  T-23  maintainability        sync.mjs --check exit 0 (all 7 pages up to date); 6 pages: 6 nav links, 1 aria-current, 6 social links each
PASS  T-24  error handling         /a/b/c: stylesheet applied true, h1="Page not found", home link "/", images loaded true
PASS  T-14  error handling         JavaScript off: h1="About me", 1578 chars of text, title "About — David Torossyan"
PASS  T-15  browser compatibility  Firefox (Playwright Gecko build) 144.0.2: About, switch to KK -> lang=kk, JS errors 0
PASS  T-16  browser compatibility  WebKit (Safari engine, Playwright build) 26.0: About, switch to KK -> lang=kk, JS errors 0
PASS  T-17  performance            heaviest page index/kk: 64.8 KB (budget 500 KB)
PASS  T-19  privacy                18 page loads: cookies 0, other hosts 0, localStorage keys [lang]
PASS  T-20  error handling         localStorage throws: switch to KK -> lang=kk, uncaught errors 0
PASS  T-21  error handling         JavaScript errors on all pages during T-01 to T-14 and T-22 to T-24: 0

23 tests, 23 PASS, 0 FAIL on https://se.dtorossyan.dev

$ curl -sI http://se.dtorossyan.dev/about.html
HTTP/1.1 301 Moved Permanently
Location: https://se.dtorossyan.dev/about.html

$ curl -sI https://se.dtorossyan.dev/
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: DENY
Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; connect-src 'self'; form-action 'self' mailto:; base-uri 'self'; object-src 'none'; frame-ancestors 'none'

/a/b/c                 404 text/html; charset=utf-8 7314B
/no-such-page.html     404 text/html; charset=utf-8 7314B
/package.json          404 text/html; charset=utf-8 7314B
/README.md             404 text/html; charset=utf-8 7314B
/tools/e2e.mjs         404 text/html; charset=utf-8 7314B
/partials/header.html  404 text/html; charset=utf-8 7314B
/.htaccess             404 text/html; charset=utf-8 7314B
/i18n/kk.json          200 application/json; charset=utf-8 14757B
/css/style.css         200 text/css; charset=utf-8 16051B
/img/me.webp           200 image/webp 12884B

$ curl -s -A "TelegramBot (like TwitterBot)" https://se.dtorossyan.dev/ | grep -o "<title>[^<]*</title>\|og:title\" content=\"[^\"]*"
<title>David Torossyan — Go developer</title>
og:title" content="David Torossyan — Go developer

$ certificate
subject=CN=se.dtorossyan.dev
issuer=C=US, O=Let's Encrypt, CN=YE2
notAfter=Mar  6 10:15:42 2027 GMT
```

The first live run stopped at T-10: the site's CSP (`script-src 'self'`) blocked the test's inline
`<script>` for axe-core, which is the CSP doing its job. The test now injects axe with
`page.evaluate`, and the rerun above is clean.

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L15 | The reflection (§10) is David's own words, dictated in Russian; it is shorter than the 400-word minimum. David chose to submit it as it is rather than have the assistant extend it. |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

Я просмотрел код, особенно код сайта. Во-первых, переменные названы плохо, цвета прописаны в коде. Потом JS-код просто ужасный, спагетти-код какой-то нереальный. Потом дизайн очень хреново делает, всё по шаблону как будто бы. Переехал на VPS, потому что у меня есть свой VPS. Оставил HSM, потому что это не по NDA. Дальше подобрал и подключил бы скилы Claude.
