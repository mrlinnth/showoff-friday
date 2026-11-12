import fsLite from "unstorage/drivers/fs-lite";
import { SESSIONS_DIR } from "./config";

// Session driver loaded by Astro. Astro freezes driver options at build time,
// so the folder is read here, when the server starts, from the runtime DATA_DIR.
export default function createSessionDriver(): ReturnType<typeof fsLite> {
  return fsLite({ base: SESSIONS_DIR });
}
