# Prototype Blueprint
Generated: 2026-11-11
Source: `ai/prototype/index.html` (Alpine.js 3.17 + Tailwind 4.3 browser build + daisyUI 5.7, one light theme "showoff")

Built in autonomous mode. Style answers from the developer: clean and friendly feel, light theme only, colours picked by Claude, bottom tabs on phone. Assumptions made while building are listed at the end.

Open any screen directly with a hash: `index.html#<page>` or `index.html#friday/<phase>` (phase = waiting | open | closed).

## Navigation Structure
- Phone (< md): slim top bar (logo, avatar menu) + bottom dock (daisyUI `dock`): Friday, Teasers, center "+" Post button, Archive, Me (→ Settings).
- Desktop (md+): sticky top navbar: logo, This Friday, Teasers, Archive, Hall of Fame, "+ Post a project" button, avatar dropdown (My profile, Settings, Admin [admins only], Log out).
- Login is a separate full-screen page with no navigation.
- Prototype-only control (top right, below header): Friday state switch (Waiting / Open / Closed), "Logged in as admin" toggle, "Show login error" toggle. Not part of the product.

## Screens

### Screen: Login
**Route/State:** x-show="page === 'login'"
**Components:**
- Logo and tagline "Show what you made this week."
- Email and password fields, "Log in" button
- Error alert "Those details don't match an account." (same text for wrong password and deactivated user)
- Help line: "No account? Ask an admin. Forgot your password? An admin can reset it."
**Interactions:**
- Submit → This Friday (or error alert)

### Screen: This Friday — Waiting (before reveal)
**Route/State:** x-show="page === 'friday'" with phase === 'waiting'
**Components:**
- Edition title "Friday #6 · 13 Nov" + status badge "Reveal on Friday"
- Mystery card: 5 stacked gift cards, "N projects are waiting…", reveal time and time left
- "Your projects for this Friday" grid (own projects only, "Only you can see these until the reveal"), each with View and Edit
**Interactions:**
- "+ Post a project" → Post project
- "See teasers" → Teasers
- View → Project detail; Edit → Post project (edit mode)

### Screen: This Friday — Open (voting)
**Route/State:** x-show="page === 'friday'" with phase === 'open'
**Components:**
- Status badge "Voting open"
- Vote card: close time (Sunday 23:59), progress bar "You voted in X of 4 categories", team turnout "9 of 16 voted", "Cast your votes" / "See your votes" button
- Tag filter chips (All + tags)
- Project card grid (1 / 2 / 3 columns): cover, photo count, "Yours" badge on own, title, tagline, author avatar + name, reaction counts (only non-zero, each with an accessible label)
**Interactions:**
- Tag chip → filter grid
- Card → Project detail
- "Cast your votes" → Vote

### Screen: This Friday — Closed (results) / Archive › Edition
**Route/State:** x-show="(page === 'friday' && phase === 'closed') || page === 'edition'"
**Components:**
- On `edition`: "← Archive" link and edition title
- Stats: Projects, Turnout "14 / 16 members voted", Reactions total
- Awards: one card per category; main award (Maker of the Week) is wider with a gold border; tie shows "Shared award (tie)" and all winning projects; each winner shows title, author, vote count
- All projects list with reaction totals
**Interactions:**
- Winner or list row → Project detail

### Screen: Project detail
**Route/State:** x-show="page === 'project'"
**Components:**
- "← Friday #6" back link
- Photo area with dot pager (up to 4 photos)
- Title, tagline; Edit and Delete buttons for the owner (hidden once voting closes)
- Author (link to profile), edition, tag badges
- Award badges (after close)
- Link buttons (Repo, Demo, Video, …)
- Story card (Markdown rendered)
- Reactions card: 6 emoji buttons with label and count, pressed state for own reactions, note "Anonymous. Nobody can see who reacted."; disabled on own project ("You can't react to your own project.") and before the reveal
**Interactions:**
- Reaction button → toggle own reaction on/off, count +1/-1
- Author → Profile
- Edit → Post project (edit mode); Delete → Delete project modal

