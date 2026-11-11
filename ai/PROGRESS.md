# Progress
Updated: 2026-11-11

## Current
- Feature: project-setup (planned, not started)
- Task: none yet; next is Task 1.1
- Branch: main (last commit 45e1a19; not pushed)
- Active plan file: `ai/plans/project-setup/01-scaffold.md`

## Done
- Kickoff: `ai/PRD.md`, `ai/CONSTRAINTS.md`. Autonomous mode: yes.
- Prototype: `ai/prototype/index.html` + `blueprint.md`, approved. Open a
  screen with `index.html#<page>` or `#friday/<waiting|open|closed>`.
- Plan for project-setup: `ai/plans/project-setup/` (requirements,
  `01-scaffold.md` 6 tasks, `02-ui-library.md` 5 tasks). Guesses:
  requirements › Assumptions.

## Decisions
- Stack: CONSTRAINTS › Stack (Astro 7.4 + @astrojs/node 11.1, SQLite +
  Drizzle, Tailwind 4.3 + daisyUI 5.7, Node 26, Docker on Dokploy, `/data`).
- Login like quest-board: admin creates accounts, no self-registration.
- Anonymity rule, image rules: CONSTRAINTS.
- Look: light only, dock on phone, top nav on desktop; theme `showoff`.
- Deadline: live by Friday 2026-11-20. PRD priority 1 features first.
- UI: atomic component library on daisyUI; reference is `docs/components.md`
  (agents read it) plus dev-only `/styleguide` page. Details:
  project-setup requirements › Component library.
- `DATA_DIR` env (`./data` dev, `/data` Docker); migrations run on app start.

## Ruled out
- Sveltia CMS: Git-host login only, not admin-made accounts; dropped by developer.
- Static-only Astro: votes and reactions need a server and database.
- TypeScript 7: not supported by @astrojs/check or typescript-eslint yet.
- Postgres/MySQL: too much for 20 users; SQLite on a volume is enough.
- Per-ballot vote rows: break the anonymity rule.
- Alpine.js in the app: CONSTRAINTS allows only small `<script>` blocks.
- Wrapper components for plain daisyUI classes (e.g. `Button`): no gain.

## Notes for "Accounts & admin" planning (Astro docs check, 2026-11-11)
- Sessions: `session.driver` via `sessionDrivers` from `astro/config`; Node
  adapter sets a default. Not confirmed: fs driver directory, cookie options.
- Actions: `accept: 'form'`, `<form method="POST" action={actions.x}>`,
  `Astro.getActionResult()`. `context.session` in handlers not confirmed.
- `security.checkOrigin` default in Astro 7: not confirmed.
- Ending a user's sessions: plan a per-user session version in middleware.
- Auth middleware must also guard `/styleguide` (dev only) and `/logout`.

## Next
1. `/task-runner` to build project-setup, starting with Task 1.1.
2. `/feature-planner` for "Accounts & admin", then `/task-runner`.

## Open questions
- Friday cycle: post Sat–Thu, reveal Friday, voting closes end of Sunday.
- Team timezone (default UTC). Prototype guesses in PRD › Prototype decisions.
- Astro 7.4 Fonts API stable? Unconfirmed; Task 2.1 checks, falls back to
  Google Fonts links.

## Blockers
- None.
