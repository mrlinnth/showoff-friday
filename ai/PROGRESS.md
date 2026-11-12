# Progress

Updated: 2026-11-12

## Current

- Feature: accounts-admin (`ai/plans/accounts-admin/`). Phase 1 (`01-auth.md`,
  Tasks 1.1 and 1.2) done and merged into local `develop`. Next:
  `02-settings-and-admin.md` Task 2.1.
- Branch: `develop`, not pushed; `main` is behind (Task 1.1 of project-setup only).

## Done

- Kickoff: `ai/PRD.md`, `ai/CONSTRAINTS.md` (Autonomous: yes); `ai/prototype/`.
- project-setup: all tasks. Notes: `ai/herd/` records, git log.
- accounts-admin 1.1: users table, passwords, create-admin CLI. Record:
  `ai/herd/2026-11-12-accounts-task-1-1-users.md`.
- accounts-admin 1.2: sessions, middleware guard, login/logout actions, login
  and 403 pages (381685b). Curl checks passed on a scratch DATA_DIR. Record:
  `ai/herd/2026-11-12-accounts-task-1-2-login.md`.

## Open

- Browser check of login/logout not done (1.2). Dev server on 4321 stopped
  during the worker's tests (cause unknown); restart it first.
- Form POST through the Caddy proxy may hit `checkOrigin` 403: test in browser.
- BottomDock has no Log out entry: phone Log out belongs on Settings (2.x).
- daisyUI "Invalid empty selector" warning (2.1, not seen lately).
- 2 minor ProjectRow issues (`ai/herd/2026-11-12-task-2-3-molecules.md`).
- FormField ids come from `name`: the same name twice on a page clashes.
- Emoji not checked in a browser (test browser has no emoji font).
- create-admin not run inside Docker yet (image not built). `sqlite3` CLI is
  not installed: check the DB with better-sqlite3.

## Decisions

- Stack, anonymity rule, image rules: CONSTRAINTS. Admin creates accounts.
- Light theme `showoff`, dock on phone. Live by Fri 2026-11-20; priority 1 first.
- UI: atomic components on daisyUI; read `docs/components.md` before a screen;
  new shared components go there and on `/styleguide` (CONSTRAINTS).
- `DATA_DIR` env (`./data` dev, `/data` Docker); migrations run on app start.
- Git: merge into local `develop`. Ranges use `~`. Prettier defaults.
  `@types/better-sqlite3@~9.6`. Branch types: feature, fix, refactor, chore, docs.
- No daisyUI docs in `~/refs`: check `node_modules/daisyui`.
- Tests: name `npm run check` in herd worker tasks; final `test-runner` prompt
  asks for `qa-report js` plus `npm run check`. `hc` names must not look like ids.
- Accounts: per-user `session_version` ends sessions; `checkOrigin` default true;
  create-admin runs as plain Node 26 `.ts`; CLI-imported files use `.ts` paths.
- Sessions: driver via entrypoint `src/lib/session-driver.ts` (reads runtime
  DATA_DIR); cookie and ttl 30 days (`SESSION_SECONDS`). Logout runs in
  middleware (form actions run after middleware). Use `src/lib/auth.ts`
  (`bumpSessionVersion` returns the new version) for 2.x password changes.
- Browser width checks: Chrome tool can't resize; use a same-origin iframe.
- Herd workers hit the `Bash(rm *)` ask rule often; the user approves them.

## Ruled out

- Sveltia CMS (Git-host login only); static-only Astro (votes need a server).
- TypeScript 7: not supported by @astrojs/check or typescript-eslint yet.
- Postgres/MySQL: too much for 20 users; SQLite on a volume is enough.
- Per-ballot vote rows (break anonymity); Alpine.js (only `<script>` blocks).
- Wrapper components for plain daisyUI classes (e.g. `Button`): no gain.
- Running `git-local-merge --help`: it has no help and does a real merge.
- `@astrojs/tailwind` (deprecated); drizzle 1.0 release candidates (not stable).
- Google Fonts `<link>` tags (Fonts API is stable); font var
  `--font-display` (loops in Tailwind `@theme`).
- Sessions table to end sessions: fsLite store can't list per user.
- `vite.config.js` for allowed hosts: Astro's own `server.allowedHosts` does it.
- CLI importing `src/lib/db/index.ts`; tsx/ts-node (Node 26 strips types).
- `sessionDrivers.fsLite({ base })` in astro.config: options frozen at build.
- Login rate limiting or lockout: out of scope (requirements).

## Next

1. Restart dev server; browser check of login, wrong password, logout (also
   through the Caddy domain for `checkOrigin`).
2. `/herd do next`: 02-settings-and-admin Tasks 2.1-2.4.

## Open questions (need user OK)

- Add `@eslint/js`? `npm audit` (10-14 moderate) not reviewed. Push
  `develop` / update `main`? Team timezone (default UTC). Blockers: none.
