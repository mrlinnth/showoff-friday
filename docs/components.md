# Components

## Before building a screen

1. Read this doc.
2. Reuse a component if one fits.
3. Add any new shared component here and on `/styleguide` in the same change.

## Overview

Components follow atomic levels (small parts build bigger parts):

- **Atoms** (`src/components/atoms/`): one small element, such as a badge or avatar.
- **Molecules** (`src/components/molecules/`): a few atoms working together, such as a form field.
- **Organisms** (`src/components/organisms/`): a larger block of the page, such as a card, nav bar, or modal.
- **Layouts** (`src/layouts/`): the page shell around the content.

Shared types live in `src/components/types.ts`. Fixed value sets live in `src/lib/constants.ts`.

Rule: use daisyUI classes directly when daisyUI has it. Add a component only when it adds structure, behaviour, or accessibility.

See every component live on `/styleguide` (dev server only; it returns 404 in production).

## Atoms

### StatusBadge

File: `src/components/atoms/StatusBadge.astro`

Shows the phase of a weekly edition as a badge with a text label.

| Prop    | Type                              | Required | Notes                                          |
| ------- | --------------------------------- | -------- | ---------------------------------------------- |
| `phase` | `"waiting" \| "open" \| "closed"` | yes      | Label comes from `EDITION_PHASES` in constants |

```astro
<StatusBadge phase="open" />
```

Notes: the phase is always shown as text, not by colour alone.

### Avatar

File: `src/components/atoms/Avatar.astro`

A round picture: an emoji or an uploaded image.

| Prop     | Type                                                 | Required | Notes             |
| -------- | ---------------------------------------------------- | -------- | ----------------- |
| `avatar` | `{ kind: "emoji"; emoji } \| { kind: "image"; url }` | yes      | `AvatarValue`     |
| `name`   | `string`                                             | yes      | Used as the label |
| `size`   | `"sm" \| "md" \| "lg"`                               | no       | Default `md`      |

```astro
<Avatar avatar={user.avatar} name={user.name} size="sm" />
```

Notes: the emoji has `role="img"` and `aria-label`; the image uses the name as `alt`. Sizes are 2rem, 3rem, 5rem.

### TagBadge

File: `src/components/atoms/TagBadge.astro`

An outlined badge for a tag.

| Prop    | Type     | Required | Notes |
| ------- | -------- | -------- | ----- |
| `label` | `string` | yes      |       |

```astro
<TagBadge label="Woodworking" />
```

### ReactionCount

File: `src/components/atoms/ReactionCount.astro`

A small badge with an emoji and a count (read only).

| Prop       | Type            | Required | Notes                     |
| ---------- | --------------- | -------- | ------------------------- |
| `reaction` | `ReactionTally` | yes      | `{ emoji, label, count }` |

```astro
<ReactionCount reaction={{ emoji: "🔥", label: "fire", count: 5 }} />
```

Notes: the emoji and number are hidden from screen readers; a hidden text reads "5 fire".

### Logo

File: `src/components/atoms/Logo.astro`

The site name with a party emoji, linking to `/`.

| Prop      | Type      | Required | Notes                                          |
| --------- | --------- | -------- | ---------------------------------------------- |
| `compact` | `boolean` | no       | Emoji only; adds `aria-label="Showoff Friday"` |

```astro
<Logo compact />
```

## Molecules

### FormField

File: `src/components/molecules/FormField.astro`

A labelled input or textarea with optional hint, error, and character counter.

| Prop           | Type                                                     | Required | Notes                               |
| -------------- | -------------------------------------------------------- | -------- | ----------------------------------- |
| `label`        | `string`                                                 | yes      |                                     |
| `name`         | `string`                                                 | yes      | Also builds the id `field-<name>`   |
| `type`         | `"text" \| "email" \| "password" \| "url" \| "textarea"` | no       | Default `text`                      |
| `value`        | `string`                                                 | no       |                                     |
| `placeholder`  | `string`                                                 | no       |                                     |
| `hint`         | `string`                                                 | no       | Wraps on long text                  |
| `error`        | `string`                                                 | no       | Red text and error border           |
| `required`     | `boolean`                                                | no       |                                     |
| `maxlength`    | `number`                                                 | no       |                                     |
| `showCounter`  | `boolean`                                                | no       | Needs `maxlength`; warns in last 10 |
| `autocomplete` | `string`                                                 | no       |                                     |
| `readonly`     | `boolean`                                                | no       |                                     |

```astro
<FormField
  label="Title"
  name="title"
  maxlength={80}
  showCounter
  hint="Keep it short."
/>
```

Notes: hint, error, and counter are linked with `aria-describedby`; `aria-invalid` is set on error. Field `name` must be unique on a page (the id comes from it). The counter updates with a small script.