### Screen: Vote
**Route/State:** x-show="page === 'vote'"
**Components:**
- Back link, title, rules line ("One vote per award. You can't vote for your own project. Votes are anonymous and final.")
- Category tabs (icon, or ✓ once voted)
- Category name + description
- Success alert when already voted in this category
- Project radio cards; own project disabled ("Your project"); all disabled after voting
- "Cast vote" button
**Interactions:**
- Tab → switch category
- Pick project → enable "Cast vote" → Confirm vote modal → vote saved, moves to next unvoted category, turnout +1 on the first vote

### Screen: Post / edit project
**Route/State:** x-show="page === 'post'"
**Components:**
- Info alert: which Friday it joins and that others see it at the reveal (edit mode: "You can edit it until voting closes")
- Title (max 80, required, inline error), Tagline (max 120, counter)
- Photos: up to 4 tiles with states Shrinking (spinner, original size) → Done (final KB size) → Error ("That file is not a photo. Use JPEG, PNG or WebP."); remove button per tile; hint about 300 KB and removed location data
- Story: Write / Preview tabs, Markdown hint
- Links: Repo, Demo, Video (optional URLs)
- Tags: toggle chips, up to 3
- Actions: Cancel, Post project / Save changes; Delete (edit mode)
**Interactions:**
- Add photo → simulated shrink → done (3rd add simulates the wrong-file error)
- Submit → toast → This Friday
- Delete → Delete project modal

### Screen: Teasers
**Route/State:** x-show="page === 'teasers'"
**Components:**
- Title "What I'm tinkering on" + subtitle
- Composer: avatar, textarea (140 max, counter turns warning above 130), "+ Photo" toggle, "Post teaser"
- Teaser feed: avatar, name (link to profile), time, text, optional photo, "Became: <project> →" chip when linked; own teasers have a ••• menu
**Interactions:**
- Post teaser → added at top, toast
- ••• → "Link to a project" (Link teaser modal) / "Delete"
- "Became" chip → Project detail

### Screen: Archive
**Route/State:** x-show="page === 'archive'"
**Components:**
- List of past editions (newest first): title, project count, turnout, Maker of the Week winner
- Skipped Friday row (dashed, "Skipped · holiday", no number)
- Phone: "Hall of Fame →" link
**Interactions:**
- Edition row → Archive › Edition (results)

### Screen: Hall of Fame
**Route/State:** x-show="page === 'hall'"
**Components:**
- Top 3 members by awards (1st has gold border): avatar, name, awards count, Maker of the Week count
- Timeline of Maker of the Week winners per edition
**Interactions:**
- Member card → Profile

### Screen: Profile
**Route/State:** x-show="page === 'profile'"
**Components:**
- Avatar, name, "Member since Friday #1"; "Edit profile" on own profile
- Stats: Show streak, Voter streak, Awards
- Badges grid: earned (with how it was earned) and locked (faded, "Locked: …")
- Awards won list (category, edition, project; shared awards marked)
- Projects grid
**Interactions:**
- "Edit profile" → Settings

### Screen: Settings (own account, "Me" tab on phone)
**Route/State:** x-show="page === 'settings'"
**Components:**
- Tabs: Profile, Password
- Profile: avatar (emoji or uploaded photo), "Pick an emoji", "Upload a photo", Name, Email (read-only, "Ask an admin to change your email."), Save
- Password: current, new ("At least 10 characters."), confirm, note "Changing your password logs you out on your other devices.", "Change password"
- Phone only: links My profile, Hall of Fame, Admin (admins), Log out
**Interactions:**
- "Pick an emoji" → Avatar picker modal
- "Upload a photo" → simulated shrink + save toast
- Save / Change password → toast

