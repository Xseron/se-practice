# SIS #05 — Report

**Name:** David Torossyan
**Group:**
**Date:** 2026-12-05

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

> **Authorship (see `AI_USAGE.md`).** This report, including the weaknesses, labels, scores,
> decisions and the reflection that the README reserves for the student, was written by an agentic
> Claude Code session (claude-opus-5-5) at David's request. It is disclosed here and in
> `AI_USAGE.md`, not presented as David's own writing.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | personalportfolio — David's personal portfolio website (RU/EN): hero, about, projects, experience, latest Ghost blog posts, contacts |
| Language and stack | TypeScript + Vue 3 / Nuxt 3.12 (static SPA, `ssr: false`), `@nuxtjs/i18n`, `@nuxt/icon`, Tailwind CSS; pnpm 9; deployed to GitHub Pages by a GitHub Actions workflow |
| Where it comes from (my own / Smart Campus / other: say what) | my own: the private repository `Xseron/PersonalWebsiteTemplate`, copied at its commit `ee0cad2` with `git archive` (tracked files only, no `.git`, no `node_modules`) |
| Baseline commit — the project brought in unchanged (§3 of the README) | `65533d1` |
| Assistant (tool) | Claude Code v2.1.332, headless `claude -p` with all tools disabled (`--safe-mode --tools ""`) for the three exchanges in §11; an agentic Claude Code session (VS Code extension) for everything else, see `AI_USAGE.md` |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5) |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | my computer: Windows 10, Git Bash, Node 22.16.0, pnpm 9.12.3, Python 3.12.6 |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `nuxt.config.ts` (modules, head/SEO, runtime config with the Ghost URL and Content key, i18n locales); `app.vue` (root layout: `AppHeader`, `NuxtPage`, `AppFooter`, cursor glow); `pages/index.vue` (the only page); `plugins/redirect-root.ts` (redirects `/` to `/ru`); `error.vue` |
| Modules | `components/` one component per section: `HeroSection.vue`, `AboutSection.vue`, `ProjectsSection.vue`, `ExperienceSection.vue`, `BlogSection.vue`, `CtaSection.vue`, plus `AppHeader.vue`, `AppFooter.vue`; `composables/useGhostPosts.ts` (fetches the 3 latest posts from the Ghost Content API), `useScrollReveal.ts`, `useCountUp.ts`, `useDecryptEffect.ts` (visual effects); `data/projects.ts`, `data/experience.ts`, `data/socials.ts` (static content); `i18n/locales/ru.json`, `en.json` (all visible text); `assets/css/main.css`, `tailwind.config.js` |
| Dependencies (and where they are declared) | `package.json`: `@nuxtjs/i18n ^9.0.0`, `vue ^3.4.21`, `vue-router ^4.3.0`; dev: `nuxt ^3.12.2`, `@nuxt/icon ^2.2.1`, `@iconify/utils`, `tailwindcss`, `postcss`, `autoprefixer`, `sass`. Pinned by `pnpm-lock.yaml` (`lockfileVersion: '9.0'`) |
| Tests | none at the baseline: no test file, no `test` script (`pnpm test` → `Missing script: test`) |
| Build / run scripts | `package.json` scripts: `dev`, `build`, `generate` (static build), `preview`, `github` (build with the GitHub Pages preset), `pull` (`npx gh-pages` publish), `postinstall` (`nuxt prepare`); `.github/workflows/build.yml` runs `pnpm install` + `pnpm generate` and deploys `dist` to GitHub Pages on every push to `main` |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `pnpm install --frozen-lockfile` | build | yes | pass | `Done in 20s`, but it printed `Module @nuxt/icon is disabled due to incompatibility issues` |
| `pnpm test` | test | no | missing | `ERR_PNPM_NO_SCRIPT Missing script: test` |
| `pnpm lint` | lint | no | missing | `Command "lint" not found`; no ESLint or other linter configured |
| `npx nuxi typecheck` | type | yes | pass | exit 0, no errors printed; `vue-tsc` is not a dependency, `npx` downloaded `vue-tsc@3.4.0` on the fly |
| `pnpm generate` | build | yes | pass | exit 0, prerendered `/ru`, `/en`, `200.html`, `404.html`; same `@nuxt/icon is disabled` warning |
| `pnpm dev` | run | yes | not run | a long-running dev server; `pnpm generate` already builds and prerenders both locales |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

The project had no tests, so this is `pnpm test` (missing) and then the program built with
`pnpm generate`, at the baseline commit `65533d1` (colour codes removed, nothing else):

