# Progress

Updated: 2026-11-12

## Current

- Feature: project-setup (built with `/herd`, one task at a time)
- Task: 2.1 done; next is Task 2.2. Plan: `ai/plans/project-setup/`
  (no `[DONE]` markers; herd records in `ai/herd/2026-11-11-task-1-*.md`)
- Branch: `develop` (not pushed). `main` is behind (Task 1.1 only).

## Done

- Kickoff: `ai/PRD.md`, `ai/CONSTRAINTS.md` (Autonomous: yes). Prototype:
  `ai/prototype/`.
- Tasks 1.1 to 1.5: scaffold, Tailwind + daisyUI, ESLint + Prettier, config,
  SQLite + Drizzle. Notes: `ai/herd/` records › Result; git log.
- Task 1.6: `Dockerfile` (node:26-slim, multi-stage), `.dockerignore`,
  `README.md`. better-sqlite3 has no prebuilt binary for Node 26, so the
  build stage installs python3, make, g++. Verified in Docker: GET / = 200,
  `/data/app.db` created. Image 650MB.
- Task 2.1 (c2dbe64): `showoff` theme in `global.css` (matches prototype),
  `BaseLayout.astro`. Astro 7.4 Fonts API is stable: `fonts` config with
  `fontProviders.google()`. Font vars are `--astro-font-body` /
  `--astro-font-display` (the plan's `--font-display` would loop in
  `@theme`); Tailwind `font-sans` / `font-display` map to them. Build passes
  with 2 daisyUI "Invalid empty selector" warnings (not looked into).
  Browser font check not done; build does download the .woff2 files.

## Decisions

- Stack, anonymity rule, image rules: CONSTRAINTS. Admin creates accounts.
- Look: light only, dock on phone, top nav on desktop; theme `showoff`.
- Deadline: live by Friday 2026-11-20. PRD priority 1 features first.
- UI: atomic components on daisyUI; `docs/components.md` + dev `/styleguide`.
- `DATA_DIR` env (`./data` dev, `/data` Docker); migrations run on app start.
- Git: merge into local `develop`. Ranges use `~`. Prettier defaults.
  `@types/better-sqlite3@~9.6` (no 13.x types exist).

## Ruled out

- Sveltia CMS: Git-host login only, not admin-made accounts.
- Static-only Astro: votes and reactions need a server and database.
- TypeScript 7: not supported by @astrojs/check or typescript-eslint yet.
- Postgres/MySQL: too much for 20 users; SQLite on a volume is enough.
- Per-ballot vote rows: break the anonymity rule.
- Alpine.js in the app: CONSTRAINTS allows only small `<script>` blocks.
- Wrapper components for plain daisyUI classes (e.g. `Button`): no gain.
- Running `git-local-merge --help`: it has no help and does a real merge.
- `@astrojs/tailwind`: deprecated for Tailwind 4; use `@tailwindcss/vite`.
- drizzle-orm / drizzle-kit 1.0 release candidates: not stable.

## Next

1. `/herd do task 2.2 of project-setup` (then 2.3 to 2.5).
2. `/feature-planner` for "Accounts & admin". Astro session/checkOrigin
   notes: git history of this file (commit 05bf583).

## Open questions (need user OK)

- Add `@eslint/js`? Add `.claude` to `.prettierignore`? (`npm run lint`
  fails on Prettier for `.claude/settings.local.json` until then.)
- `npm audit` (10-14 moderate) not reviewed; no `audit fix --force`.
- Push `develop`? When to bring `main` up to date?
- Team timezone (default UTC): PRD › Prototype decisions.
- Blockers: none. Herd workers stop on permission prompts; user answers.