### ReactionButton

File: `src/components/molecules/ReactionButton.astro`

A submit button for one anonymous reaction.

| Prop             | Type      | Required | Notes                             |
| ---------------- | --------- | -------- | --------------------------------- |
| `emoji`          | `string`  | yes      |                                   |
| `label`          | `string`  | yes      |                                   |
| `count`          | `number`  | yes      |                                   |
| `pressed`        | `boolean` | no       | Sets `aria-pressed`; filled style |
| `disabled`       | `boolean` | no       |                                   |
| `disabledReason` | `string`  | no       | Tooltip and hidden text           |
| `name`, `value`  | `string`  | no       | Form field sent on submit         |

```astro
<ReactionButton emoji="🔥" label="Fire" count={5} pressed />
```

Notes: on phones only the emoji and count show; the label is still read by screen readers. Put it inside a `<form>`.

### ProjectRow

File: `src/components/molecules/ProjectRow.astro`

A compact list row for a project. Use inside `<ul class="list">`.

| Prop       | Type            | Required | Notes                      |
| ---------- | --------------- | -------- | -------------------------- |
| `href`     | `string`        | yes      | The whole row is clickable |
| `title`    | `string`        | yes      | Truncated to one line      |
| `coverUrl` | `string`        | no       | Grey box when missing      |
| `author`   | `PersonSummary` | yes      |                            |

Slot: `extra` (right side, for example a result or award).

```astro
<ul class="list">
  <ProjectRow href="/projects/1" title="Robot lamp" author={author}>
    <span slot="extra">🏆 Winner</span>
  </ProjectRow>
</ul>
```

### EmptyState

File: `src/components/molecules/EmptyState.astro`

A centred message for a list with no items.

| Prop    | Type     | Required | Notes                 |
| ------- | -------- | -------- | --------------------- |
| `icon`  | `string` | no       | Emoji, hidden from AT |
| `title` | `string` | yes      |                       |
| `text`  | `string` | no       |                       |

Slot: default (for example a button).

```astro
<EmptyState icon="🎉" title="Nothing here yet" text="Check back on Friday." />
```

### StatCard

File: `src/components/molecules/StatCard.astro`

One number with a label. Wrap in `<div class="stats">`.

| Prop    | Type               | Required | Notes |
| ------- | ------------------ | -------- | ----- |
| `value` | `string \| number` | yes      |       |
| `label` | `string`           | yes      |       |
| `hint`  | `string`           | no       |       |

```astro
<div class="stats">
  <StatCard value={12} label="Projects" />
</div>
```

## Organisms

### ProjectCard

File: `src/components/organisms/ProjectCard.astro`

A card for one project: cover, title, tagline, author, reactions.

| Prop         | Type              | Required | Notes                                 |
| ------------ | ----------------- | -------- | ------------------------------------- |
| `href`       | `string`          | yes      | The whole card is clickable           |
| `title`      | `string`          | yes      |                                       |
| `tagline`    | `string`          | yes      |                                       |
| `coverUrl`   | `string`          | no       | Grey box when missing                 |
| `photoCount` | `number`          | yes      |                                       |
| `isOwn`      | `boolean`         | yes      | Shows the "Yours" badge (`secondary`) |
| `author`     | `PersonSummary`   | yes      |                                       |
| `reactions`  | `ReactionTally[]` | yes      | Entries with count 0 are hidden       |

```astro
<ProjectCard
  href="/projects/1"
  title="Robot lamp"
  tagline="Faces you."
  photoCount={3}
  isOwn={false}
  author={author}
  reactions={tallies}
/>
```

### PageHeader

File: `src/components/organisms/PageHeader.astro`

Page title with optional subtitle, back link, badge, and actions.

| Prop        | Type     | Required | Notes          |
| ----------- | -------- | -------- | -------------- |
| `title`     | `string` | yes      | The page `h1`  |
| `subtitle`  | `string` | no       |                |
| `backHref`  | `string` | no       |                |
| `backLabel` | `string` | no       | Default `Back` |

Slots: `badge` (next to the title), `actions` (right side).

```astro
<PageHeader title="Week 46">
  <StatusBadge slot="badge" phase="open" />
</PageHeader>
```

### Modal

File: `src/components/organisms/Modal.astro`

A dialog built on the native `<dialog>`. It is a bottom sheet on phones and centred from 640px.

| Prop    | Type     | Required | Notes               |
| ------- | -------- | -------- | ------------------- |
| `id`    | `string` | yes      | Used by the trigger |
| `title` | `string` | yes      | Labels the dialog   |

Slots: default (body), `actions` (buttons).

```astro
<button class="btn" data-modal-open="confirm">
  Delete
</button>
<Modal id="confirm" title="Delete this project?">
  <p>This cannot be undone.</p>
  <form slot="actions" method="dialog">
    <button class="btn">Cancel</button>
  </form>
</Modal>
```

