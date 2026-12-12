// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";
import astroMermaid from "astro-mermaid";

import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  site: "https://v4.sijalmanandhar.com.np/",
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap(), astroMermaid()],
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),
});
