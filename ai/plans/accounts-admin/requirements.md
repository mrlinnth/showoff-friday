# Accounts & admin — Requirements

Created: 2026-11-12 (autonomous mode; see Assumptions)
PRD feature: "Accounts & admin" (priority 1, no dependencies).
Builds on: project-setup (scaffold, DB plumbing, UI library). Login and member
management follow quest-board's "Accounts & roles", adapted to Astro.

## Overview

Members log in with email and password. There is no self-registration and no
password-reset email. An admin adds members, edits them, changes roles
(member, admin), deactivates or reactivates them, and resets passwords that
they hand over in person. Every user can change their own name, avatar (emoji
or uploaded photo), and password. `npm run create-admin` creates the first
admin.

This feature also builds two shared pieces that later features reuse:

- the auth guard (middleware, `Astro.locals.user`), and
- the image upload pipeline (browser shrink, server checks, login-only file
  endpoint). Avatars are its first user; Projects and Teasers reuse it.

## UI reference

- Source: `ai/prototype/index.html` and `ai/prototype/blueprint.md`.
- Screens covered:
  - **Login** (`/login`, `AuthLayout`)
  - **Settings** (`/settings`): Profile tab and Password tab; on phone also the
    links My profile, Hall of Fame, Admin (admins), Log out
  - **Admin › Members** (`/admin/members`): filter chips, member rows, role
    guide
  - Modals: **Member dialog** (add / edit), **Reset password dialog**,
    **Avatar picker**
- Deviations from the prototype:
  - Admin tabs Awards and Fridays are not built here. The admin page shows only
    the Members tab; the other tabs are added by their features. `/admin`
    redirects to `/admin/members`.
  - The profile link "My profile" points to `/members/<id>`, which stays a
    404 until "Profiles, streaks & badges".

## Data model

One new table `users` (Drizzle schema in `src/lib/db/schema.ts`, one generated
migration in `drizzle/`):

| Column | Type | Notes |
|---|---|---|
| `id` | integer pk, autoincrement | |
| `name` | text, not null | 1 to 60 characters, trimmed |
| `email` | text, not null, unique | stored lowercased and trimmed |
| `password_hash` | text, not null | argon2id via `@node-rs/argon2` |
| `role` | text, not null, default `member` | one of `ROLES` |
| `avatar_emoji` | text, not null, default first of `AVATAR_EMOJI` | used when no image |
| `avatar_image` | text, nullable | upload file name (e.g. `a1b2….webp`); wins over the emoji |
| `active` | integer boolean, not null, default true | false = deactivated |
| `session_version` | integer, not null, default 1 | bumped to end sessions |
| `created_at` | integer timestamp (UTC), not null | |

Constants in `src/lib/constants.ts` (`as const`, with labels):

- `ROLES`: `member` "Member", `admin` "Admin", each with the role guide text
  from the prototype.
- `AVATAR_EMOJI`: the 12 emoji of the prototype's Avatar picker.

Config in `src/lib/config.ts`: `PASSWORD_MIN_LENGTH = 10`,
`IMAGE_MAX_BYTES = 300 * 1024`, `IMAGE_MAX_SIDE = 1600`, `UPLOADS_DIR`
(`<DATA_DIR>/uploads`), `SESSIONS_DIR` (`<DATA_DIR>/sessions`).

Types: `User = typeof users.$inferSelect`. `Astro.locals.user` holds a
`NavUser`-compatible object (id, name, email, role, avatar, isAdmin) declared
in `src/env.d.ts`.

## Sessions

- Astro sessions with the `fsLite` driver (from `astro/config`
  `sessionDrivers`), `base` = `SESSIONS_DIR`, so sessions live on the data
  volume. Cookie: httpOnly, `sameSite: "lax"`, `secure` in production.
  TTL 30 days.
