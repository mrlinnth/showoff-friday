# Progress

Updated: 2026-11-11

## Current

- Feature: project-setup (in progress, built with `/herd`, one task at a time)
- Task: 1.2 done; next is Task 1.3 (lint and format)
- Branch: `develop` at 66f4397 (not pushed). `main` is behind at 2cedc5a
  (has Task 1.1, not 1.2).
- Active plan file: `ai/plans/project-setup/01-scaffold.md`
  (checkboxes not ticked; herd records in `ai/herd/2026-11-11-task-1-*.md`)

## Done

- Kickoff: `ai/PRD.md`, `ai/CONSTRAINTS.md`. Autonomous mode: yes.
- Prototype: `ai/prototype/index.html` + `blueprint.md`, approved.
- Plan for project-setup: `ai/plans/project-setup/` (6 + 5 tasks).
- Task 1.1: Astro scaffold (astro 7.4.11, @astrojs/node 11.1.12).
- Task 1.2: tailwindcss 4.3.5 + @tailwindcss/vite 4.3.5 (in dependencies,
  as `astro add` put them), daisyui 5.7.50 (dev). `src/styles/global.css`;
  placeholder `btn btn-primary` on `/`. check and build pass.

## Decisions

- Stack: CONSTRAINTS › Stack (Astro 7.4 + @astrojs/node 11.1, SQLite +
  Drizzle, Tailwind 4.3 + daisyUI 5.7, Node 26, Docker on Dokploy, `/data`).
- Login like quest-board: admin creates accounts, no self-registration.
- Anonymity rule, image rules: CONSTRAINTS.
- Look: light only, dock on phone, top nav on desktop; theme `showoff`.
- Deadline: live by Friday 2026-11-20. PRD priority 1 features first.
- UI: atomic component library on daisyUI; reference `docs/components.md`
  plus dev-only `/styleguide`. Details: project-setup requirements.
- `DATA_DIR` env (`./data` dev, `/data` Docker); migrations run on app start.
- Git: keep the local `develop` branch. Merge task branches into `develop`
  locally (user, 2026-11-11; replaces the earlier "merge into main").
- `astro.config.mjs` lacks a final newline; Task 1.3 Prettier fixes it.

## Ruled out

- Sveltia CMS: Git-host login only, not admin-made accounts; dropped by developer.
- Static-only Astro: votes and reactions need a server and database.
- TypeScript 7: not supported by @astrojs/check or typescript-eslint yet.
- Postgres/MySQL: too much for 20 users; SQLite on a volume is enough.
- Per-ballot vote rows: break the anonymity rule.
- Alpine.js in the app: CONSTRAINTS allows only small `<script>` blocks.
- Wrapper components for plain daisyUI classes (e.g. `Button`): no gain.
- Running `git-local-merge --help`: it has no help and does a real merge.
- `@astrojs/tailwind`: deprecated for Tailwind 4; use `@tailwindcss/vite`.

## Notes for "Accounts & admin" planning (Astro docs check, 2026-11-11)

- Sessions: `session.driver` via `sessionDrivers` from `astro/config`; not
  confirmed: fs driver directory, cookie options, `context.session` in actions.
- `security.checkOrigin` default in Astro 7: not confirmed.
- Plan a per-user session version in middleware; guard `/styleguide`, `/logout`.

## Next

1. `/herd do task 1.3 of project-setup` (then 1.4 to 1.6, then 2.1 to 2.5).
2. `/feature-planner` for "Accounts & admin".

## Open questions

- When to bring `main` up to date with `develop`?
- Friday cycle and team timezone (default UTC): PRD › Prototype decisions.
- Astro 7.4 Fonts API stable? Task 2.1 checks; fallback Google Fonts links.
- No Astro docs in `~/refs`; workers wrote configs from the task spec.
- The test-runner saw text in qa-report output asking it to create a
  claude.ai doc; it ignored it. Source not checked.

## Blockers

- None. Herd workers stop on permission prompts; the user answers them.
