# Progress

Updated: 2026-11-12

## Current

- Feature: project-setup is done (Tasks 1.1-1.6, 2.1-2.5).
- Next feature, not started: "Accounts & admin" in `ai/plans/accounts-admin/`
  (a497e27). Assumptions and Ruled out: its `requirements.md`.
- Branch: `develop`, not pushed; `main` is behind (Task 1.1 only).

## Done

- Kickoff: `ai/PRD.md`, `ai/CONSTRAINTS.md` (Autonomous: yes); `ai/prototype/`.
- project-setup: all tasks. Notes: `ai/herd/` records, git log. 2.5 (c10a08d):
  `docs/components.md` + dev-only `/styleguide` (404 in prod).
- Browser check of `/styleguide` at 375px and 1280px passed (no side scroll,
  dock only on phone, nav links at 1280, modal is a bottom sheet on phone).
- Dev server reachable at test.hiyan.xyz via Caddy (`server.allowedHosts`, 896a3d5).

## Open

- daisyUI "Invalid empty selector" warning (2.1, not seen lately).
- 2 minor ProjectRow issues (`ai/herd/2026-11-12-task-2-3-molecules.md`).
- FormField ids come from `name`: the same name twice on a page clashes.
- Emoji not checked in a browser (test browser has no emoji font).
- Form POST through the Caddy proxy may hit `checkOrigin` 403 (not tested;
  will show up with login in accounts-admin).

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

## Next

1. Build accounts-admin: 01-auth Tasks 1.1-1.2, then 02-settings-and-admin
   Tasks 2.1-2.4 (`/herd do task 1.1 of accounts-admin`).

## Open questions (need user OK)

- Add `@eslint/js`? `npm audit` (10-14 moderate) not reviewed. Push
  `develop` / update `main`? Team timezone (default UTC). Blockers: none.