- The session stores only `{ userId, sessionVersion }`.
- Middleware (`src/middleware.ts`) on every request:
  1. Reads the session. If it has a user, loads the user by id (one primary
     key query).
  2. If the user is missing, inactive, or `session_version` differs, the
     session is destroyed and the request counts as logged out.
  3. Sets `Astro.locals.user` (or null).
  4. Guards: any path except `/login` and static assets needs a user, else
     redirect to `/login`. `/admin/*` needs role `admin`, else 403 page.
     A logged-in user who opens `/login` is sent to `/`.
- Ending sessions = increment `session_version`. Used by: admin deactivate,
  admin reset password, own password change (the current session is then
  updated to the new version so it stays logged in).
- On login: `session.regenerate()` (new id, stops session fixation), then store
  the user.
- Logout: POST only (a form), destroys the session, redirects to `/login`.
- `security.checkOrigin` is on by default in Astro 7.4 (checked in
  `node_modules/astro`), which blocks cross-site form posts. Keep it on.

## User flows

### Login
1. User enters email and password, presses "Log in".
2. Success: redirect to `/`.
3. Wrong email, wrong password, or deactivated account: the same alert
   "Those details don't match an account." The email field keeps its value.
4. Help line: "No account? Ask an admin. Forgot your password? An admin can
   reset it."

### Settings › Profile (every user)
1. Shows the avatar, "Pick an emoji", "Upload a photo", Name, Email
   (read-only, "Ask an admin to change your email."), Save.
2. "Pick an emoji" opens the Avatar picker modal (12 emoji). Picking one sets
   the emoji and clears any uploaded photo; saved at once, toast "Avatar
   updated".
3. "Upload a photo": the browser shrinks the photo (see Images), uploads it,
   and it becomes the avatar; the old avatar file is deleted. Toast "Avatar
   updated".
4. Name: Save → toast "Saved". Errors show inline.

### Settings › Password (every user)
1. Current password, New password ("At least 10 characters."), Confirm,
   "Change password". Note: "Changing your password logs you out on your
   other devices."
2. Wrong current password → inline error "That isn't your current password."
   New and confirm differ → "The passwords don't match."
3. Success → other sessions end, this one stays, toast "Password changed".

### Admin › Members (admins only)
1. Title + "Admins only" badge, "+ Add member".
2. Filter chips with counts: All, Members, Admins, Deactivated. "All",
   "Members", and "Admins" count active users only; "Deactivated" lists the
   inactive ones. Filter is a query param (`?filter=admins`), no script needed.
3. Each row: avatar, name ("You" badge on own row), email, Role select, Active
   switch, Edit, Reset password. Deactivated rows are faded. On the admin's own
   row, Role and Active are disabled.
4. Role select change → saved at once (a small script submits its form),
   toast "<name> is now an Admin/Member".
5. Active switch → deactivate: toast "<name> deactivated and logged out";
   reactivate: toast "<name> reactivated".
6. Role guide text below the list, from `ROLES`.
7. Phone (375px): rows stack as cards; no side scroll.

### Add member (admin)
1. Member dialog: Full name, Email, Role (Member / Admin), Starting password
   with "Generate" and the hint "Give it to them in person."
2. "Generate" fills a random 16-character password in the browser
   (`crypto.getRandomValues`, letters and digits, no look-alike characters) and
   shows it as plain text so the admin can copy it.
3. Save → user created (active, default emoji avatar), dialog closes, toast
   "<name> added". Duplicate email → inline "This email is already used."

### Edit member (admin)
1. Member dialog in edit mode: Full name and Email only.
2. Email change follows the same rules; duplicate → inline error.

### Reset password (admin)
1. Dialog "New password for <name>", password + Generate, hint "Their open
   sessions end.", Save.
2. Save → password changed, all of that user's sessions end, toast
   "Password reset for <name>". No forced change on next login.

### First admin (CLI)
1. `npm run create-admin -- --email a@b.c --name "Sam"` prompts for a
   password (hidden input, at least 10 characters, asked twice) and creates
   an active admin. Runs migrations first.
2. If the email exists, it fails with a clear message and changes nothing.
3. Works on the host (`DATA_DIR=./data`) and inside the container
   (`docker exec -it <container> npm run create-admin -- …`).