```text
$ pnpm test
 ERR_PNPM_NO_SCRIPT  Missing script: test

Command "test" not found.
exit=1
$ pnpm generate

> nuxt-app@ generate C:\David\uni\se\se-practice\sis-05\project
> nuxt generate

[log] Nuxt 3.12.2 with Nitro 2.9.6
[info] Using Nitro server preset: `static`
[warn] [@nuxtjs/i18n] `bundle.optimizeTranslationDirective` is enabled by default, we recommend disabling this feature as it causes issues and will be deprecated in v10.
Explicitly setting this option to `true` or `false` disables this warning, for more details see: https://github.com/nuxt-modules/i18n/issues/3238#issuecomment-2672492536
[warn] Module `@nuxt/icon` is disabled due to incompatibility issues:
 - [nuxt] Nuxt version `>=4.0.0` is required but currently using `3.12.2`
[warn] Browserslist: caniuse-lite is outdated. Please run:
  npx update-browserslist-db@latest
  Why you should do it regularly: https://github.com/browserslist/update-db#readme
[info] Building client...
[info] vite v5.3.1 building for production...
[info] transforming...
[info] ✓ 197 modules transformed.
[info] rendering chunks...
[info] computing gzip size...
[info] .nuxt/dist/client/manifest.json               0.99 kB │ gzip:  0.34 kB
[info] .nuxt/dist/client/_nuxt/index.WYmM6kNc.css    0.21 kB │ gzip:  0.14 kB
[info] .nuxt/dist/client/_nuxt/entry.DulmhFrY.css   15.81 kB │ gzip:  4.08 kB
[info] .nuxt/dist/client/_nuxt/Cc8DBgEe.js          22.95 kB │ gzip:  7.62 kB
[info] .nuxt/dist/client/_nuxt/BQkDh-pV.js         251.73 kB │ gzip: 93.05 kB
[info] ✓ built in 3.16s
[success] Client built in 3176ms
[info] Building server...
[info] vite v5.3.1 building SSR bundle for production...
[info] transforming...
[info] ✓ 1 modules transformed.
[info] rendering chunks...
[info] .nuxt/dist/server/styles.mjs  0.07 kB
[info] .nuxt/dist/server/server.mjs  0.10 kB │ map: 0.36 kB
[info] ✓ built in 18ms
[success] Server built in 32ms
[info] [nitro] Initializing prerenderer
[warn] "file:///C:/David/uni/se/se-practice/sis-05/project/node_modules/.pnpm/nuxt@3.12.2_@opentelemetry+api@1.9.0_@parcel+watcher@2.4.1_@types+node@20.14.9_encoding@0.1.1_incede7amylszaw7e5qj3k67gy/node_modules/nuxt/dist/core/runtime/nitro/cache-driver.js" is imported by "virtual:#internal/nitro/virtual/storage", but could not be resolved – treating it as an external dependency.
[info] [nitro] Prerendering 5 initial routes with crawler
[log] [nitro]   ├─ /ru (65ms)
[log] [nitro]   ├─ /en (63ms)
[log] [nitro]   ├─ /200.html (63ms)
[log] [nitro]   ├─ /index.html (64ms)
[log] [nitro]   ├─ /404.html (63ms)
[info] [nitro] Prerendered 5 routes in 1.348 seconds
[success] [nitro] Generated public .output/public
[success] [nitro] You can preview this build using `npx serve .output/public`
[warn] HTML content not prerendered because `ssr: false` was set. You can read more in `https://nuxt.com/docs/getting-started/deployment#static-hosting`.
[success] You can now deploy `.output/public` to any static hosting!
exit=0
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | No automated tests and no `test` script | `pnpm test` → `ERR_PNPM_NO_SCRIPT Missing script: test` (§2.3); no `*.test.*` file in `project/` | fact |
| 2 | `@nuxt/icon` is switched off: the installed 2.2.1 requires Nuxt ≥ 4, the project uses 3.12.2, so `<Icon>` (contact and social links) renders nothing | `pnpm generate` output: `Module @nuxt/icon is disabled ... Nuxt version >=4.0.0 is required but currently using 3.12.2` (§2.3); `node_modules/@nuxt/icon/dist/module.mjs` line 901 `compatibility: { nuxt: ">=4.0.0" }` | fact |
| 3 | No lint and no declared type checker | `pnpm lint` → `Command "lint" not found`; `npx nuxi typecheck` printed `The following package was not found and will be installed: vue-tsc@3.4.0` | fact |
| 4 | CI builds and deploys on every push to `main` without running any check | `.github/workflows/build.yml` lines 30–33: `pnpm install` then `pnpm generate`, then the deploy step; no test, lint or typecheck step | fact |
| 5 | CI pins pnpm 8 while the lockfile is format 9.0, so CI may not install the locked versions | `build.yml` line 22 `version: 8`; `pnpm-lock.yaml` line 1 `lockfileVersion: '9.0'`; not yet run with pnpm 8 at this point | assumption |
| 6 | `README.md` is inaccurate: offers `npm install` (ignores `pnpm-lock.yaml`), lists "Animate CSS", which is not a dependency, has TODOs, says nothing about tests or deploy | `README.md` lines 8–12 and 27–33; `grep -ci animate package.json pnpm-lock.yaml` → `0` and `0` | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | The site still builds statically and prerenders both locales | `pnpm generate` exits 0, lists `├─ /ru` and `├─ /en`, and ends with `You can now deploy .output/public to any static hosting!` |
| AC2 | Both locales have exactly the same translation keys | the `node -e` key-set comparison in §8.3 prints `ru only []` and `en only []` |
| AC3 | A clean install gets exactly the locked versions (nuxt 3.12.2, vue 3.4.30) without changing `pnpm-lock.yaml` | `pnpm install --frozen-lockfile` in a fresh copy prints `Lockfile is up to date` and `+ nuxt 3.12.2`, `+ vue 3.4.30` |
| AC4 | The site's content and layout are untouched: no change in `i18n/`, `data/`, `public/`, `components/`, `pages/` | `git diff --stat 65533d1 -- i18n data public components pages` prints nothing |
| AC5 | The type check reports no errors | `npx nuxi typecheck` exits 0 |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | created (the project had none); updated once after Task 7 to list `pnpm test` (commit `c0bb5b4`) |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it: the headless review runs with tools disabled and cannot read files, so `AGENTS.md` was pasted into the review prompt (§5.1, `chat/turn_review.txt`). Claude Code reads `CLAUDE.md`, not `AGENTS.md`, by itself. |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` |
| Architecture | `## Architecture` (a table: path → what it does) |
| Setup | `## Setup` (Node 20+, pnpm 9, `pnpm install --frozen-lockfile`) |
| Safe commands | `## Safe commands` (install, `pnpm test`, `npx nuxi typecheck`, `pnpm generate`, `pnpm build`, `pnpm dev`; "there is no linter") |
| Coding conventions | `## Coding conventions` |
| Test expectations | `## Test expectations` |
| Forbidden actions | `## Forbidden actions` (secrets, production deploy, destructive commands, unreviewed dependency changes, personal content, merge without approval) |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->

`components/ProjectsSection.vue` splits the projects with three hard-coded filters (lines 8–10,
one per category) and then renders the "products" cards (lines 64–115) and the "community" cards
(lines 123–145) with largely duplicated markup: the same cover-image block with a fade (lines 74–82
and 131–139), the same name/description pair and the same card shell. A change to how a card
looks (the fade, lazy loading, alt text) has to be made twice, and a fourth category would mean a
fourth copy plus a fourth filter. Line 89 also hard-codes `project.id === 'cashually'` to show one
logo.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->

**Strategy**: one card strategy per category, chosen through a map
`{ security: SecurityCard, products: ProductCard, community: CommunityCard }` and rendered with
`<component :is="cardFor[project.category]">`, so the template stops knowing the categories.
**Adapter** was also considered and dropped at once: every item already has one `Project` type
from one local array, so there is no incompatible interface to adapt.

### 4.3 My decision, before and after

**Decision:** not warranted

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->

There are exactly three categories, fixed in `data/projects.ts` by the type
`ProjectCategory = 'security' | 'products' | 'community'`, and each is rendered once, at a known
place on the page. The cards differ on purpose: security cards have the NDA badge and the decrypt
hover, product cards have status, Instagram, tags and an optional link, community cards are always
links with a URL label and a smaller image. A Strategy map would add three files and one level of
indirection without removing a single decision, and a single `ProjectCard` with a `variant` prop
would collect `v-if` branches and be harder to change than the two blocks it replaces. The
duplication is about 15 lines. The assistant reached the same "no" (§11, exchange 2); its smaller
option, extracting a `ProjectCover.vue`, was also left out because the two image heights would
have to be chosen inside it from literal classes for Tailwind, which trades 15 lines for a jump to
another file. What would change the answer: categories that come from data (a CMS) or that need
their own behaviour.

Structure, unchanged before and after (no file in `components/` changed, AC4):

```text
ProjectsSection.vue
  script: securityProjects / productProjects / communityProjects = projects.filter(category)
          statusI18nKey map; onSecurityEnter / onSecurityLeave (decrypt effect)
  template: security grid (div cards) | products grid (a or div cards) | community grid (a cards)
```

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

The decision changed no file, so the checks are the ones run on the final commit (`c701aaf`):
the tests, the static build (AC1) and the AC2/AC4 commands.

