// Astro's generated types come from tsconfig `include` (.astro/types.d.ts).
import type { SessionUser } from "./lib/users";

declare global {
  namespace App {
    interface Locals {
      user: SessionUser | null;
    }
    interface SessionData {
      userId: number;
      sessionVersion: number;
    }
  }
}
