# Herd: project-setup Task 2.4 (organisms and app layouts)

## Request

Build Task 2.4 of `ai/plans/project-setup/02-ui-library.md`.

## Decisions

- The task spec in `ai/plans/project-setup/02-ui-library.md` › Task 2.4 and
  the "Rules for every component" at the top of that file are the source of
  truth.
- Reuse, do not redefine: types in `src/components/types.ts`
  (`PersonSummary`, `ReactionTally`), atoms in `src/components/atoms/`
  (`Logo`, `Avatar`, `ReactionCount`, ...), molecules in
  `src/components/molecules/` (`EmptyState`, ...), `NAV_ITEMS` and `ROUTES`
  in `src/lib/constants.ts`, and `src/layouts/BaseLayout.astro`.
- Links use `NAV_ITEMS` / `ROUTES` hrefs, not hard-coded paths. "+ Post a
  project" goes to `ROUTES.postProject`; avatar menu: My profile →
  `ROUTES.memberProfile(user.id)`, Settings → `ROUTES.settings`, Admin →
  `ROUTES.admin`.
- Active nav item: exact match for `/`, prefix match for other hrefs
  (so `/archive/3` marks Archive).
- The user type `PersonSummary & { isAdmin: boolean }` is used by TopNav,
  BottomDock and AppLayout. Add it once to `src/components/types.ts` (for
  example `export type NavUser = PersonSummary & { isAdmin: boolean };`).
- BottomDock has 5 items as the spec says: Friday (`/`), Teasers, centre
  "+" Post, Archive, Me (→ `ROUTES.settings`, shows the user's avatar).
  Hall of Fame is desktop-only. Dock labels are short ("Friday"), not the
  `NAV_ITEMS` label.
- Visual reference in `ai/prototype/index.html` (replace Alpine with props
  and plain HTML): top navbar ~lines 120-160, project card ~lines 230-250,
  login card ~lines 96-115, bottom dock ~lines 848-854, modals ~lines
  856-970, toast ~line 975. Emoji icons as in the prototype, `aria-hidden`.
- Modal, Toast scripts: one small `<script>` each (Astro bundles and
  dedupes it), selecting by data attribute so many instances work.

## Ruled out

- Wrapper components for plain daisyUI classes (e.g. `Button`): no gain
  (from `ai/PROGRESS.md`).
- Alpine.js: CONSTRAINTS allows only small `<script>` blocks.

## Assumptions

- Autonomous mode (CONSTRAINTS): no interview or approval wait.
- Task 2.3 was merged into local `develop` before this branch (user OK).
- The `/logout`, `/settings`, and other target routes do not exist yet;
  links to them are fine.
- Only theme colours; no one-off colour values.

## Phase 1: Organisms and layouts [DONE]

Worker: sonnet

Steps:

1. Read `ai/CONSTRAINTS.md`, `src/components/types.ts`,
   `src/lib/constants.ts`, `src/layouts/BaseLayout.astro`, the atoms and
   molecules, and `ai/plans/project-setup/02-ui-library.md` (the top rules
   and Task 2.4 only). Read the prototype lines named in Decisions.
   `~/refs` has no daisyUI docs: check daisyUI 5 class names and markup in
   `node_modules/daisyui` (for `navbar`, `dropdown`, `menu`, `dock`,
   `modal`, `toast`, `alert`, `card`, `badge`). Do not guess class names.
2. Add the shared nav user type to `src/components/types.ts`.
3. Create the 8 new files listed in Task 2.4 › Key Files and update
   `src/pages/index.astro`, following every subtask and the Decisions above.
4. Do not start Task 2.5 or later. Do not edit other files. Do not add
   packages.
5. Do not commit. Do not tick the checkboxes in the plan file.

Done criteria:

- All 9 Key Files exist or are updated, plus the type in `types.ts`; every
  subtask in Task 2.4 is met.
- `src/pages/index.astro` no longer imports `db`.
- Typed `interface Props` everywhere; no `any`; no Alpine attributes.

Tests:

- Run `npm run lint && npm run check && npm run build`; all pass.
- Start the dev server in the background (`npm run dev`), fetch `/` with
  curl, confirm the HTML has the navbar, the dock (`md:hidden`), and the
  empty state, then stop it with `npx astro dev stop`. No browser check.

## Result

- Phase 1 (sonnet): 6 organisms, `AppLayout`, `AuthLayout`, `NavUser` type,
  `index.astro` on `AppLayout` (db import removed). Lint, check, build pass;
  dev curl of `/` shows navbar, dock, empty state. Open: the known daisyUI
  "Invalid empty selector" build warning; no browser check at 375px/1280px
  yet.
