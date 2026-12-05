# AGENTS.md — instructions for coding agents

## Purpose

A personal portfolio website (Russian and English) built with Nuxt 3. It renders one page of
sections: hero, about, projects, experience, latest blog posts (fetched from a Ghost blog) and
contacts. It is a static single-page app (`ssr: false`) published to GitHub Pages.

## Architecture

| Path | What it does |
| --- | --- |
| `nuxt.config.ts` | Nuxt configuration: modules (`@nuxtjs/i18n`, `@nuxt/icon`), head/SEO tags, public runtime config (Ghost URL and Content API key), i18n locales |
| `app.vue` | Root layout: header, page, footer, cursor-glow effect |
| `pages/index.vue` | The only page: composes the section components |
| `components/*.vue` | One component per section (`HeroSection`, `AboutSection`, `ProjectsSection`, `ExperienceSection`, `BlogSection`, `CtaSection`) plus `AppHeader` and `AppFooter` |
| `composables/` | `useGhostPosts` (fetches the 3 latest posts), `useScrollReveal`, `useCountUp`, `useDecryptEffect` (visual effects) |
| `data/` | Static content: `projects.ts`, `experience.ts`, `socials.ts` |
| `i18n/locales/ru.json`, `en.json` | All visible text; both files must have the same keys |
| `plugins/redirect-root.ts` | Redirects `/` to `/ru` |
| `public/` | Images and icons served as-is |
| `.github/workflows/build.yml` | Builds with `pnpm generate` and deploys to GitHub Pages on push to `main` |

## Setup

Requirements: Node.js 20 or newer and pnpm 9 (the lockfile is `lockfileVersion: '9.0'`).

```bash
pnpm install --frozen-lockfile
```

## Safe commands

These are the only commands an agent may run without asking. Each one exists in this repository.

| Purpose | Command |
| --- | --- |
| Install exactly the locked dependencies | `pnpm install --frozen-lockfile` |
| Run the tests | none yet: there is no test runner (see Test expectations) |
| Type check | `npx nuxi typecheck` (note: downloads `vue-tsc` on first use) |
| Static build (what CI deploys) | `pnpm generate` |
| Production build | `pnpm build` |
| Local dev server | `pnpm dev` (stop it when done) |

There is no linter configured. Do not invent a `pnpm lint` command.

## Coding conventions

- TypeScript in `<script setup lang="ts">` single-file components; Composition API only.
- No visible text in components: every string goes into **both** `ru.json` and `en.json` under
  the same key, read with `t('...')`.
- Content (projects, experience, socials) lives in `data/*.ts`, not in components.
- Tailwind utility classes for styling; shared styles in `assets/css/main.css`.
- Keep pure logic (mapping, filtering) in plain `.ts` files so it can be unit-tested without a browser.

## Test expectations

- There are no automated tests yet. Until a test runner is added (with review), a change is
  verified by `npx nuxi typecheck` and `pnpm generate`.
- Before a change is done: `pnpm generate` ends with
  `You can now deploy .output/public to any static hosting!`.
- A bug fix comes with a test that fails before the fix.
- Report the real command output. Never claim a test passed without running it.

## Forbidden actions

- **Never** commit secrets: no `.env` files, tokens, passwords or private API keys. The Ghost
  *Content* key in `nuxt.config.ts` is public by design; never add an *Admin* key anywhere.
- **Never** deploy to production: do not push to `main`, do not run `pnpm pull` (gh-pages publish)
  and do not edit the deploy step of `.github/workflows/build.yml` without human approval.
- **Never** run destructive commands: no `rm -rf`, `git reset --hard`, `git push --force`, and do not
  delete files under `public/`.
- **Never** change dependencies without review: do not run `pnpm add`, `pnpm update` or edit
  `package.json` / `pnpm-lock.yaml` unless a human approved that exact change.
- Do not edit personal content (texts in `i18n/`, `data/`, images) unless asked.
- Every change goes through a pull request that requires human approval before merge.
