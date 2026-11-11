# Progress

Updated: 2026-11-11

## Current

- Feature: project-setup (built with `/herd`, one task at a time)
- Task: 1.4 done; next is Task 1.5 (database plumbing)
- Branch: `develop` at 05f20ea (not pushed). `main` is behind (Task 1.1 only).
- Active plan file: `ai/plans/project-setup/01-scaffold.md` (checkboxes not
  ticked; herd records in `ai/herd/2026-11-11-task-1-*.md`)

## Done

- Kickoff: `ai/PRD.md`, `ai/CONSTRAINTS.md` (Autonomous: yes). Prototype:
  `ai/prototype/`. Plan: `ai/plans/project-setup/` (6 + 5 tasks).
- Tasks 1.1 (Astro scaffold), 1.2 (Tailwind + daisyUI), 1.3 (ESLint 10 +
  typescript-eslint strictTypeChecked for `.ts`, eslint-plugin-astro,
  Prettier + astro plugin; `lint` and `format` scripts). Versions and notes:
  each `ai/herd/` record › Result. lint, check, build pass.
- Task 1.4 (T1, no herd record): `src/lib/config.ts` (`DATA_DIR`,
  `TEAM_TIMEZONE` from `process.env`), `src/lib/constants.ts`
  (`EDITION_PHASES`, `NAV_ITEMS` with string icon names, `ROUTES`). Added
  dev dep `@types/node@~26.6` (plan missed it; lint/check need it;
  approved under Autonomous mode). lint and check pass.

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

## Next

1. `/herd do task 1.5 of project-setup` (then 1.6, then 2.1 to 2.5).
   1.5 adds dependencies: check versions on npm before the worker starts.
2. `/feature-planner` for "Accounts & admin". Astro session/checkOrigin notes:
   git history of this file (commit 05bf583).

## Open questions

- Add `@eslint/js` for `js.configs.recommended`? Needs user OK.
- `npm audit` warnings (after Tasks 1.3 and 1.4): not reviewed. Don't run
  `npm audit fix --force` without user OK.
- Push `develop`? When to bring `main` up to date?
- Friday cycle and team timezone (default UTC): PRD › Prototype decisions.
- Astro 7.4 Fonts API stable? Task 2.1 checks; fallback Google Fonts links.

## Blockers

- None. Herd workers stop on permission prompts; the user answers them.
