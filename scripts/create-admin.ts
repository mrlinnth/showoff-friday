// Creates the first admin. Run: npm run create-admin -- --email a@b.c --name "Sam"
// Runs under plain Node (it strips types), so project imports use ".ts".
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { parseArgs } from "node:util";
import { Writable } from "node:stream";
import Database from "better-sqlite3";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { DATA_DIR } from "../src/lib/config.ts";
import { checkPasswordRule, hashPassword } from "../src/lib/passwords.ts";
import * as schema from "../src/lib/db/schema.ts";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function fail(message: string): never {
  console.error(`Error: ${message}`);
  process.exit(1);
}

const { values } = parseArgs({
  options: {
    email: { type: "string" },
    name: { type: "string" },
  },
});

const email = values.email?.trim().toLowerCase() ?? "";
const name = values.name?.trim() ?? "";

if (!EMAIL_PATTERN.test(email)) {
  fail('Give a valid email with --email, for example --email "a@b.c".');
}
if (name.length < 1 || name.length > 60) {
  fail("Give a name of 1 to 60 characters with --name.");
}

// Typed characters are not echoed: readline writes to this stream, which drops them.
const hiddenOutput = new Writable({
  write(_chunk, _encoding, callback): void {
    callback();
  },
});
const lines = readline
  .createInterface({
    input: process.stdin,
    output: hiddenOutput,
    terminal: process.stdin.isTTY,
  })
  [Symbol.asyncIterator]();

async function ask(prompt: string): Promise<string> {
  process.stdout.write(prompt);
  const next = await lines.next();
  process.stdout.write("\n");
  if (next.done) fail("No password given.");
  return next.value;
}

const password = await ask("Password: ");
const ruleError = checkPasswordRule(password);
if (ruleError) fail(ruleError);
if ((await ask("Repeat password: ")) !== password) {
  fail("The passwords don't match.");
}

fs.mkdirSync(DATA_DIR, { recursive: true });
const sqlite = new Database(path.join(DATA_DIR, "app.db"));
sqlite.pragma("journal_mode = WAL");
sqlite.pragma("foreign_keys = ON");
sqlite.pragma("busy_timeout = 5000");
const db = drizzle(sqlite, { schema });

migrate(db, { migrationsFolder: path.resolve(process.cwd(), "drizzle") });

const existing = db
  .select({ id: schema.users.id })
  .from(schema.users)
  .where(eq(schema.users.email, email))
  .get();
if (existing) fail(`A user with the email ${email} already exists.`);

db.insert(schema.users)
  .values({
    name,
    email,
    passwordHash: await hashPassword(password),
    role: "admin",
  })
  .run();

sqlite.close();
console.log(`Admin created: ${name} <${email}>`);
process.exit(0);
