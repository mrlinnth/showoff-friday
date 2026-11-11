# Progress
Updated: 2026-11-11

## Current
- Feature: none started (prototype done)
- Task: none
- Branch: main
- Active plan file: none yet (`ai/plans/` is empty)

## Done
- Project kickoff: `ai/PRD.md` and `ai/CONSTRAINTS.md` written and committed.
- Autonomous mode: yes (see CONSTRAINTS › Workflow).
- Prototype: `ai/prototype/index.html` + `blueprint.md`. All screens filled.
  Look: clean and friendly, light only, bottom dock on phone. Open a screen
  with `index.html#<page>` or `#friday/<waiting|open|closed>`. Assumptions:
  blueprint › Assumptions and PRD › Prototype decisions.

## Notes for feature-planner (Astro docs check, 2026-11-11)
- Sessions: `session.driver` uses the `sessionDrivers` helper from
  `astro/config`; the Node adapter sets a default driver. Not confirmed in
  docs: the fs driver's directory option and cookie options. Check
  https://docs.astro.build/en/reference/session-driver-reference/ when planning.
- Actions: `accept: 'form'`, `<form method="POST" action={actions.x}>`,
  `Astro.getActionResult()`. Docs show `context.locals` and `context.cookies`
  in handlers; `context.session` not confirmed.
- `security.checkOrigin` default in Astro 7: not confirmed; check the config
  reference.
- Ending a user's sessions (password reset, deactivation): the fs session
  store can't list sessions by user, so plan a per-user session version
  checked by middleware.

## Decisions
- Stack: Astro 7.4 (server output) + @astrojs/node 11.1 standalone, SQLite via
  better-sqlite3 13 + Drizzle, Tailwind 4.3 + daisyUI 5.7, Node 26, one Docker
  container on Dokploy with a `/data` volume. Details: CONSTRAINTS › Stack.
- Login like quest-board: admin creates accounts, no self-registration.
- Anonymity rule for votes and reactions: CONSTRAINTS › Anonymity rule.
- Images: browser shrinks to WebP ≤ 300 KB, server checks. CONSTRAINTS › Images.
- Deadline: live by Friday 2026-11-20. Build PRD priority 1 features first.

## Ruled out
- Sveltia CMS: Git-host login only, not admin-made accounts; dropped by developer.
- Static-only Astro: votes and reactions need a server and database.
- TypeScript 7: not supported by @astrojs/check or typescript-eslint yet.
- Postgres/MySQL: too much for 20 users; SQLite on a volume is enough.
- Per-ballot vote rows: break the anonymity rule.

## Next
1. Developer reviews the prototype; adjust screens if needed.
2. `/feature-planner` for "Accounts & admin" plus project setup (Astro,
   daisyUI, Drizzle, lint/check/build scripts, Dockerfile).
3. `/task-runner` to build it.

## Open questions (assumptions to confirm in feature-planner)
- Friday cycle: post Sat–Thu, reveal Friday, voting closes end of Sunday.
- Image limit 300 KB; team timezone (default UTC).
