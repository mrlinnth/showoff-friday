import path from "node:path";

// Values are read from process.env when this module loads on the server,
// so the built server uses the environment it starts with (not build-time values).

// Folder for the SQLite database and other runtime data. Stored as an absolute path.
export const DATA_DIR: string = path.resolve(process.env.DATA_DIR ?? "./data");

// Time zone used for the weekly Friday schedule.
export const TEAM_TIMEZONE: string = process.env.TEAM_TIMEZONE ?? "UTC";
