import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { AVATAR_EMOJI, ROLES, type Role } from "../constants.ts";

const roleValues = Object.keys(ROLES) as [Role, ...Role[]];

export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role", { enum: roleValues }).notNull().default("member"),
  avatarEmoji: text("avatar_emoji").notNull().default(AVATAR_EMOJI[0]),
  avatarImage: text("avatar_image"),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  sessionVersion: integer("session_version").notNull().default(1),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
});

export type User = typeof users.$inferSelect;
