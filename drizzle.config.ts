import path from "node:path";
import { defineConfig } from "drizzle-kit";
import { DATA_DIR } from "./src/lib/config";

export default defineConfig({
  dialect: "sqlite",
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: path.join(DATA_DIR, "app.db"),
  },
});
