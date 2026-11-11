# Progress
Updated: 2026-11-11

## Current
- Feature: none started (kickoff done)
- Task: none
- Branch: main (one commit: d84cffc, kickoff docs)
- Active plan file: none yet (`ai/plans/` is empty)

## Done
- Project kickoff: `ai/PRD.md` and `ai/CONSTRAINTS.md` written and committed.
- Autonomous mode: yes (see CONSTRAINTS › Workflow).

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
1. Optional: `/prototype` to agree on the creative look.
2. `/feature-planner` for "Accounts & admin" plus project setup (Astro,
   daisyUI, Drizzle, lint/check/build scripts, Dockerfile).
3. `/task-runner` to build it.

## Open questions (assumptions to confirm in feature-planner)
- Friday cycle: post Sat–Thu, reveal Friday, voting closes end of Sunday.
- Image limit 300 KB; team timezone (default UTC).
