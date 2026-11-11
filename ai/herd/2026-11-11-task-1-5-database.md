# Herd: project-setup Task 1.5 (database plumbing)

## Request

Build Task 1.5 of `ai/plans/project-setup/01-scaffold.md`.

## Decisions

- The task spec in `ai/plans/project-setup/01-scaffold.md` › Task 1.5 is the
  source of truth.
- Versions (checked on npm 2026-11-11): `better-sqlite3@~13.1` (13.1.1),
  `drizzle-orm@~0.45` (0.45.4); dev: `drizzle-kit@~0.31` (0.31.11),
  `@types/better-sqlite3@~9.6` (9.6.0).
- `@types/better-sqlite3` has no 13.x release. 9.6.0 (2026-08) is the latest
  and is used with better-sqlite3 13. better-sqlite3 13 ships no own types.
- `DATA_DIR` comes from `src/lib/config.ts` (already an absolute path) in
  both `drizzle.config.ts` and `src/lib/db/index.ts`. Do not read
  `process.env.DATA_DIR` again.
- npm on the host, no Docker for development (CONSTRAINTS).

## Ruled out

- Postgres/MySQL: too much for 20 users (from `ai/PROGRESS.md`).
- drizzle-orm / drizzle-kit 1.0 release candidates: not stable; the spec pins
  0.45 / 0.31.

## Assumptions

- Autonomous mode (CONSTRAINTS): no interview or approval wait.
- `data/` is already in `.gitignore`.
- If `better-sqlite3` fails to install on Node 26 (no prebuilt binary and the
  native build fails), the worker stops and reports. It does not switch
  packages.
- `drizzle.config.ts` is covered by the existing tsconfig `include`, so
  type-aware lint rules apply to it. Fix lint errors in new files; do not
  turn rules off.

## Phase 1: Database plumbing [DONE]

Worker: sonnet

Steps:

1. Read `ai/CONSTRAINTS.md`, `src/lib/config.ts`, and
   `ai/plans/project-setup/01-scaffold.md` › Task 1.5 (only that task).
   Docs for tools live in `~/refs/<tool>` (index `~/refs/sources.txt`); grep
   there before the web. Check drizzle-kit 0.31 config docs (sqlite dialect,
   `dbCredentials.url`) and drizzle-orm 0.45 better-sqlite3 docs (`drizzle()`
   call signature, `migrate` from `drizzle-orm/better-sqlite3/migrator`). Do
   not guess options.
2. Install the packages in the versions from Decisions.
3. Do every subtask in Task 1.5. Files: `package.json`, `package-lock.json`
   (from npm), `drizzle.config.ts`, `src/lib/db/schema.ts`,
   `src/lib/db/index.ts`, `src/pages/index.astro`, and `astro.config.mjs`
   only if the build needs `vite.ssr.external`.
4. Do not start Task 1.6 or later. Do not add other packages or files. Do not
   create the `drizzle/` folder by hand.
5. Do not commit. Do not tick the checkboxes in the plan file.

Done criteria:

- `npm ls better-sqlite3 drizzle-orm drizzle-kit @types/better-sqlite3` shows
  the versions from Decisions with no errors.
- `src/lib/db/index.ts` creates `DATA_DIR`, sets the three pragmas, exports
  `db`, and runs migrations only when `drizzle/meta/_journal.json` exists.
- `db:generate` and `db:migrate` scripts exist.
- `src/pages/index.astro` touches `db` once, with a comment that Task 2.4
  removes it.

Tests:

- `npm run lint && npm run check && npm run build` passes.
- Start the dev server in the background, request `/`, then confirm
  `data/app.db` exists and journal mode is `wal` (one-line node script if no
  `sqlite3` CLI). Stop the dev server (`astro dev stop` works in Astro 7).
- `npm run db:generate` reports no schema changes and creates no migration
  files. If it creates a `drizzle/` folder with only empty meta, report it.

## Result

- Phase 1: better-sqlite3 13.1.1, drizzle-orm 0.45.4, drizzle-kit 0.31.11,
  @types/better-sqlite3 9.6.0. better-sqlite3 ships prebuilt binaries
  (`prebuilds/`, glibc and musl), so it loads on Node 26 without its install
  script. No `vite.ssr.external` needed. Dev: `/` returns 200,
  `data/app.db` is created in WAL mode. `db:generate` reports no changes but
  writes `drizzle/meta/_journal.json` with no entries; it is committed, so
  Task 1.6 can `COPY drizzle/` without an empty-folder workaround. Planner
  changed npm's `^` ranges for drizzle to `~0.45` / `~0.31`.
- `prettier --check .` fails on `.claude/settings.local.json` (git-ignored,
  not project code). Not fixed.
