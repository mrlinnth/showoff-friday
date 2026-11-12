# Progress

Updated: 2026-11-12

## Current

- Feature: project-setup (built with `/herd`, one task at a time)
- Task: 2.4 done; next is 2.5 (Component reference: docs and dev-only
  catalog) in `ai/plans/project-setup/02-ui-library.md` (no `[DONE]` markers)
- Branch: `develop` (Tasks 2.3 and 2.4 merged locally, 68e3e80). `develop`
  not pushed; `main` is behind (Task 1.1 only).

## Done

- Kickoff: `ai/PRD.md`, `ai/CONSTRAINTS.md` (Autonomous: yes). Prototype:
  `ai/prototype/`.
- Tasks 1.1 to 1.6: scaffold, Tailwind + daisyUI, ESLint + Prettier, config,
  SQLite + Drizzle, Docker. Notes: `ai/herd/` records › Result; git log.
- Task 2.1 (c2dbe64): theme, fonts, `BaseLayout`. Open: daisyUI "Invalid
  empty selector" build warning (did not appear in the last build); fonts not
  checked in a browser.
- Task 2.2 (a87f6fb): `src/components/types.ts` + 5 atoms.
- Task 2.3 (d6bc7ea): 5 molecules. Record:
  `ai/herd/2026-11-12-task-2-3-molecules.md` (2 minor open ProjectRow issues).
- Task 2.4 (68e3e80): 6 organisms, `AppLayout`, `AuthLayout`, `NavUser` type,
  `index.astro` on `AppLayout` with a sample user. Record:
  `ai/herd/2026-11-12-task-2-4-organisms.md`. Lint and build pass; `astro
  check` passed only in the worker's run. Open: no browser check at 375px
  and 1280px yet.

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
- `qa-report js` runs only eslint + build, not `astro check`: name
  `npm run check` as a targeted test in herd worker tasks.
- `hc` worker names must not look like ids (`t24` is rejected).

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

1. `/herd do task 2.5 of project-setup`.
2. Browser check of `/` at 375px and 1280px (dock, navbar, no side scroll).
3. Build "Accounts & admin": plans in `ai/plans/accounts-admin/`
   (01-auth: Tasks 1.1-1.2; 02-settings-and-admin: Tasks 2.1-2.4, needs
   project-setup 2.5 first). Planned 2026-11-12, autonomous; assumptions in
   its `requirements.md`.

## Open questions (need user OK)

- Add `@eslint/js`?
- `npm audit` (10-14 moderate) not reviewed; no `audit fix --force`.
- Push `develop`? When to bring `main` up to date?
- Team timezone (default UTC): PRD › Prototype decisions.
- `qa-report` output once asked test-runner to create a claude.ai doc; the
  user may want to check where that text comes from.
- Blockers: none. Herd workers stop on permission prompts; user answers.
