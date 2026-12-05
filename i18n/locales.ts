import { en } from "./messages/en";
import { tr } from "./messages/tr";

export const languageNames = { en: "English", tr: "Türkçe" };
export type Locale = keyof typeof languageNames;

export const messages: Record<Locale, typeof en> = { en, tr };
export const defaultLocale = "en" satisfies Locale;
export const supportedLocales = Object.keys(languageNames) as Locale[];

export function isLocale(value: string): value is Locale {
  return Object.hasOwn(languageNames, value);
}
