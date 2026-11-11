# Product Requirements Document
Generated: 2026-11-11
Confirmed by developer: yes (autonomous mode; assumptions listed at the end)

## Overview
Showoff Friday is a small team website where members show off their personal or hobby projects and creations every Friday. Members react and vote anonymously, and small game elements (awards, streaks, badges, teasers) make it fun to take part. The UI is simple but creative, and mobile first.

## Problem
The team has few casual ways to bond or to share what they build outside work. People tinker on side projects, but nobody sees them. A weekly ritual with low effort and a bit of play gives members a reason to experiment and to share.

## Target Users
- **Members (10–20 people, one team):** post projects, react, vote, and post teasers. They mostly use their phones, often during the Friday session.
- **Admin:** creates and manages accounts and award categories, and can skip a Friday. Admins are members too.

There are no public visitors. Every page except login needs a login.

## Core Features

### Accounts & admin
**Scope:** Login with email and password. There is no self-registration and no password-reset email (as in quest-board). Admins add members (name, email, starting password with a Generate button), edit them, change roles (member, admin), deactivate or reactivate them, and reset passwords that they hand over in person. Deactivated users cannot log in. Every user can change their own name, avatar (an emoji or uploaded image), and password. A CLI command (`npm run create-admin`) creates the first admin.
**Dependencies:** None
**Priority:** 1

### Projects
**Scope:** A member posts a project with a title, a short tagline, a story (plain text or simple Markdown), up to 4 images, optional links (repo, demo, video), and a few tags (for example hardware, code, art, cooking, 3D print). Images are resized and compressed in the browser to WebP before upload, so each one stays in KB (see CONSTRAINTS). Owners can edit or delete their own projects until voting for that edition closes. Each project belongs to one Friday edition.
**Dependencies:** Accounts & admin
**Priority:** 1

### Friday editions
**Scope:** Each Friday is one edition (for example "Friday #7 · 14 Nov"). Projects posted from Saturday to Thursday join the coming Friday's edition. They stay hidden from other members until the Friday reveal ("3 projects are waiting…"), which builds suspense. On Friday the edition opens: members see all projects in that edition, react, and vote. Voting closes at the end of Sunday in team time, and then the results and awards show. An archive lists past editions with their winners. Admins can skip a Friday (holiday), and its projects move to the next edition.
**Dependencies:** Projects
**Priority:** 1

### Anonymous reactions
**Scope:** Members react to projects with a fixed set of emoji (for example 🔥 🤯 😂 🛠️ ❤️ 🎨), and each project shows the counts. Nobody, including admins and anyone with database access, can find out who reacted with what (see the anonymity rule in CONSTRAINTS). Members cannot react to their own projects.
**Dependencies:** Friday editions
**Priority:** 1

### Anonymous votes & awards
**Scope:** In each open edition, a member gets one vote per award category. Categories include "Maker of the Week" (the main award) plus admin-managed fun ones such as "Most Chaotic", "Most Useful", and "Most Beautiful". Members cannot vote for their own project, and votes are final once cast. Tallies stay hidden until voting closes. Then the edition shows the winner per category; a tie gives a shared award. Nobody, including admins and anyone with database access, can find out who voted for what. The edition page shows only the turnout ("12 of 16 voted").
**Dependencies:** Friday editions
**Priority:** 1

### Teaser board
**Scope:** A "What I'm tinkering on" board with short one-line teasers (up to about 140 characters and an optional image). Members can post any time, under their name. A teaser can later be linked to the project it became. This lowers the bar to share unfinished things and builds hype before Friday.
**Dependencies:** Accounts & admin
**Priority:** 2

### Profiles, streaks & badges
**Scope:** Each member has a profile page with their avatar, projects, awards won, and badges. A streak counts back-to-back non-skipped editions in which the member posted a project. A voter streak counts back-to-back editions in which they voted. Badges are fixed and code-defined, for example First Show, 3-Week Streak, Award Winner, Crowd Favourite (most reactions in an edition), and Faithful Voter. A small Hall of Fame shows past award winners.
**Dependencies:** Anonymous votes & awards, Anonymous reactions
**Priority:** 2

## Out of Scope
- Native mobile app (the site must be mobile first and responsive)
- Comments
- Notifications of any kind (email, push, in-app)
- Self-registration, public pages, or public login (no outside visitors)
- Password-reset email, SSO, two-factor login
- Multi-team or multi-tenant use
- A CMS (Sveltia CMS was dropped, see CONSTRAINTS › Ruled Out)

## Success Criteria
- At least 4 project posts in the first month
- Most of the team (more than half of active members) votes in each edition
- Live within 7 days of 2026-11-11 (target: Friday 2026-11-20 at the latest)

## References
None yet. Login and account management follow the quest-board project (`~/work/yan/quest-board`, "Accounts & roles").

## Assumptions (autonomous mode)
- Submission window, reveal on Friday, and voting until the end of Sunday are guesses. Feature-planner should confirm them.
- Projects are hidden until the Friday reveal. Teasers are the way to share early.
- The emoji set, award names, and badge list above are starting values, not final.
- One project per member per edition is not enforced; members can post several.

## Prototype decisions (2026-11-11, autonomous mode)
The prototype (`ai/prototype/index.html`, `blueprint.md`) added these details. Feature-planner should confirm them.
- Look: clean and friendly, light theme only, bottom tabs on phone, top nav on desktop.
- Skipped Fridays get no number. A Friday can be skipped only before it opens.
- Reactions can be taken back. They are closed before the reveal and stay open after voting closes.
- Tags come from a fixed list, up to 3 per project.
- Password rule: at least 10 characters. Changing your own password ends your other sessions.
- Only an admin changes a member's email.
- Award category changes apply from the next Friday that has not opened. The main award cannot be turned off.
- Hall of Fame ranks members by awards won and lists every Maker of the Week.
