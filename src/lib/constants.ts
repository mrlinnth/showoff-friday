// Phases of a weekly edition, with the label shown to members.
export const EDITION_PHASES = {
  waiting: "Reveal on Friday",
  open: "Voting open",
  closed: "Results are in",
} as const;

export type EditionPhase = keyof typeof EDITION_PHASES;

// Main navigation. `icon` is a short name the UI maps to an icon.
export const NAV_ITEMS = [
  { key: "this-friday", label: "This Friday", href: "/", icon: "home" },
  { key: "teasers", label: "Teasers", href: "/teasers", icon: "sparkles" },
  { key: "archive", label: "Archive", href: "/archive", icon: "archive" },
  {
    key: "hall-of-fame",
    label: "Hall of Fame",
    href: "/hall-of-fame",
    icon: "trophy",
  },
] as const;

// User roles, with the label and the guide text shown to admins.
export const ROLES = {
  member: {
    label: "Member",
    guide: "Members post, react and vote.",
  },
  admin: {
    label: "Admin",
    guide: "Admins also manage members, award categories and Fridays.",
  },
} as const;

export type Role = keyof typeof ROLES;

// Emoji a user can pick as an avatar. The first one is the default.
export const AVATAR_EMOJI = [
  "🦊",
  "🐙",
  "🦉",
  "🐢",
  "🦄",
  "🐝",
  "🌵",
  "🍄",
  "🚀",
  "🎸",
  "🧁",
  "🤖",
] as const;

export type AvatarEmoji = (typeof AVATAR_EMOJI)[number];

// Fixed app routes. Member profiles use a function because they need an id.
export const ROUTES = {
  postProject: "/projects/new",
  settings: "/settings",
  admin: "/admin",
  memberProfile: (id: number): string => `/members/${String(id)}`,
} as const;