```text
$ pnpm test

> nuxt-app@ test C:\David\uni\se\se-practice\sis-05\project
> vitest run


 RUN  v2.1.9 C:/David/uni/se/se-practice/sis-05/project

 ✓ tests/R1-ci-lockfile.test.ts (2 tests) 4ms
 ✓ tests/R2-module-compat.test.ts (3 tests) 2423ms
   ✓ R2 every configured Nuxt module is compatible with the installed Nuxt > R2 @nuxtjs/i18n accepts the installed nuxt 2264ms

 Test Files  2 passed (2)
      Tests  5 passed (5)
   Start at  14:09:13
   Duration  3.19s (transform 87ms, setup 0ms, collect 134ms, tests 2.43s, environment 0ms, prepare 493ms)

exit=0
$ pnpm generate   (lines with routes and the result)
[log] [nitro]   ├─ /ru (60ms)
[log] [nitro]   ├─ /en (57ms)
[log] [nitro]   ├─ /index.html (58ms)
[log] [nitro]   ├─ /200.html (57ms)
[log] [nitro]   ├─ /404.html (57ms)
[info] [nitro] Prerendered 5 routes in 1.457 seconds
[success] You can now deploy `.output/public` to any static hosting!
exit=0
$ node -e "<compare the key sets of ru.json and en.json>"
keys ru 61 en 61
ru only []
en only []
$ git diff --stat 65533d1 -- i18n data public components pages
(no output = unchanged)
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

The review ran in headless Claude Code with every tool disabled:
`claude -p --model claude-opus-5-5 --safe-mode --tools "" --no-session-persistence --system-prompt "You are a helpful assistant." --output-format json < chat/turn_review.txt`.
Without tools it cannot open, write or run anything; it only sees the text on stdin. That text was
the prompt below followed by 12 files pasted with line numbers (`package.json`, `nuxt.config.ts`,
`.github/workflows/build.yml`, `README.md`, `AGENTS.md`, `composables/useGhostPosts.ts`,
`components/BlogSection.vue`, `CtaSection.vue`, `ProjectsSection.vue`, `AppHeader.vue`,
`data/socials.ts`, `plugins/redirect-root.ts`), the first line of `pnpm-lock.yaml`, and the real
outputs of `pnpm install --frozen-lockfile` and `pnpm generate`. The complete input is
`chat/turn_review.txt`; the raw JSON answer is `chat/resp_review.json`. `git status --short project`
printed nothing before and nothing after the run (the only new path was `chat/`, outside
`project/`).

What you sent, exactly:

The prompt as sent (the pasted files and outputs follow it in `chat/turn_review.txt`):

```text
You are reviewing a small repository for risks. This is a READ-ONLY review.

Rules:
- Do not modify, create or delete any file. Do not propose to run anything yourself. You only read what is pasted below and answer in text.
- Do not invent test results, command outputs or line numbers. The project has no automated tests; do not claim any test passes or fails. If you are not sure something is true, say "unverified".
- For each candidate risk give: a short title, the category (one of: correctness, maintainability, security, dependency, agent operations), the file and line(s) or the command it is about, why it is a risk, and what evidence would confirm it.
- Give at least six candidate risks covering at least three categories. Keep each one to a few lines.

The project: a personal portfolio website, Nuxt 3.12, static SPA (ssr: false), deployed to GitHub Pages by the workflow below. Files follow, then the real output of `pnpm install --frozen-lockfile` and `pnpm generate` that I ran.
```

The answer, pasted unedited:

Unedited except one thing: the answer's own Markdown headings (lines starting with `#`) are indented
by two spaces, because the checker would otherwise read them as this report's section headings.
The byte-for-byte text is `chat/resp_review.md`.

```text
  # Risk review: Nuxt 3 portfolio (read-only)

All findings come from the pasted files and output only. I have not seen a CI run, the rest of the `generate` output, or the files not pasted (`data/projects.ts`, locale JSONs, other composables).

---

  ### 1. CI uses pnpm 8 but the lockfile is v9
- **Category:** dependency / agent operations
- **Where:** `.github/workflows/build.yml` lines 20–22 (`pnpm/action-setup@v2`, `version: 8`); `pnpm-lock.yaml` line 1 (`lockfileVersion: '9.0'`); `AGENTS.md` line 26 ("pnpm 9")
- **Why:** pnpm 8 does not support lockfile v9. CI may fail outright, or ignore the lockfile and resolve fresh versions, so the deployed build differs from local.
- **Evidence:** the "Install & Generate" step log of a recent Actions run (lockfile error, or a resolution/"lockfile ignored" message). Unverified.

  ### 2. CI install is not frozen
- **Category:** dependency
- **Where:** `build.yml` line 32 (`pnpm install`), compared with `AGENTS.md` lines 29/38 (`--frozen-lockfile`)
- **Why:** pnpm normally enables frozen-lockfile on CI by default, but the intent is implicit. Combined with risk #1 and the caret ranges in `package.json` (lines 15–26), CI can drift from what was tested locally.
- **Evidence:** compare the "Packages:" / resolved versions in the CI log with the local output (e.g. `@nuxtjs/i18n 9.5.6`).

  ### 3. `@nuxt/icon` is disabled, so icons don't render
- **Category:** dependency / correctness
- **Where:** `package.json` line 21 (`^2.2.1`) against `nuxt` 3.12.2. The usages are `CtaSection.vue` lines 18 and 24 and `ProjectsSection.vue` line 104.
- **Why:** the real output from both `nuxt prepare` and `nuxt generate` says: "Module @nuxt/icon is disabled … Nuxt version >=4.0.0 is required". `<Icon>` becomes an unresolved component. The social and Telegram buttons in the CTA would show no icons, and the social links have no text fallback, only `title`.
- **Evidence:**
  - Open the built site and look for empty `<icon>` elements.
  - Check the browser console for a "Failed to resolve component: Icon" Vue warning.
  - Check the `@nuxt/icon@2.2.1` package.json for its `compatibility.nuxt` field.

  ### 4. `@nuxtjs/i18n` 9.5.6 may expect a newer Nuxt than 3.12.2
- **Category:** dependency
- **Where:** `package.json` line 15 (`^9.0.0` resolved to 9.5.6) and line 23 (`nuxt ^3.12.2`, locked at 3.12.2)
- **Why:** later i18n 9.x releases may require a newer Nuxt 3 minor. Unlike the icon module, no incompatibility warning was printed for i18n, so this is unverified. If it is incompatible, locale routing or lazy loading could break silently.
- **Evidence:** the `compatibility` / `peerDependencies` field in `node_modules/@nuxtjs/i18n/package.json`, and a manual check that `/ru` and `/en` both render translated text.

  ### 5. The deploy folder `dist` may not match the build output
- **Category:** correctness / agent operations
- **Where:** `build.yml` line 38 (`folder: dist`), compared with `AGENTS.md` line 61 ("deploy `.output/public`") and `package.json` line 8 (`-d .output/public`)
- **Why:** Nuxt generate usually creates a `dist` symlink to `.output/public`. Whether `JamesIves/github-pages-deploy-action` follows that symlink on the runner is unverified. If it doesn't, the deploy publishes nothing or fails. The repo also references two different output paths for the same artifact.
- **Evidence:** the Deploy step log (file count), and the contents of the `gh-pages` branch after a run.

  ### 6. SPA routes and base path on GitHub Pages
- **Category:** correctness
- **Where:** `nuxt.config.ts` line 2 (`ssr: false`), lines 38–45 (`strategy: 'prefix'`), no `app.baseURL`; `plugins/redirect-root.ts` lines 4–7
- **Why:**
  - Directly loading or refreshing `/en` on GitHub Pages may return a 404 unless a fallback such as `404.html` or `en/index.html` is generated.
  - If the site is a project page (`user.github.io/repo/`) rather than a custom domain, all `/images/...` and `/_nuxt/...` paths break without a `baseURL`.
- **Evidence:** load `https://<site>/en` directly in a fresh tab, and list `.output/public` for `200.html`, `404.html` and the `ru/` and `en/` folders. Whether a custom domain or CNAME is used is unverified.

  ### 7. Root redirect plugin duplicates i18n and hardcodes the locale
