// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import node from "@astrojs/node";

import tailwindcss from "@tailwindcss/vite";

// Login lifetime: 30 days, for both the cookie and the stored session.
const SESSION_SECONDS = 60 * 60 * 24 * 30;

export default defineConfig({
  output: "server",
  adapter: node({ mode: "standalone" }),

  // Dev server behind Caddy at test.hiyan.xyz.
  server: {
    allowedHosts: ["test.hiyan.xyz"],
  },

  // Sessions live in <DATA_DIR>/sessions. The driver module reads DATA_DIR at
  // server start (driver options set here would be frozen at build time).
  // Cookie: httpOnly is always on; `secure` is on in production by default.
  session: {
    driver: {
      entrypoint: new URL("./src/lib/session-driver.ts", import.meta.url),
    },
    cookie: { sameSite: "lax", maxAge: SESSION_SECONDS },
    ttl: SESSION_SECONDS,
  },

  fonts: [
    {
      provider: fontProviders.google(),
      name: "Bricolage Grotesque",
      cssVariable: "--astro-font-display",
      weights: [600, 800],
    },
    {
      provider: fontProviders.google(),
      name: "Plus Jakarta Sans",
      cssVariable: "--astro-font-body",
      weights: [400, 500, 600, 700],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
