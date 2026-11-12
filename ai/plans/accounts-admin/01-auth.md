# Phase 1: Users, sessions, and login

Requirements: `ai/plans/accounts-admin/requirements.md`.
Depends on: project-setup (all tasks). Task 2.5 of project-setup
(`docs/components.md`, `/styleguide`) must be done before Phase 2 of this plan.

---

## Task 1.1: Users table, password helpers, and create-admin CLI [DONE]

### Subtasks
- [ ] Install `@node-rs/argon2@~2.2` (approved in CONSTRAINTS).
- [ ] Add `ROLES` (member, admin; label and role guide text from the
      prototype) and `AVATAR_EMOJI` (the prototype's 12 emoji) to
      `src/lib/constants.ts`, as `as const` values with exported types.
- [ ] Add `PASSWORD_MIN_LENGTH`, `PASSWORD_MAX_LENGTH` (200), `SESSIONS_DIR`,
      `UPLOADS_DIR`, `IMAGE_MAX_BYTES`, `IMAGE_MAX_SIDE` to
      `src/lib/config.ts`.
- [ ] Add the `users` table to `src/lib/db/schema.ts` (columns in
      requirements › Data model) and export `User = typeof users.$inferSelect`.
- [ ] Run `npm run db:generate` and commit the new migration in `drizzle/`.
- [ ] Create `src/lib/passwords.ts`: `hashPassword`, `verifyPassword`
      (argon2id), `checkPasswordRule(pw): string | null` (returns the error
      text or null), and `verifyDummy()` for the unknown-email timing case.
- [ ] Create `src/lib/users.ts` with plain functions: `normalizeEmail`,
      `findUserByEmail`, `findUserById`, `createUser`, `toNavUser(user)`
      (maps a row to `NavUser` + email/role). Keep it small; admin and
      settings functions come in later tasks.
- [ ] Create `scripts/create-admin.ts`: parse `--email` and `--name`
      (`node:util` `parseArgs`), prompt twice for a hidden password
      (`node:readline`), check the rule, run migrations, create an active admin,
      fail clearly if the email exists. Import project files with explicit
      `.ts` extensions and open its own better-sqlite3 connection (do not
      import `src/lib/db/index.ts`, its extension-less imports do not resolve
      under plain Node). Node 26 strips types natively; no new package.
- [ ] Add `"create-admin": "node scripts/create-admin.ts"` to `package.json`.
- [ ] Dockerfile: copy `scripts/`, `src/lib/config.ts`,
      `src/lib/constants.ts`, `src/lib/passwords.ts`, and
      `src/lib/db/schema.ts` (or all of `src/lib`) into the runtime image so
      the CLI runs in the container. Check that `@node-rs/argon2` is kept by
      `npm prune --omit=dev` (it is a dependency).
- [ ] README: add a "First admin" section (host and `docker exec` commands).

### Key Files
- `package.json`, `package-lock.json`
- `src/lib/constants.ts`
- `src/lib/config.ts`
- `src/lib/db/schema.ts`
- `drizzle/` (generated migration)
- `src/lib/passwords.ts`
- `src/lib/users.ts`
- `scripts/create-admin.ts`
- `Dockerfile`
- `README.md`

### Verification
`npm run lint && npm run check && npm run build`, then with an empty
`DATA_DIR`: `npm run create-admin -- --email admin@example.com --name Admin`
creates the user (check with `sqlite3 data/app.db "select email, role from users"`);
running it again with the same email fails with a clear message.

---

## Task 1.2: Sessions, middleware guard, login and logout [DONE]

Depends on: Task 1.1

### Subtasks
- [ ] `astro.config.mjs`: set `session` with
      `driver: sessionDrivers.fsLite({ base: SESSIONS_DIR })` (import
      `sessionDrivers` from `astro/config`; DATA_DIR must be read at runtime,
      so check in `node_modules/astro` / `@astrojs/node` whether the driver
      config is evaluated at build or start, and pick the approach that uses
      the runtime `DATA_DIR`), cookie `httpOnly`, `sameSite: "lax"`, `secure`
      in production, `ttl` 30 days. Leave `security.checkOrigin` at its
      default (true).
- [ ] `src/env.d.ts`: declare `App.Locals.user` (type from `users.ts`, or
      null) and `App.SessionData` (`{ userId: number; sessionVersion: number }`)
      if Astro 7.4 supports typed session data (check the installed types).
- [ ] `src/lib/auth.ts`: `startSession(session, user)` (regenerate, then
      store), `endSession(session)`, `loadSessionUser(session)` (returns the
      user or null and destroys stale sessions: missing user, inactive, or
      version mismatch), `bumpSessionVersion(userId)`.
- [ ] `src/middleware.ts`: set `locals.user`; redirect guests to `/login`
      for every route except `/login` and built assets (`/_astro/*`,
      favicon); 403 for non-admins on `/admin/*`; logged-in users on `/login`
      go to `/`.
- [ ] Add a minimal 403 page (`src/pages/403.astro` or a rendered response
      using `AppLayout` + `EmptyState`), whichever Astro 7.4 supports.
- [ ] `src/actions/index.ts` with `auth.login` (form action: email,
      password; generic error "Those details don't match an account.",
      `verifyDummy()` for unknown emails) and `auth.logout`.
- [ ] `src/pages/login.astro` on `AuthLayout`, matching the prototype: logo,
      tagline, email and password `FormField`s, "Log in" button, error alert,
      help line. Uses the action result to show the error and keep the email.
- [ ] Replace the sample user in `src/pages/index.astro` with
      `Astro.locals.user`. Make the Log out entry in `TopNav` (and the phone
      menu) a POST form to `auth.logout`. Admin link only for admins (check
      it already is).

### Key Files
- `astro.config.mjs`
- `src/env.d.ts`
- `src/lib/auth.ts`
- `src/middleware.ts`
- `src/actions/index.ts`
- `src/pages/login.astro`
- `src/pages/403.astro`
- `src/pages/index.astro`
- `src/components/organisms/TopNav.astro`

### Verification
`npm run lint && npm run check && npm run build`, then with `npm run dev`
(stop it with `astro dev stop`):
- `curl -sI localhost:4321/` → redirect to `/login`
- Log in as the CLI admin in a browser → `/` shows the real name and avatar
- Wrong password and unknown email show the same alert
- Set `active = 0` in SQLite for the logged-in user → next page load goes to
  `/login`
- Log out → back on `/login`; `/` redirects again