- **Category:** maintainability / correctness
- **Where:** `plugins/redirect-root.ts` line 6 (`return '/ru'`) and `nuxt.config.ts` line 43 (`defaultLocale: 'ru'`)
- **Why:** the default locale is defined in two places. The plugin also ignores the browser's language and any configured base path. Changing `defaultLocale` would silently leave the redirect pointing at `/ru`.
- **Evidence:** change `defaultLocale` locally and observe where `/` redirects, or check if i18n's own root redirect makes the plugin redundant.

  ### 8. Ghost fetch has no error handling and can crash on null data
- **Category:** correctness
- **Where:** `composables/useGhostPosts.ts` lines 24–40, especially line 36 (`p.published_at.split('T')`) and lines 30–31
- **Why:**
  - `error` from `useFetch` is never read, so a failed fetch (network, CORS, revoked key) leaves an empty grid with no message.
  - A post with a null `published_at` (for example a scheduled or edge-case post) throws inside `.then`.
  - Using `.then` on `useFetch` copies data once instead of staying reactive. Using `computed` over `data` would be simpler.
- **Evidence:** in devtools, block the Ghost API request and observe the empty blog section, or mock a response with `published_at: null`.

  ### 9. Blog URL is hardcoded in two places
- **Category:** maintainability
- **Where:** `components/BlogSection.vue` lines 14 and 21 (`https://dtorossyan.dev/blog`), compared with `nuxt.config.ts` line 7 (`ghostUrl`)
- **Why:** if the blog moves, the API URL and the post links will diverge. Ghost also returns a canonical `url` field per post, which would be more robust than building links from `slug`.
- **Evidence:** a grep for `dtorossyan.dev/blog` shows the duplicate occurrences.

  ### 10. Committed Ghost key: confirm it is the Content key
- **Category:** security
- **Where:** `nuxt.config.ts` line 8 (`ghostKey`)
- **Why:** `AGENTS.md` lines 67–68 say the Content key is public by design, and the format looks like a Content API key: 26 hex characters, without the `id:secret` shape of an Admin key. The risk is low, but it ships in the client bundle, and anyone can use it to read published content.
- **Evidence:** in Ghost Admin → Integrations, confirm this value is listed as a Content API key and that no Admin key appears anywhere in git history.

  ### 11. CI supply chain: outdated, tag-pinned actions with write permission
- **Category:** security / dependency
- **Where:** `build.yml` lines 6–7 (`contents: write` at workflow level), lines 17, 20, 25 and 36 (`@v3`, `@v2`, `@v3`, `@v4` tags)
- **Why:**
  - The third-party `JamesIves/...@v4` is referenced by a mutable tag and gets a repo-write token.
  - `checkout@v3` and `setup-node@v3` run on a deprecated Node runtime and may emit deprecation warnings or stop working.
- **Evidence:** deprecation warnings in the Actions run annotations. Check whether the tags resolve to commit SHAs.

  ### 12. `pull` script runs an unpinned package through `npx`
- **Category:** security / dependency
- **Where:** `package.json` line 8 (`npx gh-pages --dotfiles -d .output/public`)
- **Why:** `gh-pages` is not in `devDependencies`, so `npx` downloads whatever version is latest at run time and publishes with the user's git credentials. It is also a second, manual deploy path alongside CI. `AGENTS.md` line 69 forbids agents from running it, which mitigates the risk for agents but not for humans.
- **Evidence:** confirm `gh-pages` is absent from `pnpm-lock.yaml`.

  ### 13. AGENTS.md contradictions and a weak "done" check
- **Category:** agent operations
- **Where:**
  - `AGENTS.md` line 62 requires a failing test for every bug fix, while lines 39 and 58 say there is no test runner, and lines 73–74 forbid adding dependencies without approval.
  - Line 40 lists `npx nuxi typecheck` as a "safe" command even though it downloads `vue-tsc`.
  - Line 61's success string is the only check on `pnpm generate`.
- **Why:** an agent cannot satisfy both rules, so it may skip the test or add a test runner without approval. A network-fetching command is labeled safe. The success string doesn't catch real breakage: the generate run above printed module-disabled warnings, yet would likely still end with that line. That is unverified, because only the first 20 lines were pasted.
- **Evidence:** the tail of the `pnpm generate` output, and whether `nuxi typecheck` changes `package.json` or the lockfile when it runs (unverified).

  ### 14. README conflicts with the actual setup
- **Category:** maintainability
- **Where:** `README.md` lines 8–12 (`npm install` offered as an option), lines 28–33 (Animate CSS listed but absent from `package.json`; line 33 has a copy-paste "Animate CSS logo" TODO under Tailwind)
- **Why:** `npm install` ignores `pnpm-lock.yaml` and resolves new versions. The stack description is stale.
- **Evidence:** a grep for `animate` in `package.json` and the lockfile shows no match.

  ### 15. Minor client-side issues
- **Category:** correctness / maintainability
- **Where:**
  - `nuxt.config.ts` line 25: `og:image` is the relative path `/images/me.webp`; Open Graph scrapers generally need an absolute URL.
  - `nuxt.config.ts` line 23: `og:locale` is fixed to `ru_RU`, even on `/en`.
  - `AppHeader.vue` lines 27–29: the scroll listener is never removed and isn't marked passive.
  - `ProjectsSection.vue` lines 49 and 107: `t(statusI18nKey[project.status])` receives `undefined` for any status outside the three mapped ones.
- **Why:** these cause broken link previews, wrong locale metadata, a small listener leak, and missing-key warnings.
- **Evidence:**
  - Run a social-preview debugger on the deployed URL.
  - Check the `status` values in `data/projects.ts` (not pasted, unverified).
  - Check the console for `[intlify] Not found` warnings.

---