## Images (shared pipeline, built here)

- Browser (`src/scripts/shrink-image.ts`, used from a `<script>` block): read
  the file, draw to `<canvas>` with the long side at most 1600px, encode WebP,
  lower quality in steps until ≤ 300 KB. Show "That file is not a photo. Use
  JPEG, PNG or WebP." when the browser cannot decode it.
- Server (`src/lib/images.ts`): `saveUpload(file)` rejects files over 300 KB
  and anything whose first bytes are not WebP, JPEG, or PNG; writes
  `UPLOADS_DIR/<random-id>.<ext>` (random id from `crypto.randomUUID()`);
  returns the file name. `deleteUpload(name)` removes a file (ignores a
  missing one; only accepts names matching the saved pattern).
- Serving: `GET /uploads/[file]` streams the file with the right
  `Content-Type` and `Cache-Control: private, max-age=31536000, immutable`.
  The middleware already requires login. Names that do not match the pattern
  → 404 (no path traversal).

## Business rules and edge cases

- Only admins can use any admin action; every admin action checks the role on
  the server, not only the UI.
- Admin self-protection: an admin cannot change their own role or deactivate
  themselves (server check + disabled controls). This keeps at least one active
  admin.
- Users are never deleted. Deactivated users keep their name on past content.
- Email: required, valid, unique ignoring case. Only admins change emails.
- Passwords (own change, admin add, admin reset, CLI): at least 10
  characters, at most 200. No other rule.
- Login timing: when the email is unknown, still run one argon2 verify against
  a fixed dummy hash, so response time does not reveal which emails exist.
- Do not log request bodies of login or password actions.
- Role and active changes take effect on the user's next request.
- Avatar image replaced or cleared → old file deleted from disk.

## Acceptance criteria

- `npm run lint && npm run check && npm run build` passes.
- `npm run create-admin` creates the first admin on an empty database, and
  that admin can log in.
- Every page except `/login` redirects a guest to `/login`;
  `/uploads/<file>` returns a redirect for a guest, not the file.
- A member opening `/admin/members` gets a 403 page.
- Deactivating a logged-in user logs them out on their next request; they
  cannot log in again (generic error) until reactivated.
- Admin password reset ends all of that user's sessions. Own password change
  ends other sessions but keeps the current one.
- An admin cannot change their own role or deactivate themselves (the server
  rejects it even if the form is sent by hand).
- Uploading a large JPEG as avatar results in a WebP of at most 300 KB in
  `data/uploads/`; a renamed text file is rejected by the server.
- `index.astro` uses `Astro.locals.user` (the sample user is gone); TopNav and
  BottomDock show the real name, avatar, and Admin link for admins only.
- Login, Settings, and Admin › Members match the prototype at 375px and
  1280px with no side scroll.
- New shared components are added to `docs/components.md` and the dev
  `/styleguide` (from project-setup Task 2.5).

## Out of scope

- Deleting users; audit log of admin actions
- Login rate limiting or lockout (small internal team; argon2 makes guessing
  slow). Revisit if the site gets attacked.
- Forced password change on first login
- Search in Members
- Admin tabs Awards and Fridays (their own features)
- Profile page content (Profiles, streaks & badges)

## Ruled out

- **A sessions table in SQLite to end sessions:** the `fsLite` session store
  cannot list sessions per user; a per-user `session_version` counter checked
  in middleware does the same job with one column.
- **Server-generated starting passwords:** the browser generates them, so the
  password is never in a server response or log.
- **A JS framework or Alpine for admin interactivity:** CONSTRAINTS allows only
  small `<script>` blocks.

## Assumptions (autonomous mode)

- Session TTL 30 days.
- Deactivated users still appear on past content with their name; they are
  hidden from any "members" counts used later (turnout etc. decide that in
  their own features).
- The 12 avatar emoji and role guide text are copied from the prototype.
- `npm run create-admin` takes `--email` and `--name` flags and prompts for the
  password, so the password never lands in shell history.
- `/admin` redirects to `/admin/members` until other admin tabs exist.
