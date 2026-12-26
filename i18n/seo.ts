import type { Metadata } from "next";
import { defaultLocale, supportedLocales, type Locale } from "./locales";

export function pageAlternates(lang: Locale, pathForLocale: (locale: Locale) => string): Metadata["alternates"] {
  return {
    canonical: pathForLocale(lang),
    languages: {
      ...Object.fromEntries(supportedLocales.map((locale) => [locale, pathForLocale(locale)])),
      "x-default": pathForLocale(defaultLocale),
    },
  };
}