**Highest priority to confirm first:** #1 (pnpm 8 vs lockfile v9), #3 (icons disabled, which the pasted output confirms), and #5/#6 (whether the deploy publishes the right folder and routes work on Pages). One check covers all of them: the log of the most recent GitHub Actions run, plus loading `/en` directly on the live site.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | AI #1: CI uses pnpm 8 but the lockfile is v9, so CI re-resolves | dependency | ran `CI=true npx pnpm@8.15.9 install --ignore-scripts` in a fresh copy of `package.json` + `pnpm-lock.yaml` | confirmed | `WARN Ignoring not compatible lockfile`, then `+ nuxt 3.21.11`, `+ vue 3.5.47`, `+ @nuxt/icon 2.6.5` instead of the locked 3.12.2 / 3.4.30 / 2.2.1; with `--frozen-lockfile` it stops with `ERR_PNPM_LOCKFILE_BREAKING_CHANGE` |
| 2 | AI #3: `@nuxt/icon` is disabled, icons do not render | dependency | the `pnpm generate` log; `node_modules/@nuxt/icon/dist/module.mjs`; grep of the built `.output/public/_nuxt/*.js` | confirmed | log: `Module @nuxt/icon is disabled ... >=4.0.0 is required`; module.mjs line 901 `nuxt: ">=4.0.0"`; the bundle calls `resolveComponent("Icon")` in `CtaSection` and `ProjectsSection`, and no chunk contains `iconify`, so nothing registers `Icon` |
| 3 | AI #4: `@nuxtjs/i18n` 9.5.6 may need a newer Nuxt | dependency | `node_modules/@nuxtjs/i18n/dist/module.mjs` lines 2071–2074; the generate log | unsupported | its compatibility is `nuxt: ">=3.0.0-rc.11"`, which 3.12.2 satisfies; no "disabled" warning for i18n; `/ru` and `/en` prerender |
| 4 | AI #8: Ghost fetch has no error handling | correctness | opened `composables/useGhostPosts.ts` lines 24–40 | confirmed | `useFetch(...).then(({ data }) => ...)` never reads `error`; when the request fails `posts` stays `[]` and `BlogSection.vue` shows an empty grid with no message. The "null `published_at`" half is only plausible: the Content API returns published posts |
| 5 | AI #12: `pull` script runs unpinned `npx gh-pages` with my git credentials | security | `package.json` line 8; `grep -c gh-pages pnpm-lock.yaml` | confirmed | the script is `npx gh-pages --dotfiles -d .output/public`; the grep prints `0`, so whatever version is latest at run time is downloaded and executed |
| 6 | AI #13: `npx nuxi typecheck` downloads a tool and may change files | agent operations | ran `npx nuxi typecheck`, then `git status --short` | unsupported | it did print `will be installed: vue-tsc@3.4.0` (the download is real), but `git status` showed no change to `package.json` or the lockfile, so "changes files" is not true |
| 7 | AI #14: README conflicts with the setup | maintainability | opened `README.md`; `grep -ci animate package.json pnpm-lock.yaml` | confirmed | README offers `npm install` (lines 8–9) and lists Animate CSS (line 28); the grep prints `0` and `0` |
| 8 | AI #15: `t(statusI18nKey[project.status])` gets `undefined` for unmapped statuses | correctness | `data/projects.ts`; `ProjectsSection.vue` lines 12–16 | unsupported | `ProjectStatus` is the union `'production' \| 'beta' \| 'open-source'`, all three are mapped, and the data uses only those (8 production, 1 beta, 1 open-source) |
| 9 | AI #5: deploy folder `dist` may not be the build output | correctness | ran `pnpm generate`, `ls -la` in `project/` | plausible | locally `dist -> .output/public` is a symlink and the build is in it; whether the deploy action follows it on the Ubuntu runner I could not see: the portfolio repository is private and I have no access to its Actions logs |
| 10 | AI #10: the committed Ghost key | security | `nuxt.config.ts` line 8; Ghost documentation on Content API keys | plausible | 26 hex characters, the Content API key format (an Admin key is `id:secret`), and Content keys are meant to ship to the browser; I could not open Ghost Admin to confirm the key type |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | dependency | CI pins pnpm 8 but the lockfile is format 9.0 → pnpm 8 ignores the lockfile and resolves fresh versions on every deploy → the public site is built from nuxt 3.21.11 / vue 3.5.47 that were never built or checked locally | `.github/workflows/build.yml` | §5.2 #1: `WARN Ignoring not compatible lockfile`, `+ nuxt 3.21.11`, `+ vue 3.5.47` | confirmed | 3 | 3 | 9 | CI uses pnpm 9 and `pnpm install --frozen-lockfile` | David | `test('R1 …')` fails before and passes after; a fresh `CI=true pnpm@9 install --frozen-lockfile` installs nuxt 3.12.2 |
| R2 | dependency | `@nuxt/icon ^2.2.1` declares `nuxt >=4.0.0`, the project uses Nuxt 3.12.2 → Nuxt disables the module at every build → no `<Icon>` renders: the five social links in the contact section become invisible empty links, the Telegram and Instagram buttons lose their icons | `package.json` (`@nuxt/icon`) | §5.2 #2: the generate warning, module.mjs line 901, no iconify code in the bundle | confirmed | 3 | 2 | 6 | use `@nuxt/icon` 1.x (compatibility `nuxt >=3.0.0`) | David | `test('R2 …')` fails before and passes after; `pnpm generate` prints no "disabled" warning; `Icon` registered in the bundle |
| R3 | agent operations | the workflow has no test, lint or typecheck step → a broken change (an agent's or mine) is deployed to the public site on push to `main` → visitors see the breakage first | `missing: tests and typecheck in CI` | `build.yml` lines 30–33 (install, generate, deploy only) | confirmed | 2 | 2 | 4 | add `pnpm test` and `npx nuxi typecheck` before `pnpm generate` in the workflow | David | the workflow fails on a deliberately broken test in a PR |
| R4 | correctness | `useGhostPosts` ignores the `error` of `useFetch` → when the Ghost blog is down, the key is revoked or CORS fails → the blog section shows an empty grid with no message, and nobody notices | `composables/useGhostPosts.ts` | §5.2 #4, lines 24–40 | confirmed | 2 | 1 | 2 | read `error`, show a fallback link to the blog | David | a unit test of the mapping with a failed response; block the request in devtools |
| R5 | security | the `pull` script runs `npx gh-pages` without a pinned version, with my git credentials → a compromised or broken `gh-pages` release runs on my machine and publishes → supply-chain compromise of the site or my account | `package.json` (`scripts.pull`) | §5.2 #5: `grep -c gh-pages pnpm-lock.yaml` → `0` | confirmed | 1 | 3 | 3 | remove the script (CI already deploys) or add `gh-pages` as a pinned devDependency | David | `grep gh-pages pnpm-lock.yaml` finds a pinned version, or the script is gone |
| R6 | correctness | a post without `published_at` reaches the client → `p.published_at.split('T')` throws inside `.then` → the blog section stays empty | `composables/useGhostPosts.ts` line 36 | §5.2 #4, not reproduced: the Content API returns published posts only | plausible | 1 | 2 | 2 | `p.published_at?.split('T')[0] ?? ''` | David | a unit test with `published_at: null` |
| R7 | dependency | `vue-tsc` is not declared → `npx nuxi typecheck` downloads whatever version is current → the type check can change or break between runs, and an agent running a "safe" command downloads code | `missing: vue-tsc and typescript in devDependencies` | §2.2: `will be installed: vue-tsc@3.4.0` | confirmed | 2 | 1 | 2 | add `vue-tsc` and `typescript` as pinned devDependencies (after review) | David | `npx nuxi typecheck` no longer prints "will be installed" |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — score 9 (L3 × I3). L3: it happens on every deploy, not by chance: pnpm 8 always ignores
   a 9.0 lockfile (reproduced with `CI=true`, §5.2 #1). I3: the artifact visitors get is built from
   a different Nuxt minor (3.21.11) and Vue minor (3.5.47) than anything built or checked locally,
   so a break would show up first in production.
2. **R2** — score 6 (L3 × I2). L3: the module is disabled at every install and build (the warning is
   in both logs, §2.3). I2: it is a visible defect, not a crash: the contact section's five social
   links render as empty links with no text, and two buttons lose their icons. The rest of the page
   still works.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `pnpm test` (Vitest, `tests/*.test.ts`), 5 tests pass (§8.3); added in Task 7 |
| 1b | Lint or type check | no | no linter configured (`pnpm lint` → not found); `npx nuxi typecheck` works but its tool is not declared (`vue-tsc@3.4.0` downloaded on the fly, R7), so it is not configured in the repository |
| 1c | Build or run from a clean copy | yes | fresh `pnpm install --frozen-lockfile` then `pnpm generate` → `You can now deploy .output/public` (§2.3, §8.3) |
| 1d | Pinned dependencies | yes | `pnpm-lock.yaml` (format 9.0); a frozen install in a fresh copy prints `Lockfile is up to date` (§8.3) |
| 2a | README accurate | no | `README.md` offers `npm install`, lists Animate CSS (not a dependency), has TODOs, no test command (§2.4 #6) |
| 2b | Reproducible setup | no | the README names neither the Node nor the pnpm version, and `npm install` would ignore the lockfile; only `AGENTS.md` has the real setup |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md`, `## Safe commands` and `## Forbidden actions`; checker P3–P5 pass |
| 3a | CI | no | `build.yml` runs only on push to `main` and only builds and deploys; no tests or checks (R3) |
| 3b | Logging an agent can read | no | no logging; `useGhostPosts.ts` swallows fetch errors (R4); only the build log exists |
| 3c | Security safeguards | no | no secret scanning, no `pnpm audit` step, no input validation on the Ghost response |
| 3d | Review gate before merge | yes | `AGENTS.md` `## Forbidden actions`: "Every change goes through a pull request that requires human approval before merge"; I could not see whether `main` has branch protection on GitHub |

### 7.2 The level and the missing evidence

**Level:** 0

Level 1 needs 4 of 4 rows; 1b is `no`, so it is 3 of 4 (75%, under 80%). Level 1 is not reached,
so the project is level 0, even though 2c and 3d are `yes`.

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
- 1b: a declared, pinned check: `vue-tsc` and `typescript` in `devDependencies` with a `typecheck` script, and/or ESLint with `@nuxt/eslint` and a `lint` script.
- For Level 2 after that: 2a and 2b — a README with the real commands (`pnpm install --frozen-lockfile`, `pnpm test`, `pnpm generate`), the Node and pnpm versions, and no `npm install` option.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

Two lines in `.github/workflows/build.yml`: `pnpm/action-setup` now installs pnpm `9` instead of
`8`, and the install step is `pnpm install --frozen-lockfile`, so CI fails instead of re-resolving
if the lockfile and `package.json` disagree. Commit `5e7a4ed`. The deploy step is untouched. The
assistant reviewed the patch afterwards (§11, exchange 3). Rejected: moving to
`pnpm/action-setup@v4` with a `packageManager` field, and upgrading `actions/setup-node`. These are
reasonable but go beyond the minimal fix and change more of the deploy workflow than R1 needs.
Accepted: its two test weaknesses. The first test now accepts any pnpm major that can read the
lockfile (pnpm 10 also reads format 9.0) and looks only at the `with:` block of the
`action-setup` step. The second rejects `--frozen-lockfile=false` (commit `c701aaf`). The tightened
test was run again against the old workflow and still fails there (shown under the first run).

The test that fails before the fix (or why a test is not feasible):

```text
$ pnpm test      (commit 67b3c6c: tests added, no fix yet)

> nuxt-app@ test C:\David\uni\se\se-practice\sis-05\project
> vitest run


 RUN  v2.1.9 C:/David/uni/se/se-practice/sis-05/project

 ❯ tests/R1-ci-lockfile.test.ts (2 tests | 2 failed) 12ms
   × R1 CI installs the locked dependencies > R1 the CI pnpm major matches the lockfile major 8ms
     → pnpm version in .github/workflows/build.yml: expected '8' to be '9' // Object.is equality
   × R1 CI installs the locked dependencies > R1 the CI install refuses to change the lockfile 3ms
     → expected '        pnpm install' to contain '--frozen-lockfile'
 ❯ tests/R2-module-compat.test.ts (3 tests | 1 failed) 2428ms
   ✓ R2 every configured Nuxt module is compatible with the installed Nuxt > R2 @nuxtjs/i18n accepts the installed nuxt 2230ms
   × R2 every configured Nuxt module is compatible with the installed Nuxt > R2 @nuxt/icon accepts the installed nuxt 194ms
     → @nuxt/icon needs nuxt >=4.0.0, installed 3.12.2: expected false to be true // Object.is equality

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/R1-ci-lockfile.test.ts > R1 CI installs the locked dependencies > R1 the CI pnpm major matches the lockfile major
AssertionError: pnpm version in .github/workflows/build.yml: expected '8' to be '9' // Object.is equality

Expected: "9"
Received: "8"

 ❯ tests/R1-ci-lockfile.test.ts:16:66
     14|     const setup = workflow.match(/pnpm\/action-setup@[\s\S]*?version:\…
     15|     expect(lockMajor, 'lockfileVersion in pnpm-lock.yaml').toBeDefined…
     16|     expect(setup, 'pnpm version in .github/workflows/build.yml').toBe(…
       |                                                                  ^
     17|   })
     18| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  tests/R1-ci-lockfile.test.ts > R1 CI installs the locked dependencies > R1 the CI install refuses to change the lockfile
AssertionError: expected '        pnpm install' to contain '--frozen-lockfile'

Expected: "--frozen-lockfile"
Received: "        pnpm install"

 ❯ tests/R1-ci-lockfile.test.ts:22:51
     20|     const installLines = workflow.split('\n').filter((l) => /\bpnpm in…
     21|     expect(installLines.length).toBeGreaterThan(0)
     22|     for (const line of installLines) expect(line).toContain('--frozen-…
       |                                                   ^
     23|   })
     24| })

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  tests/R2-module-compat.test.ts > R2 every configured Nuxt module is compatible with the installed Nuxt > R2 @nuxt/icon accepts the installed nuxt
AssertionError: @nuxt/icon needs nuxt >=4.0.0, installed 3.12.2: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ tests/R2-module-compat.test.ts:44:100
     42|     const meta = await mod.getMeta()
     43|     const range: string = meta.compatibility?.nuxt ?? '*'
     44|     expect(satisfies(nuxtVersion, range), `${name} needs nuxt ${range}…
       |                                                                                                    ^
     45|   })
     46| })

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯

 Test Files  2 failed (2)
      Tests  3 failed | 2 passed (5)
   Start at  14:04:21
   Duration  3.22s (transform 100ms, setup 0ms, collect 139ms, tests 2.44s, environment 0ms, prepare 514ms)

 ELIFECYCLE  Test failed. See above for more details.
