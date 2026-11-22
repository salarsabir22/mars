import { defineRouting } from "next-intl/routing";

/**
 * English only. The locale segment stays in the routing config because the whole
 * app is built around it, but the default prefix is elided: every page is
 * `/catalogue`, not `/en/catalogue`.
 */
export const routing = defineRouting({
  locales: ["en"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