Notes: any element with `data-modal-open="<id>"` opens it. Close button, backdrop, and Esc close it. Focus handling comes from the native dialog.

### Toast

File: `src/components/organisms/Toast.astro`

A short message at the top of the page, hidden after 4 seconds. `AppLayout` already renders it from its `toast` prop.

| Prop      | Type                             | Required | Notes                      |
| --------- | -------------------------------- | -------- | -------------------------- |
| `message` | `string`                         | no       | Nothing renders when empty |
| `kind`    | `"success" \| "info" \| "error"` | no       | Default `success`          |

```astro
<Toast message="Project posted" />
```

Notes: `role="status"` so screen readers announce it. No animation.

### TopNav

File: `src/components/organisms/TopNav.astro`

Top bar: logo, main links (from 768px), "Post a project" button, and the user menu. Rendered by `AppLayout`.

| Prop   | Type      | Required | Notes                          |
| ------ | --------- | -------- | ------------------------------ |
| `user` | `NavUser` | yes      | `isAdmin` shows the Admin link |

Notes: the active link gets `aria-current="page"`.

### BottomDock

File: `src/components/organisms/BottomDock.astro`

Phone tab bar: Friday, Teasers, Post (centre button), Archive, Me. Hidden from 768px. Rendered by `AppLayout`.

| Prop   | Type      | Required | Notes |
| ------ | --------- | -------- | ----- |
| `user` | `NavUser` | yes      |       |

Notes: the active link gets `aria-current="page"`. The `AppLayout` content has bottom padding so the dock does not cover it.

## Layouts

### BaseLayout

File: `src/layouts/BaseLayout.astro`

The page shell: `html`, head, fonts, theme (`data-theme="showoff"`), and body.

| Prop          | Type     | Required |
| ------------- | -------- | -------- |
| `title`       | `string` | yes      |
| `description` | `string` | no       |

### AppLayout

File: `src/layouts/AppLayout.astro`

For logged-in pages: TopNav, a centred content area (max 64rem), BottomDock, and Toast.

| Prop    | Type                                                         | Required |
| ------- | ------------------------------------------------------------ | -------- |
| `title` | `string`                                                     | yes      |
| `user`  | `NavUser`                                                    | yes      |
| `toast` | `{ message: string; kind?: "success" \| "info" \| "error" }` | no       |

```astro
<AppLayout title="This Friday" user={user}>
  ...
</AppLayout>
```

### AuthLayout

File: `src/layouts/AuthLayout.astro`

For the login page: one narrow centred column, no navigation.

| Prop    | Type     | Required |
| ------- | -------- | -------- |
| `title` | `string` | yes      |

## Use daisyUI directly

These need no wrapper component. Use the classes on plain HTML.

- Buttons: `btn` with `btn-primary`, `btn-secondary`, `btn-accent`, `btn-outline`, `btn-soft`, `btn-dash`, `btn-ghost`, `btn-link`; sizes `btn-sm`, `btn-lg`; `btn-circle`.
- Tabs: `tabs tabs-box` (or `tabs-border`) with `tab` and `tab-active`.
- Toggle: `toggle` with `toggle-primary`.
- Select: `select`.
- Alert: `alert` with `alert-info`, `alert-success`, `alert-warning`, `alert-error`, and `alert-soft`.
- Progress: `progress` with `progress-primary`.
- Also available: `badge`, `card`, `list`, `stat`, `menu`, `dropdown`, `toast`, `fieldset`.

## Theme tokens

The theme is `showoff`, defined in `src/styles/global.css`. Use the token names; never one-off colours.

| Token          | Colour  | Use for                                        |
| -------------- | ------- | ---------------------------------------------- |
| `primary`      | #5847e8 | Main actions, selected state, links in the app |
| `secondary`    | #ffc24b | Awards and the "Yours" badge                   |
| `accent`       | #2fb59f | Teaser links                                   |
| `neutral`      | #2a2f3d | Quiet badges, such as a closed edition         |
| `base-100`     | #ffffff | Cards and panels                               |
| `base-200`     | #f7f5f1 | Page background, empty cover boxes             |
| `base-300`     | #ebe7df | Borders                                        |
| `base-content` | #1f2330 | Text (use `/70` or `/60` for softer text)      |
| `info`         | #3b8ff0 | Neutral notices                                |
| `success`      | #23a26b | Done and open states                           |
| `warning`      | #f29b1d | Near a limit, such as the character counter    |
| `error`        | #e5484d | Errors and destructive actions                 |

Each colour has a `-content` token for text on top of it (for example `text-primary-content`). Fonts: `font-display` for headings, `font-sans` for body text.
