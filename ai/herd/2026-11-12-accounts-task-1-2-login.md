# Herd: accounts-admin Task 1.2 (sessions, middleware, login, logout)

## Request

Build Task 1.2 of `ai/plans/accounts-admin/01-auth.md`.

## Decisions

- The task spec in `ai/plans/accounts-admin/01-auth.md` › Task 1.2 and
  `ai/plans/accounts-admin/requirements.md` (Sessions, Login, Security
  sections) are the source of truth.
- Reuse, do not redefine: `SESSIONS_DIR` from `src/lib/config.ts`;
  user lookup, `toNavUser` / `SessionUser` from `src/lib/users.ts`;
  `verifyPassword` / `verifyDummy` / `normalizeEmail` from
  `src/lib/passwords.ts` and `src/lib/users.ts` (check which file has which);
  `AuthLayout`, `AppLayout`, `FormField`, `EmptyState`, `TopNav` from
  `src/layouts` and `src/components` (read `docs/components.md` first).
- Session config: check in `node_modules/astro` whether the `session.driver`
  options are evaluated at build time or at server start. The base folder
  must come from the runtime `DATA_DIR`. If the config is frozen at build,
  pick a runtime approach and write down why in the report.
- Cookie: `httpOnly`, `sameSite: "lax"`, `secure` only in production,
  `ttl` 30 days. Leave `security.checkOrigin` at its default (true).
- Login error text: "Those details don't match an account." for wrong
  password, unknown email, and inactive account alike. Unknown email still
  runs `verifyDummy()`.
- Do not log request bodies of login or logout.
- Logout is POST only (a form posting to the `auth.logout` action).
- Check Astro 7.4 APIs (actions, sessions, middleware, `App.SessionData`) in
  `node_modules/astro` types. Do not guess.

## Ruled out

- A sessions table in SQLite: the fsLite store cannot list per user;
  `session_version` ends sessions (from requirements).
- Login rate limiting or lockout: out of scope (requirements).
- `vite.config.js` for allowed hosts: Astro's `server.allowedHosts` does it.

## Assumptions

- Autonomous mode (CONSTRAINTS): no interview or approval wait.
- `/styleguide` is also guarded (login needed). That is fine.
- The worker tests the login flow with `curl` (cookie jar, `Origin` header);
  the planner does the browser check.

## Phase 1: Sessions, middleware, login and logout [DONE]

Worker: sonnet

Steps:

1. Read `ai/CONSTRAINTS.md`, `ai/plans/accounts-admin/01-auth.md` (Task 1.2
   only), `ai/plans/accounts-admin/requirements.md`, `docs/components.md`,
   `astro.config.mjs`, `src/env.d.ts`, `src/lib/config.ts`,
   `src/lib/users.ts`, `src/lib/passwords.ts`, `src/lib/db/index.ts`,
   `src/layouts/*.astro`, `src/pages/index.astro`,
   `src/components/organisms/TopNav.astro`, and the Login screen in
   `ai/prototype/index.html`.
2. Do every subtask of Task 1.2, following the Decisions above.
3. Do not start Task 2.x. Edit only Task 1.2 › Key Files, plus a shared
   component only if the logout form needs it (say so in the report).
   No new packages.
4. Do not commit. Do not tick the checkboxes in the plan file.

Done criteria:

- All Key Files of Task 1.2 exist or are updated; every subtask is met.
- No `any`. Sessions store only `{ userId, sessionVersion }`.
- Stale sessions (missing user, inactive, version mismatch) are destroyed.

Tests:

- `npm run lint && npm run check && npm run build`; all pass.
- With `npm run dev` and a scratch `DATA_DIR` (not `./data`), admin made by
  the create-admin CLI (stop the server with `astro dev stop` after):
  - `curl -sI localhost:4321/` → redirect to `/login`
  - login with curl (cookie jar, `Origin` header) → `/` returns 200 with the
    admin's name
  - wrong password and unknown email give the same error text
  - set `active = 0` with better-sqlite3 → next `/` redirects to `/login`
  - logout POST → `/` redirects again
  - a non-admin (create one with `createUser` in a one-off script) gets 403
    on `/admin/anything`
  Report which checks passed and how.

## Result

- Phase 1: sessions (fsLite), auth helpers, middleware guard, login/logout
  actions, login and 403 pages, real user in index and TopNav. Lint, check,
  build pass; curl checks pass on a scratch DATA_DIR (guest redirect, login,
  same error for wrong password and unknown email, inactive user, version
  bump, member 403, logout, foreign Origin 403, cookie Max-Age 30 days).
  Deviations: `src/lib/session-driver.ts` (Astro freezes driver options at
  build, so the driver reads runtime DATA_DIR); logout runs in middleware
  (Astro runs form actions after middleware). Not done: browser check;
  BottomDock has no Log out (Settings task).
