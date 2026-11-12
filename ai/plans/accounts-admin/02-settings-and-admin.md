# Phase 2: Image uploads, own settings, and member admin

Requirements: `ai/plans/accounts-admin/requirements.md`.
Depends on: Phase 1, and project-setup Task 2.5 (component docs and
`/styleguide`, where new shared components are added).

---

## Task 2.1: Image upload pipeline

Shared with Projects and Teasers later. Avatars are the first user.

### Subtasks
- [ ] `src/lib/images.ts`: `detectImageType(bytes)` (WebP `RIFF....WEBP`,
      JPEG `FF D8 FF`, PNG `89 50 4E 47 0D 0A 1A 0A`), `saveUpload(file:
      File): Promise<string>` (size ≤ `IMAGE_MAX_BYTES`, type from the first
      bytes, write `UPLOADS_DIR/<randomUUID>.<ext>`, create the folder if
      needed), `deleteUpload(name)` (only names matching the saved pattern,
      ignore a missing file), `UPLOAD_NAME_PATTERN`.
- [ ] `src/pages/uploads/[file].ts`: GET; reject names that fail the pattern
      (404); stream the file with `Content-Type` from the extension and
      `Cache-Control: private, max-age=31536000, immutable`. The middleware
      already requires login.
- [ ] `src/scripts/shrink-image.ts`: browser function `shrinkImage(file):
      Promise<Blob>` (decode with `createImageBitmap`, canvas with long side
      ≤ `IMAGE_MAX_SIDE`, `toBlob("image/webp", q)` lowering q from 0.85 in
      steps until ≤ `IMAGE_MAX_BYTES`; throw a clear error when decoding fails).
      Import the limits from `src/lib/config.ts` only if that module is safe in
      the browser bundle (it reads `process.env`); otherwise move the two image
      limits to `src/lib/constants.ts` and import them from there in both.
- [ ] Update `Avatar.astro` so an `image` avatar uses the `/uploads/<name>`
      URL (check how `AvatarValue.url` is built today; build the URL in
      `toNavUser`).

### Key Files
- `src/lib/images.ts`
- `src/pages/uploads/[file].ts`
- `src/scripts/shrink-image.ts`
- `src/lib/users.ts`
- `src/components/atoms/Avatar.astro` (only if needed)

### Verification
`npm run lint && npm run check && npm run build`. Full behaviour is checked
through the avatar upload in Task 2.2. Guest request to
`/uploads/<any>.webp` → redirect to `/login`; `/uploads/..%2Fapp.db` → 404.

---

## Task 2.2: Settings page (profile, avatar, password)

Depends on: Task 2.1

### Subtasks
- [ ] Actions in `src/actions/index.ts` (thin; logic in `src/lib/users.ts`):
      `account.updateName`, `account.setAvatarEmoji` (must be in
      `AVATAR_EMOJI`; clears and deletes any avatar image),
      `account.uploadAvatar` (form with a `File`; `saveUpload`, then delete the
      old image), `account.changePassword` (verify current, check rule and
      confirm, hash, bump `session_version`, then update the current session to
      the new version).
- [ ] `src/pages/settings.astro` on `AppLayout`: Profile and Password tabs
      (daisyUI `tabs`, tab chosen by `?tab=password`), fields, hints, and
      inline errors as in requirements › User flows. Toasts through the
      `AppLayout` `toast` prop.
- [ ] Avatar picker modal (existing `Modal` organism) with the 12 emoji; each
      emoji is a submit button of the `setAvatarEmoji` form.
- [ ] "Upload a photo": a small `<script>` uses `shrinkImage`, shows a
      spinner while shrinking, then posts the blob to `account.uploadAvatar`
      and reloads; shows the "not a photo" error inline.
- [ ] Phone only (`md:hidden`): links My profile, Hall of Fame, Admin (admins
      only), and a Log out form.
- [ ] If a reusable piece appears (e.g. `AvatarPicker`), add it to
      `docs/components.md` and `/styleguide`.

### Key Files
- `src/actions/index.ts`
- `src/lib/users.ts`
- `src/pages/settings.astro`
- `src/components/molecules/AvatarPicker.astro` (if extracted)
- `docs/components.md`, `src/pages/styleguide.astro` (if a component is added)