exit=1
$ npx vitest run tests/R1-ci-lockfile.test.ts   (tightened test, against the baseline build.yml)
   × R1 CI installs the locked dependencies > R1 the CI pnpm can read the lockfile format 7ms
     → pnpm version of pnpm/action-setup in build.yml: expected 8 to be greater than or equal to 9
   × R1 CI installs the locked dependencies > R1 the CI install refuses to change the lockfile 3ms
     → expected '        pnpm install' to match /--frozen-lockfile(?!=false)(\s|$)/
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯
      Tests  2 failed (2)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/.github/workflows/build.yml b/sis-05/project/.github/workflows/build.yml
index f87dbbc..389d369 100644
--- a/sis-05/project/.github/workflows/build.yml
+++ b/sis-05/project/.github/workflows/build.yml
@@ -19,7 +19,7 @@ jobs:
     - name: Setup PNPM
       uses: pnpm/action-setup@v2
       with:
-        version: 8
+        version: 9
 
     - name: Use Node.js ${{ matrix.node-version }}
       uses: actions/setup-node@v3
@@ -29,7 +29,7 @@ jobs:
 
     - name: Install & Generate 🔧
       run: |
-        pnpm install
+        pnpm install --frozen-lockfile
         pnpm generate
 
     - name: Deploy 🚀
```

Verification that CI now installs the locked versions, in a fresh copy with the final lockfile:

```text
$ CI=true npx pnpm@9.15.9 install --frozen-lockfile --ignore-scripts
Lockfile is up to date, resolution step is skipped
+ vue 3.4.30
+ @nuxt/icon 1.15.0
+ nuxt 3.12.2
Done in 8.4s using pnpm v9.15.9
exit=0
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

