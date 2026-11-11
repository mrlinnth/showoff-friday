# Progress
Updated: 2026-11-11

## Current
- Feature: none started (prototype done, waiting for developer review)
- Task: none
- Branch: main (last commit e2f43aa, prototype; not pushed)
- Active plan file: none yet (`ai/plans/` is empty)

## Done
- Kickoff: `ai/PRD.md`, `ai/CONSTRAINTS.md`. Autonomous mode: yes.
- Prototype: `ai/prototype/index.html` + `ai/prototype/blueprint.md`, all
  screens filled. Open a screen with `index.html#<page>` or
  `#friday/<waiting|open|closed>`. Guesses made: blueprint › Assumptions
  and PRD › Prototype decisions.

## Decisions
- Stack: CONSTRAINTS › Stack (Astro 7.4 server + @astrojs/node 11.1,
  SQLite/better-sqlite3 + Drizzle, Tailwind 4.3 + daisyUI 5.7, Node 26,
  one Docker container on Dokploy with `/data` volume).
- Login like quest-board: admin creates accounts, no self-registration.
- Anonymity rule, image rules: CONSTRAINTS.
- Look: clean and friendly, light only, bottom dock on phone, top nav on
  desktop; custom daisyUI theme `showoff` (colours in blueprint › Theme).
- Prototype first, then feature-planner (developer asked, 2026-11-11).
- Deadline: live by Friday 2026-11-20. PRD priority 1 features first.
- Prototype approved by developer (2026-11-11).
- UI: atomic design (atoms, molecules, organisms) as our own Astro
  component library on top of daisyUI, with a reference that developers
  and agents check before building screens (developer asked, 2026-11-11).
  Plan it with project setup, before "Accounts & admin". Starting list:
  blueprint › Shared Components.

## Ruled out
- Sveltia CMS: Git-host login only, not admin-made accounts; dropped by developer.
- Static-only Astro: votes and reactions need a server and database.
- TypeScript 7: not supported by @astrojs/check or typescript-eslint yet.
- Postgres/MySQL: too much for 20 users; SQLite on a volume is enough.
- Per-ballot vote rows: break the anonymity rule.

## Notes for feature-planner (Astro docs check, 2026-11-11)
- Sessions: `session.driver` via `sessionDrivers` from `astro/config`; Node
  adapter sets a default driver. Not confirmed: fs driver directory option,
  cookie options. Check docs.astro.build/en/reference/session-driver-reference/
- Actions: `accept: 'form'`, `<form method="POST" action={actions.x}>`,
  `Astro.getActionResult()`. `context.session` in handlers not confirmed.
- `security.checkOrigin` default in Astro 7: not confirmed.
- Ending a user's sessions (reset, deactivate): fs store can't list sessions
  by user; plan a per-user session version checked in middleware.

## Next
1. `/feature-planner` for "Project setup + UI component library" (Astro,
   daisyUI, Drizzle, lint/check/build scripts, Dockerfile, atomic
   components and their reference).
2. `/task-runner` to build it.
3. `/feature-planner` for "Accounts & admin", then `/task-runner`.

## Open questions (confirm in feature-planner)
- Friday cycle: post Sat–Thu, reveal Friday, voting closes end of Sunday.
- Team timezone (default UTC). Prototype guesses in PRD › Prototype decisions.

## Blockers
- None.
