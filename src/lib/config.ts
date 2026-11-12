import path from "node:path";

// Values are read from process.env when this module loads on the server,
// so the built server uses the environment it starts with (not build-time values).

// Folder for the SQLite database and other runtime data. Stored as an absolute path.
export const DATA_DIR: string = path.resolve(process.env.DATA_DIR ?? "./data");

// Folders inside DATA_DIR for login sessions and uploaded images.
export const SESSIONS_DIR: string = path.join(DATA_DIR, "sessions");
export const UPLOADS_DIR: string = path.join(DATA_DIR, "uploads");

// Password length limits (characters).
export const PASSWORD_MIN_LENGTH = 10;
export const PASSWORD_MAX_LENGTH = 200;

// Image limits: the browser shrinks to these, the server rejects above them.
export const IMAGE_MAX_BYTES: number = 300 * 1024;
export const IMAGE_MAX_SIDE = 1600;

// Time zone used for the weekly Friday schedule.
export const TEAM_TIMEZONE: string = process.env.TEAM_TIMEZONE ?? "UTC";
