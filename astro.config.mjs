// @ts-check
import { rename, rmdir } from "node:fs/promises";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

/**
 * Cloudflare Pages shows the nearest `404.html` for an address that doesn't exist. Astro only
 * writes the English one there, and puts the others in `nl/404/index.html` and `fr/404/index.html`.
 * @type {import("astro").AstroIntegration}
 */
const translatedNotFoundPages = {
  name: "translated-not-found-pages",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      for (const locale of ["nl", "fr"]) {
        await rename(new URL(`${locale}/404/index.html`, dir), new URL(`${locale}/404.html`, dir));
        await rmdir(new URL(`${locale}/404/`, dir));
      }
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: "https://duncandevlaminck.be",
  output: "static",
  prefetch: {
    prefetchAll: false,
    defaultStrategy: "hover",
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en", "nl", "fr"],
  },
  integrations: [
    translatedNotFoundPages,
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en", nl: "nl-BE", fr: "fr-BE" } },
    }),
  ],
});
