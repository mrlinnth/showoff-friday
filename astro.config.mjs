// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import node from "@astrojs/node";

import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "server",
  adapter: node({ mode: "standalone" }),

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
