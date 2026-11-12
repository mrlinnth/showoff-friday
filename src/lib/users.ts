import { eq } from "drizzle-orm";
import type { NavUser } from "../components/types";
import type { Role } from "./constants";
import { db } from "./db";
import { users, type User } from "./db/schema";

export type SessionUser = NavUser & { email: string; role: Role };

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function findUserByEmail(email: string): User | undefined {
  return db
    .select()
    .from(users)
    .where(eq(users.email, normalizeEmail(email)))
    .get();
}

export function findUserById(id: number): User | undefined {
  return db.select().from(users).where(eq(users.id, id)).get();
}

interface NewUser {
  name: string;
  email: string;
  passwordHash: string;
  role?: Role;
}

// Stores the trimmed name and the normalized email. Throws if the email exists.
export function createUser(input: NewUser): User {
  return db
    .insert(users)
    .values({
      name: input.name.trim(),
      email: normalizeEmail(input.email),
      passwordHash: input.passwordHash,
      role: input.role ?? "member",
    })
    .returning()
    .get();
}

// The image URL is built by the uploads task; the file name is kept for now.
export function toNavUser(user: User): SessionUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isAdmin: user.role === "admin",
    avatar: user.avatarImage
      ? { kind: "image", url: `/uploads/${user.avatarImage}` }
      : { kind: "emoji", emoji: user.avatarEmoji },
  };
}
