export type AvatarValue =
  { kind: "emoji"; emoji: string } | { kind: "image"; url: string };

export type AvatarSize = "sm" | "md" | "lg";

export interface PersonSummary {
  id: number;
  name: string;
  avatar: AvatarValue;
}

export interface ReactionTally {
  emoji: string;
  label: string;
  count: number;
}
