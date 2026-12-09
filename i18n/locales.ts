import { de } from "./messages/de";
import { en } from "./messages/en";
import { es } from "./messages/es";
import { fr } from "./messages/fr";
import { ru } from "./messages/ru";
import { tr } from "./messages/tr";

export const languageNames = { en: "English", tr: "Türkçe", ru: "Русский", fr: "Français", es: "Español", de: "Deutsch" };
export type Locale = keyof typeof languageNames;
export const languageAbbreviations: Record<Locale, string> = { en: "GB", tr: "TR", ru: "RU", fr: "FR", es: "ES", de: "DE" };

export const messages: Record<Locale, typeof en> = { en, tr, es, fr, ru, de };
export const defaultLocale = "en" satisfies Locale;
export const supportedLocales = Object.keys(languageNames) as Locale[];

export function isLocale(value: string): value is Locale {
  return Object.hasOwn(languageNames, value);
}
