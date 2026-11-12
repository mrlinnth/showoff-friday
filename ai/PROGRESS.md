# Progress

Updated: 2026-11-12

## Current

- Feature: project-setup (built with `/herd`, one task at a time)
- Task: 2.3 done; next is 2.4 (Organisms and app layouts) in
  `ai/plans/project-setup/02-ui-library.md` (no `[DONE]` markers)
- Branch: `feature-task-2-3-molecules` (2 commits ahead of `develop`, not
  merged). Asked user: local merge to `develop` (recommended), PR, or leave.
  No answer yet. `develop` not pushed; `main` is behind (Task 1.1 only).

## Done

- Kickoff: `ai/PRD.md`, `ai/CONSTRAINTS.md` (Autonomous: yes). Prototype:
  `ai/prototype/`.
- Tasks 1.1 to 1.6: scaffold, Tailwind + daisyUI, ESLint + Prettier, config,
  SQLite + Drizzle, Docker. Notes: `ai/herd/` records › Result; git log.
- Task 2.1 (c2dbe64): theme, fonts, `BaseLayout`. Open: 2 daisyUI "Invalid
  empty selector" build warnings; fonts not checked in a browser.
- Task 2.2 (a87f6fb, on `develop`): `src/components/types.ts` + 5 atoms.
  Record: `ai/herd/2026-11-12-task-2-2-atoms.md`.
- Task 2.3 (d6bc7ea, on feature branch): 5 molecules in
  `src/components/molecules/`. Record:
  `ai/herd/2026-11-12-task-2-3-molecules.md` (Result lists 2 minor open
  ProjectRow issues). Lint, check, build pass.

## Decisions

- Stack, anonymity rule, image rules: CONSTRAINTS. Admin creates accounts.
- Look: light only, dock on phone, top nav on desktop; theme `showoff`.
- Deadline: live by Friday 2026-11-20. PRD priority 1 features first.
- UI: atomic components on daisyUI; `docs/components.md` + dev `/styleguide`.
- `DATA_DIR` env (`./data` dev, `/data` Docker); migrations run on app start.
- Git: merge into local `develop`. Ranges use `~`. Prettier defaults.
  `@types/better-sqlite3@~9.6` (no 13.x types exist).
- `~/refs` has no daisyUI docs; workers check `node_modules/daisyui`.
- `git-workflow-start` types: feature, fix, refactor, chore, docs.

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
- Google Fonts `<link>` tags: Astro 7.4 Fonts API is stable.
- Astro font var `--font-display`: loops in Tailwind `@theme`.

## Next

1. Get the user's answer on the task 2.3 branch; if local merge, run
   `git-local-merge`.
2. `/herd do task 2.4 of project-setup` (then 2.5).
3. `/feature-planner` for "Accounts & admin". Astro session/checkOrigin
   notes: git history of this file (commit 05bf583).

## Open questions (need user OK)

- Task 2.3 branch: merge, PR, or leave?
- Add `@eslint/js`?
- `npm audit` (10-14 moderate) not reviewed; no `audit fix --force`.
- Push `develop`? When to bring `main` up to date?
- Team timezone (default UTC): PRD › Prototype decisions.
- Blockers: none. Herd workers stop on permission prompts; user answers.
