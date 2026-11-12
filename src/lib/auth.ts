import type { AstroSession } from "astro";
import { eq, sql } from "drizzle-orm";
import { db } from "./db";
import { users, type User } from "./db/schema";
import { findUserById, toNavUser, type SessionUser } from "./users";

// Regenerates the session id (stops session fixation), then stores the user.
export async function startSession(
  session: AstroSession,
  user: User,
): Promise<void> {
  await session.regenerate();
  session.set("userId", user.id);
  session.set("sessionVersion", user.sessionVersion);
}

export function endSession(session: AstroSession): void {
  session.destroy();
}

// Returns the logged-in user, or null. A stale session (user missing,
// inactive, or version changed) is destroyed.
export async function loadSessionUser(
  session: AstroSession | undefined,
): Promise<SessionUser | null> {
  if (!session) return null;
  const userId = await session.get("userId");
  if (userId === undefined) return null;

  const sessionVersion = await session.get("sessionVersion");
  const user = findUserById(userId);
  if (!user?.active || user.sessionVersion !== sessionVersion) {
    session.destroy();
    return null;
  }
  return toNavUser(user);
}

// Ends all sessions of a user on their next request. Returns the new version
// so a caller can keep its own current session alive.
export function bumpSessionVersion(userId: number): number {
  const row = db
    .update(users)
    .set({ sessionVersion: sql`${users.sessionVersion} + 1` })
    .where(eq(users.id, userId))
    .returning({ sessionVersion: users.sessionVersion })
    .get();
  return row.sessionVersion;
}
