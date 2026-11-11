# Progress

Updated: 2026-11-11

## Current

- Feature: project-setup (built with `/herd`, one task at a time)
- Task: 1.6 done; next is Task 2.1 (plan `ai/plans/project-setup/`)
- Branch: `develop` (not pushed). `main` is behind (Task 1.1 only).
- Active plan file: `ai/plans/project-setup/01-scaffold.md` (no `[DONE]`
  markers used; herd records in `ai/herd/2026-11-11-task-1-*.md`)

## Done

- Kickoff: `ai/PRD.md`, `ai/CONSTRAINTS.md` (Autonomous: yes). Prototype:
  `ai/prototype/`. Plan: `ai/plans/project-setup/` (6 + 5 tasks).
- Tasks 1.1 to 1.3 (scaffold, Tailwind + daisyUI, ESLint + Prettier).
  Versions and notes: each `ai/herd/` record › Result.
- Task 1.4 (T1, no herd record): `src/lib/config.ts`, `src/lib/constants.ts`,
  dev dep `@types/node@~26.6`.
- Task 1.5: SQLite + Drizzle plumbing. Record:
  `ai/herd/2026-11-11-task-1-5-database.md` › Result.
  `drizzle/meta/_journal.json` (empty) is committed, so `COPY drizzle/`
  works. lint (eslint), check, build pass.
- Task 1.6 (T1, no herd record): `Dockerfile` (node:26-slim, multi-stage),
  `.dockerignore`, `README.md`. better-sqlite3 has NO prebuilt binary for
  Node 26 in Docker, so the build stage installs python3, make, g++ (run
  stage has none). Verified: build OK, GET / = 200, `/data/app.db` created
  and owned by `node`. Image is 650MB.

## Decisions

- Stack: CONSTRAINTS › Stack. Login: admin creates accounts, no self-signup.
- Anonymity rule, image rules: CONSTRAINTS.
- Look: light only, dock on phone, top nav on desktop; theme `showoff`.
- Deadline: live by Friday 2026-11-20. PRD priority 1 features first.
- UI: atomic component library on daisyUI; `docs/components.md` plus dev-only
  `/styleguide`.
- `DATA_DIR` env (`./data` dev, `/data` Docker); migrations run on app start.
- Git: merge task branches into local `develop` (user, 2026-11-11).
- Prettier defaults (double quotes); no quote override.
- Version ranges use `~` (npm saves `^`; fix after install).
- `@types/better-sqlite3@~9.6` with better-sqlite3 13 (no 13.x types exist).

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

1. `/herd do task 2.1 of project-setup` (then 2.2 to 2.5).
2. `/feature-planner` for "Accounts & admin". Astro session/checkOrigin notes:
   git history of this file (commit 05bf583).

## Open questions

- Add `@eslint/js` for `js.configs.recommended`? Needs user OK.
- `npm audit` warnings (10-14 moderate): not reviewed. Don't run
  `npm audit fix --force` without user OK.
- `prettier --check .` fails on `.claude/settings.local.json` (git-ignored).
  Add `.claude` to `.prettierignore`? Needs user OK.
- npm install-scripts not approved for better-sqlite3 and esbuild; both work.
- Push `develop`? When to bring `main` up to date?
- Friday cycle and team timezone (default UTC): PRD › Prototype decisions.
- Astro 7.4 Fonts API stable? Task 2.1 checks; fallback Google Fonts links.

## Blockers

- None. Herd workers stop on permission prompts; the user answers them.