### Screen: Admin
**Route/State:** x-show="page === 'admin'" (admins only)
**Components:**
- Title + "Admins only" badge; tabs Members, Awards, Fridays
- **Members tab:** filter chips with counts (All, Members, Admins, Deactivated), "+ Add member"; rows: avatar, name ("You" badge), email, Role select (Member / Admin), Active switch, Edit, Reset password; deactivated rows faded; own row has Role and Active disabled; role guide text
- **Awards tab:** note "Changes apply from the next Friday that hasn't opened yet.", "+ Add award"; rows: icon, name, "Main award" badge, description, On/Off switch (not on the main award), Edit
- **Fridays tab:** upcoming Fridays (number + date, "This week" / "N projects waiting" / "Skipped · holiday"), Skip / Undo skip; the current Friday can't be skipped once open
**Interactions:**
- Role select change → saved at once, toast
- Active switch → deactivate (toast "… deactivated and logged out") / reactivate
- Edit → Member dialog (edit); Reset password key → Reset password dialog
- "+ Add member" → Member dialog (add)
- Award Edit / "+ Add award" → Award dialog
- Skip / Undo skip → Skip Friday modal; later Fridays are renumbered

## Modals
- **Member dialog:** add mode: Full name, Email (duplicate error "This email is already used."), Role (Member / Admin), Starting password + Generate, hint "Give it to them in person."; edit mode: Full name and Email only.
- **Reset password dialog:** "New password for <name>", password + Generate, hint "Their open sessions end.", Save.
- **Award dialog:** icon picker (8 emoji), Name (max 40), Short description (max 100).
- **Confirm vote:** "Vote for <project>?" for <category>, "You can't change it later. Nobody will know it was you."
- **Delete project:** "Its photos, reactions and votes are removed too. This can't be undone."
- **Skip Friday / Undo skip:** says how many waiting projects move to the next Friday.
- **Avatar picker:** grid of 12 emoji.
- **Link teaser:** list of the user's own projects.

## Shared Components
- **Top navbar** (desktop links, phone logo + avatar menu) and **bottom dock** (phone).
- **Project card** (cover, badges, title, tagline, author, reaction counts) — Friday grid.
- **Project row** (small cover, title, author, extra text) — results list, award winners, vote options.
- **Avatar** — emoji or uploaded photo; shown in navbar, cards, teasers, profile, admin rows.
- **Reaction button** — emoji + label + count, pressed state.
- **Edition status badge** — Reveal on Friday / Voting open / Results are in.
- **Toast** — top-center success message.
- **Bottom sheet modal on phone, centered on desktop** (daisyUI `modal-bottom sm:modal-middle`).

## Theme
- Custom daisyUI theme `showoff` (light only): primary violet #5847e8, secondary sunflower #ffc24b (awards, "Yours"), accent mint #2fb59f (teaser links), warm off-white base #f7f5f1, rounded boxes (1.25rem).
- Fonts: Bricolage Grotesque (headings), Plus Jakarta Sans (body).
- `prefers-reduced-motion` turns off the gift wiggle and other motion.

## Assumptions made in the prototype (autonomous mode)
- Skipped Fridays get no number; later Fridays are renumbered.
- Reactions can be taken back (toggle on/off). Several different emoji per member per project are allowed.
- Reactions are disabled before the reveal and on your own project; they stay open after voting closes.
- Tags: fixed list (hardware, code, art, cooking, 3D print, woodwork, music), up to 3 per project.
- Password rule: at least 10 characters. Changing your own password ends your other sessions; an admin reset ends all of that user's sessions.
- Email is changed only by an admin.
- Award category changes apply from the next Friday that has not opened yet. The main award (Maker of the Week) can be edited but not turned off.
- A Friday can be skipped only before it opens.
- Deleting a project also removes its reactions and vote counts.
- Hall of Fame ranks members by number of awards (shared awards count).
