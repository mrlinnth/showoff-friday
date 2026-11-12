# Herd: accounts-admin Task 1.1 (users table, passwords, create-admin CLI)

## Request

Build Task 1.1 of `ai/plans/accounts-admin/01-auth.md`.

## Decisions

- The task spec in `ai/plans/accounts-admin/01-auth.md` › Task 1.1 and
  `ai/plans/accounts-admin/requirements.md` (Data model, First admin,
  Business rules) are the source of truth.
- Reuse, do not redefine: `NavUser` / `PersonSummary` in
  `src/components/types.ts`, the existing `DATA_DIR` handling in
  `src/lib/config.ts`, the migration runner in `src/lib/db/index.ts` (the CLI
  copies its migrate call, with its own better-sqlite3 connection and `.ts`
  imports, as the spec says).
- Role labels and guide text, and the 12 avatar emoji, come from
  `ai/prototype/index.html` (search for the role guide and the Avatar picker).
- `checkPasswordRule` uses `PASSWORD_MIN_LENGTH` (10) and
  `PASSWORD_MAX_LENGTH` (200) from config. Messages in plain English, e.g.
  "Use at least 10 characters."
- `verifyDummy()` verifies against a fixed dummy hash computed once (lazy,
  module level), and always returns false.
- `normalizeEmail` = trim + lowercase. `createUser` stores the normalized
  email and the trimmed name.
- Check the `@node-rs/argon2` 2.2 API in `node_modules` after install (default
  algorithm, option names). Do not guess.

## Ruled out

- Importing `src/lib/db/index.ts` from the CLI: its extension-less imports do
  not resolve under plain Node (from the plan).
- tsx or ts-node for the CLI: Node 26 strips types natively; no new package.

## Assumptions

- Autonomous mode (CONSTRAINTS): no interview or approval wait.
- The CLI reads `DATA_DIR` from the environment the same way `config.ts`
  does (default `./data`).

## Phase 1: Users table, passwords, create-admin CLI [DONE]

Worker: sonnet

Steps:

1. Read `ai/CONSTRAINTS.md`, `ai/plans/accounts-admin/01-auth.md` (Task 1.1
   only), `ai/plans/accounts-admin/requirements.md`, `src/lib/config.ts`,
   `src/lib/constants.ts`, `src/lib/db/index.ts`, `src/lib/db/schema.ts`,
   `src/components/types.ts`, `Dockerfile`, `package.json`, `README.md`.
2. Do every subtask of Task 1.1, following the Decisions above.
3. Do not start Task 1.2. Do not edit files outside Task 1.1 › Key Files.
   The only new package is `@node-rs/argon2@~2.2`.
4. Do not commit. Do not tick the checkboxes in the plan file.

Done criteria:

- All Key Files of Task 1.1 exist or are updated; every subtask is met.
- One new migration in `drizzle/` that only adds `users`.
- No `any`; exported types for `ROLES` and `AVATAR_EMOJI`.

Tests:

- `npm run lint && npm run check && npm run build`; all pass.
- With an empty temp `DATA_DIR` (in a scratch folder, not `./data`):
  `create-admin` creates the admin (check with `sqlite3`); a second run with
  the same email fails with a clear message. Pipe the password on stdin if
  the prompt allows it, else report how you tested.

## Result

- Phase 1: users table + migration 0000, passwords.ts, users.ts,
  create-admin CLI, Dockerfile, README. Lint, check, build pass; CLI tested in
  a scratch DATA_DIR (short password rejected, admin created, duplicate email
  refused). Notes: schema.ts and passwords.ts use `.ts` imports for the CLI;
  `sqlite3` CLI is not installed (checked with better-sqlite3); Docker image
  not built.
