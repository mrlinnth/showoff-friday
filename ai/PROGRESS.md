# Progress

Updated: 2026-11-12

## Current

- Feature: accounts-admin (`ai/plans/accounts-admin/`). Task 1.1 done
  (4b7208f, merged into local `develop`). Next: Task 1.2 in `01-auth.md`.
- Branch: `develop`, not pushed; `main` is behind (Task 1.1 of project-setup only).

## Done

- Kickoff: `ai/PRD.md`, `ai/CONSTRAINTS.md` (Autonomous: yes); `ai/prototype/`.
- project-setup: all tasks. Notes: `ai/herd/` records, git log.
- accounts-admin 1.1: users table (migration `drizzle/0000_*`),
  `src/lib/passwords.ts`, `src/lib/users.ts`, `scripts/create-admin.ts`,
  Dockerfile, README "First admin". Record:
  `ai/herd/2026-11-12-accounts-task-1-1-users.md`.

## Open

- daisyUI "Invalid empty selector" warning (2.1, not seen lately).
- 2 minor ProjectRow issues (`ai/herd/2026-11-12-task-2-3-molecules.md`).
- FormField ids come from `name`: the same name twice on a page clashes.
- Emoji not checked in a browser (test browser has no emoji font).
- Form POST through the Caddy proxy may hit `checkOrigin` 403 (test in 1.2).
- create-admin not run inside Docker yet (image not built). `sqlite3` CLI is
  not installed: check the DB with better-sqlite3.

## Decisions

- Stack, anonymity rule, image rules: CONSTRAINTS. Admin creates accounts.
- Light theme `showoff`, dock on phone. Live by Fri 2026-11-20; priority 1 first.
- UI: atomic components on daisyUI; read `docs/components.md` before a screen;
  new shared components go there and on `/styleguide` (CONSTRAINTS).
- `DATA_DIR` env (`./data` dev, `/data` Docker); migrations run on app start.
- Git: merge into local `develop`. Ranges use `~`. Prettier defaults.
  `@types/better-sqlite3@~9.6` (no 13.x types exist).
- No daisyUI docs in `~/refs`: check `node_modules/daisyui`. Branch types:
  feature, fix, refactor, chore, docs.
- `qa-report js` skips `astro check`: name `npm run check` as a targeted test
  in herd worker tasks. `hc` worker names must not look like ids (`t24`).
- Accounts: per-user `session_version` ends sessions; `checkOrigin` default
  true (verified in Astro 7.4.11); create-admin runs as plain Node 26 `.ts`.
- Files the CLI imports (`config.ts`, `constants.ts`, `passwords.ts`,
  `db/schema.ts`) use `.ts` import paths; keep them free of extension-less
  imports. `toNavUser` returns `SessionUser` (NavUser + email, role).
- Browser width checks: Chrome tool can't resize; use a same-origin iframe.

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

## Next

1. `/herd do next`: Task 1.2 of accounts-admin (sessions, middleware, login,
   logout), then 02-settings-and-admin Tasks 2.1-2.4.

## Open questions (need user OK)

- Add `@eslint/js`? `npm audit` (10-14 moderate) not reviewed. Push
  `develop` / update `main`? Team timezone (default UTC). Blockers: none.
