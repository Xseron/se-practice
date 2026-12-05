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