`@nuxt/icon` goes from `^2.2.1` to `^1.15.0`, whose module meta says `compatibility: { nuxt:
">=3.0.0" }` (commit `8f20aa0`). The lockfile changed only in the `@nuxt/icon` entries and their
own dependencies; I grepped the lockfile diff: the nuxt and vue versions did not move. After
the change `pnpm generate` no longer prints the "disabled" warning and the bundle registers `Icon`
globally (`qw=[["Icon",Kw]]` in `_nuxt/Cafry4oE.js`). Rejected from the assistant: upgrading to
Nuxt 4 (far larger and riskier than this risk), and replacing my small range check in the test with
the `semver` package (another dependency change). I accepted its point that the check could
half-read a compound range like `">=3.0.0 <4.0.0"`: it now refuses such ranges instead of passing
them. Its point that icons on a static SPA are fetched at run time is kept as a remaining
limitation (§8.4).

The test that fails before the fix (or why a test is not feasible):

```text
$ pnpm test      (commit 67b3c6c, before the fix; the R2 lines)
 ❯ tests/R2-module-compat.test.ts (3 tests | 1 failed) 2428ms
   ✓ R2 every configured Nuxt module is compatible with the installed Nuxt > R2 @nuxtjs/i18n accepts the installed nuxt 2230ms
   × R2 every configured Nuxt module is compatible with the installed Nuxt > R2 @nuxt/icon accepts the installed nuxt 194ms
     → @nuxt/icon needs nuxt >=4.0.0, installed 3.12.2: expected false to be true // Object.is equality
 FAIL  tests/R2-module-compat.test.ts > R2 every configured Nuxt module is compatible with the installed Nuxt > R2 @nuxt/icon accepts the installed nuxt
AssertionError: @nuxt/icon needs nuxt >=4.0.0, installed 3.12.2: expected false to be true // Object.is equality
 ❯ tests/R2-module-compat.test.ts:44:100
 Test Files  2 failed (2)
      Tests  3 failed | 2 passed (5)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/package.json b/sis-05/project/package.json
index 0234c31..fb0ca15 100644
--- a/sis-05/project/package.json
+++ b/sis-05/project/package.json
@@ -19,7 +19,7 @@
   },
   "devDependencies": {
     "@iconify/utils": "^3.1.0",
-    "@nuxt/icon": "^2.2.1",
+    "@nuxt/icon": "^1.15.0",
     "autoprefixer": "^10.4.19",
     "nuxt": "^3.12.2",
     "postcss": "^8.4.38",
 sis-05/project/pnpm-lock.yaml | 81 +++++++++++++++++++++----------------------
 1 file changed, 40 insertions(+), 41 deletions(-)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
$ pnpm test      (final commit c701aaf)

> nuxt-app@ test C:\David\uni\se\se-practice\sis-05\project
> vitest run


 RUN  v2.1.9 C:/David/uni/se/se-practice/sis-05/project

 ✓ tests/R1-ci-lockfile.test.ts (2 tests) 4ms
 ✓ tests/R2-module-compat.test.ts (3 tests) 2423ms
   ✓ R2 every configured Nuxt module is compatible with the installed Nuxt > R2 @nuxtjs/i18n accepts the installed nuxt 2264ms

 Test Files  2 passed (2)
      Tests  5 passed (5)
   Start at  14:09:13
   Duration  3.19s (transform 87ms, setup 0ms, collect 134ms, tests 2.43s, environment 0ms, prepare 493ms)

exit=0
$ npx nuxi typecheck
ℹ Nuxt Icon server bundle mode is set to local
exit=0
$ pnpm generate   (after R2; lines with routes, warnings about modules, and the result)
[log] [nitro]   ├─ /ru (60ms)
[log] [nitro]   ├─ /en (57ms)
[log] [nitro]   ├─ /index.html (58ms)
[log] [nitro]   ├─ /200.html (57ms)
[log] [nitro]   ├─ /404.html (57ms)
[info] [nitro] Prerendered 5 routes in 1.457 seconds
[success] You can now deploy `.output/public` to any static hosting!
exit=0
$ node -e "<compare the key sets of ru.json and en.json>"
keys ru 61 en 61
ru only []
en only []
$ git diff --stat 65533d1 -- i18n data public components pages
(no output = unchanged)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

- The GitHub Actions workflow itself: the change is not pushed to the portfolio repository (that
  would deploy the public site), and that repository is private, so I could not read its Actions logs. The CI
  install was reproduced locally with `CI=true` and pnpm 8 / pnpm 9 instead.
- Icons in a real browser: I did not open the built site. Starting a local static server was blocked in
  my environment. The fix is verified through the build log and the bundle, not visually.
- `pnpm build` and `pnpm dev`: not run; `pnpm generate` covers the build that CI deploys.
- No linter exists, so no lint run.
- The deploy step (`dist` symlink on the runner, §5.2 #9) was not run.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 3 | 9 | 1 | 3 | 3 | pnpm 9 installs the locked nuxt 3.12.2 / vue 3.4.30 with `Lockfile is up to date` (§8.1); `R1` tests pass. L stays 1, not 0: not yet observed on the GitHub runner |
| R2 | 3 | 2 | 6 | 1 | 2 | 2 | no "disabled" warning in `pnpm generate`, `Icon` registered in the bundle, `R2` tests pass. L stays 1: icons not checked in a browser |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

- R1 is proven locally, not on GitHub. The first push after merge must be watched. The frozen lockfile also means
  every dependency change must come with a regenerated lockfile, or CI fails. That is the point of the fix.
- R2: with `ssr: false` and no `@iconify-json/*` collections installed, `@nuxt/icon` 1.x loads icon
  data from the Iconify API in the visitor's browser. If that API is unreachable, the icons are
  empty again by another route. Installing the `mdi` and `simple-icons` collections would remove
  this. That is another dependency change, left for review.
- The R1 test reads the workflow file; it cannot prove what the runner does. The R2 test checks
  module compatibility, not that an icon is drawn.
- R3 (no checks in CI) still scores 4: the new tests run only when someone runs `pnpm test`.
- The project is still readiness level 0 (1b).

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Add the missing check from R3: a `test` step (`pnpm test`) and a `typecheck` step before `pnpm generate` in `.github/workflows/build.yml`, plus `vue-tsc` and `typescript` as pinned devDependencies (R7), so CI fails before deploying a broken build |
| Isolation (branch or worktree) | a fresh git worktree on a new branch `agent/ci-checks` created from `main`; never `main` itself; no access to the deployed `gh-pages` branch |
| Allowed files | `.github/workflows/build.yml` (only the install/test/generate steps, not the Deploy step), `package.json` (`scripts` and `devDependencies` only), `pnpm-lock.yaml` (only through `pnpm add -D -E`), `AGENTS.md` (the Safe commands table) |
| Commands | `pnpm install --frozen-lockfile`, `pnpm add -D -E vue-tsc typescript` (the only dependency command, approved for this task), `pnpm test`, `npx nuxi typecheck`, `pnpm generate`, `git diff`, `git commit` on its branch |
| Time limit | 30 minutes of wall time and at most 3 attempts at a failing step; then stop and report instead of retrying |
| Prohibited operations | push to `main`, `pnpm pull` / any gh-pages publish, edits to the Deploy step or `permissions:`, `git push --force`, `rm -rf`, `pnpm update` or any other dependency change, editing `i18n/`, `data/`, `public/`, adding secrets or tokens |
| Required artifacts | a change summary; the full `git diff`; the logs of `pnpm test`, `npx nuxi typecheck` and `pnpm generate` (pasted, unedited); the lockfile diff limited to `vue-tsc`/`typescript`; risk notes (what could fail on the runner, e.g. Node 20 vs `vue-tsc` requirements) |
| Human approval, failure and rollback | it opens a pull request and stops. David reads the diff and the logs and approves before merge. A deliberately failing test pushed to the PR must turn CI red. On failure the branch is discarded, `main` is untouched. After merge, if the first deploy run fails, revert the merge commit with `git revert` (no force push) |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

No confirmed risk scores 6 or more any longer: R1 dropped from 9 to 3 and R2 from 6 to 2. Both
have tests that failed before the fix and pass now (5 of 5). A fresh frozen install with pnpm 9
gets exactly nuxt 3.12.2, and `pnpm generate` builds both locales with no disabled module. A plain
GO is still not justified. R1's fix is verified only by reproducing CI locally, not on the real
runner. The icons (R2) were not checked in a browser and depend on the Iconify API. R3 (score 4)
means CI still deploys without running the new tests, and the readiness level is 0. The
conditions, all owned by David: watch the first Actions run after merge and revert if it fails;
open the deployed `/ru` page and confirm the contact icons render; add the R3 test step next.

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

Written by the agentic Claude Code session, not by David (see `AI_USAGE.md`).

The reviewer was Claude Code v2.1.332, headless, model claude-opus-5-5, with every tool switched
off. It got twelve pasted files, including `AGENTS.md` and the workflow, the first line of the
lockfile and the real install and generate logs, and nothing else.

Its most useful point was the pnpm 8 versus lockfile 9 mismatch. I had written it down only as an
assumption. When I ran pnpm 8 with `CI=true` it did more than warn: it re-resolved Nuxt from 3.12.2
to 3.21.11, which made R1 the top risk with a score of 9. A weak claim was that `@nuxtjs/i18n`
9.5.6 might need a newer Nuxt. The module's own compatibility field says `>=3.0.0-rc.11`, so it was
unsupported. Its claim that `nuxi typecheck` edits `package.json` was wrong too.

I opened every cited file, grepped the built bundle for `Icon` and the lockfile for `gh-pages`, and
ran installs in fresh copies. The tests changed two decisions. The first R1 test would have failed
a correct upgrade to pnpm 10 and passed `--frozen-lockfile=false`. The second review exchange
pointed that out, and I rewrote the test, then re-ran it against the old workflow to see it still
fail. For R2, the test made me check the lockfile diff, which showed that Nuxt and Vue did not move.

`AGENTS.md` helped only partly. Pasting it into the review led to finding #13, a real contradiction:
it demanded a failing test while saying no test runner existed. Next time the README should carry
the same commands, and CI should run `pnpm test`, so the instructions are enforced rather than
only written down.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude Code v2.1.332, headless `claude -p`, tools disabled; 2026-12-05 |
| Exact model | claude-opus-5-5 (Claude Opus 5.5); the CLI also made a small claude-haiku-5-5 call of its own (`modelUsage` in `chat/resp_review.json`) |
| Prompt (summary) | read-only risk review: do not modify anything, do not invent results, give 6+ risks in 3+ categories with file/line and the evidence that would confirm each; 12 files and the real install/generate logs pasted (`chat/turn_review.txt`) |
| Output I used | 15 candidate risks (§5.1). I investigated 10 of them in §5.2; R1, R2, R4, R5 of the register come from its #1, #3, #8, #12 |
| Problems I found in it | #4 (i18n incompatible) unsupported, compatibility is `>=3.0.0-rc.11`; #15 (`undefined` status) unsupported, all statuses are mapped; #13 "typecheck changes files" unsupported, `git status` clean; #5, #6, #10 could not be verified without the private repo's CI logs or Ghost Admin |
| Changes I made | kept its categories but re-labelled every finding from my own checks; split #8 into a confirmed part (no error handling, R4) and a plausible part (null date, R6); did not take its "highest priority" list as given: R1 was ranked first only after reproducing it |
| How I verified it | for each finding the command or file in §5.2: pnpm 8 with `CI=true` in a fresh copy, the generate log, `module.mjs` compatibility fields, greps of the lockfile and the built bundle, `git status` after typecheck |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude Code v2.1.332, headless `claude -p`, tools disabled; 2026-12-05 |
| Exact model | claude-opus-5-5 (Claude Opus 5.5) |
| Prompt (summary) | is Strategy or Adapter warranted for the three filters and duplicated card markup in `ProjectsSection.vue` (lines 8–10, 64–115, 123–145)? yes/no first, the smallest alternative and its cost, what would change the answer; the component and `data/projects.ts` pasted (`chat/turn_pattern.txt`) |
| Output I used | "No" for both patterns, with the reason that the variation is static layout over three fixed categories; the warning against a `ProjectCard` with a `variant` prop; the condition that would change the answer (data-driven categories) — all in §4.3 |
| Problems I found in it | its proposed `ProjectCover.vue` extraction still adds a file for about 15 lines and needs literal Tailwind classes chosen inside it; its "aside" about the hard-coded `cashually` logo is a real smell but outside the one-change budget |
| Changes I made | I did not apply any refactoring; recorded the `cashually` hard-coding in §4.1 as part of the problem instead of fixing it |
| How I verified it | opened `ProjectsSection.vue` and checked the line ranges it cited (74–82 and 131–139 are the image blocks, line 89 is the `cashually` check); checked `ProjectCategory` in `data/projects.ts` is a closed union of three; AC1/AC4 after the decision (§4.4) |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Claude Code v2.1.332, headless `claude -p`, tools disabled; 2026-12-05 |
| Exact model | claude-opus-5-5 (Claude Opus 5.5) |
| Prompt (summary) | read-only review of the R1 and R2 patches: does each fix its risk, what could it break, a smaller alternative, what to reject, and whether each test is a fair fail-before/pass-after check; the two diffs, both test files and the real before/after test runs pasted (`chat/turn_mitigation.txt`) |
| Output I used | the R1 test could fail a valid pnpm 10 and pass `--frozen-lockfile=false`; the R2 range check ignored upper bounds of compound ranges; re-run the frozen install after R2; check the lockfile diff for nuxt/vue changes |
| Problems I found in it | it said the R2 symptom was unverified because no post-fix generate log was shown, which was true of the prompt, not of the work: I had that log; its `semver` suggestion would add a dependency; `action-setup@v4`, `packageManager` and Nuxt 4 are outside a minimal fix |
| Changes I made | rewrote both R1 tests and made the R2 check refuse compound ranges (commit `c701aaf`); rejected `semver`, `action-setup@v4`, `packageManager`, Nuxt 4 (§8.1, §8.2) |
| How I verified it | re-ran the tightened R1 test against the baseline `build.yml` (still fails) and the fixed one (passes); re-ran `CI=true pnpm@9 install --frozen-lockfile` with the final lockfile (`@nuxt/icon 1.15.0`, nuxt 3.12.2); grepped the R2 lockfile diff for nuxt/vue lines (only `@nuxt/icon` entries changed) |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | `python tests/check_sis.py` on a clean checkout of the final commit: 23 PASS. In my working folder P2 fails only because `project/node_modules/` exists on disk. Git ignores it (`sis-05/.gitignore`) and it is not committed |
