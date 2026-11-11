import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { DATA_DIR } from "../config";
import * as schema from "./schema";

fs.mkdirSync(DATA_DIR, { recursive: true });

const sqlite = new Database(path.join(DATA_DIR, "app.db"));
sqlite.pragma("journal_mode = WAL");
sqlite.pragma("foreign_keys = ON");
sqlite.pragma("busy_timeout = 5000");

export const db = drizzle(sqlite, { schema });

// Run migrations only when some have been generated. Resolved from the
// working directory so it works in dev and in Docker.
const migrationsFolder = path.resolve(process.cwd(), "drizzle");
if (fs.existsSync(path.join(migrationsFolder, "meta", "_journal.json"))) {
  migrate(db, { migrationsFolder });
}