### Verification
`npm run lint && npm run check && npm run build`, then in a browser at 375px
and 1280px:
- Change name → toast, navbar shows the new name
- Pick an emoji → avatar changes everywhere
- Upload a large JPEG → avatar shows; the new file in `data/uploads/` is WebP
  and ≤ 300 KB; the previous avatar file is gone
- Change password with a wrong current password → inline error; a correct
  change keeps this tab logged in, while a second browser session is logged out

---

## Task 2.3: Admin › Members list, role, and active switch

Depends on: Task 1.2

### Subtasks
- [ ] `src/lib/users.ts`: `listMembers(filter)` and `memberCounts()` (All,
      Members, Admins count active users; Deactivated counts inactive),
      `setRole(actor, userId, role)`, `setActive(actor, userId, active)` —
      both refuse when `actor.id === userId`; deactivating bumps
      `session_version`.
- [ ] Actions `admin.setRole`, `admin.setActive`: check `locals.user` is an
      admin, validate input, call the lib function, return the toast text.
- [ ] `src/pages/admin/index.astro`: redirect to `/admin/members`.
- [ ] `src/pages/admin/members.astro` on `AppLayout`: title + "Admins only"
      badge, "+ Add member" button (opens the dialog from Task 2.4),
      filter chips as links (`?filter=`), rows as in requirements (stacked
      cards on phone), Role `select` and Active `toggle` each in its own small
      form auto-submitted by a `<script>` on change, own row disabled, faded
      deactivated rows, role guide from `ROLES`.
- [ ] If a reusable member row appears, add it to `docs/components.md` and
      `/styleguide`.

### Key Files
- `src/lib/users.ts`
- `src/actions/index.ts`
- `src/pages/admin/index.astro`
- `src/pages/admin/members.astro`
- `src/components/molecules/MemberRow.astro` (if extracted)

### Verification
`npm run lint && npm run check && npm run build`, then in a browser:
- As a member, `/admin/members` → 403 page
- As admin: filter chips show correct counts and lists
- Role change and deactivate show toasts; a deactivated user's open session
  is logged out on its next request
- Own row controls are disabled; posting `admin.setActive` for yourself by
  hand (devtools) returns an error and changes nothing
- No side scroll at 375px

---

## Task 2.4: Member dialog (add, edit) and reset password dialog

Depends on: Task 2.3

### Subtasks
- [ ] `src/lib/users.ts`: `createMember(input)` and `updateMember(id,
      input)` with lowercased unique email check (error "This email is
      already used."), `resetPassword(id, password)` (rule check, hash, bump
      `session_version`).
- [ ] Actions `admin.addMember`, `admin.editMember`, `admin.resetPassword`
      (admin check, `astro:schema` input validation, call lib).
- [ ] Member dialog (`Modal`): add mode with Full name, Email, Role, Starting
      password + Generate, hint "Give it to them in person."; edit mode with
      Full name and Email only. Reopen the dialog with inline errors when the
      action fails (use the action result on page load).
- [ ] Reset password dialog: "New password for <name>", password + Generate,
      hint "Their open sessions end.", Save.
- [ ] `src/scripts/generate-password.ts`: 16 characters from letters and
      digits without look-alikes (`0 O o 1 l I`), using
      `crypto.getRandomValues` with rejection sampling (no modulo bias). The
      Generate button fills the field and switches it to `type="text"`.
- [ ] Add the dialogs' reusable parts (e.g. `PasswordField` with Generate) to
      `docs/components.md` and `/styleguide`.

### Key Files
- `src/lib/users.ts`
- `src/actions/index.ts`
- `src/pages/admin/members.astro`
- `src/scripts/generate-password.ts`
- `src/components/molecules/PasswordField.astro` (if extracted)
- `docs/components.md`, `src/pages/styleguide.astro`

### Verification
`npm run lint && npm run check && npm run build`, then in a browser:
- Add a member with a generated password → they can log in with it
- Add with an existing email (different case) → inline "This email is
  already used." and the dialog stays open with the entered values
- Edit name and email → row updates
- Reset password → the member's open session is logged out; the new password
  works
- Dialogs show as bottom sheets at 375px and centered at 1280px
