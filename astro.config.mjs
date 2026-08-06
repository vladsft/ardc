// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // TODO: set the real domain once known, e.g. "https://www.ardc.ro"
  site: "https://ardc.pages.dev",
  trailingSlash: "always",
  i18n: {
    defaultLocale: "ro",
    locales: ["ro", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "ro",
        locales: { ro: "ro-RO", en: "en-US" },
      },
    }),
  ],
});
