# Progress

Updated: 2026-11-11

## Current

- Feature: project-setup (in progress, built with `/herd`, one task at a time)
- Task: 1.1 done; next is Task 1.2 (Tailwind 4 and daisyUI 5)
- Branch: main at c2b15a3 (not pushed). A local `develop` also exists at
  c2b15a3 (made by mistake by `git-local-merge`); ask the user whether to keep it.
- Active plan file: `ai/plans/project-setup/01-scaffold.md`
  (checkboxes not ticked; Task 1.1 record: `ai/herd/2026-11-11-task-1-1-scaffold.md`)

## Done

- Kickoff: `ai/PRD.md`, `ai/CONSTRAINTS.md`. Autonomous mode: yes.
- Prototype: `ai/prototype/index.html` + `blueprint.md`, approved.
- Plan for project-setup: `ai/plans/project-setup/` (6 + 5 tasks).
- Task 1.1: Astro scaffold. astro 7.4.11, @astrojs/node 11.1.12,
  typescript 6.0.3, @astrojs/check 0.9.12. check, build, dev `/` 200 pass.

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
- Merge target: user asked to merge task branches into `main` locally.

## Ruled out

- Sveltia CMS: Git-host login only, not admin-made accounts; dropped by developer.
- Static-only Astro: votes and reactions need a server and database.
- TypeScript 7: not supported by @astrojs/check or typescript-eslint yet.
- Postgres/MySQL: too much for 20 users; SQLite on a volume is enough.
- Per-ballot vote rows: break the anonymity rule.
- Alpine.js in the app: CONSTRAINTS allows only small `<script>` blocks.
- Wrapper components for plain daisyUI classes (e.g. `Button`): no gain.
- Running `git-local-merge --help`: it has no help and does a real merge.

## Notes for "Accounts & admin" planning (Astro docs check, 2026-11-11)

- Sessions: `session.driver` via `sessionDrivers` from `astro/config`; not
  confirmed: fs driver directory, cookie options, `context.session` in actions.
- `security.checkOrigin` default in Astro 7: not confirmed.
- Plan a per-user session version in middleware; guard `/styleguide`, `/logout`.

## Next

1. `/herd do task 1.2 of project-setup` (then 1.3 to 1.6, then 2.1 to 2.5).
2. `/feature-planner` for "Accounts & admin".

## Open questions

- Keep or delete the local `develop` branch?
- Friday cycle and team timezone (default UTC): PRD › Prototype decisions.
- Astro 7.4 Fonts API stable? Task 2.1 checks; fallback Google Fonts links.
- No Astro docs in `~/refs`; workers wrote configs from the task spec.

## Blockers

- None. Herd workers stop on permission prompts; the user answers them.
