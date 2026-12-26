import type { Locale } from "./locales";

type LocalizedSegment = Record<Locale, string>;

export const routeSegments = {
  about: { en: "about", tr: "hakkimizda", ru: "o-nas", fr: "a-propos", es: "sobre-nosotros", de: "ueber-uns" },
  contact: { en: "contact", tr: "iletisim", ru: "kontakty", fr: "contact", es: "contacto", de: "kontakt" },
  blog: { en: "blog", tr: "blog", ru: "blog", fr: "blog", es: "blog", de: "blog" },
  destinations: { en: "destinations", tr: "destinasyonlar", ru: "napravleniya", fr: "destinations", es: "destinos", de: "reiseziele" },
  tours: { en: "tours", tr: "turlar", ru: "tury", fr: "excursions", es: "excursiones", de: "touren" },
  mice: { en: "mice", tr: "kurumsal-etkinlikler", ru: "delovye-meropriyatiya", fr: "evenements-professionnels", es: "eventos-corporativos", de: "firmenveranstaltungen" },
  "tour-packages": { en: "tour-packages", tr: "tur-paketleri", ru: "turpakety", fr: "circuits", es: "paquetes-de-viaje", de: "reisepakete" },
  "plan-your-trip": { en: "plan-your-trip", tr: "seyahat-planla", ru: "plan-poezdki", fr: "planifier-votre-voyage", es: "planifica-tu-viaje", de: "reise-planen" },
  faq: { en: "faq", tr: "sik-sorulan-sorular", ru: "chastye-voprosy", fr: "questions-frequentes", es: "preguntas-frecuentes", de: "haeufige-fragen" },
  "privacy-policy": { en: "privacy-policy", tr: "gizlilik-politikasi", ru: "politika-konfidentsialnosti", fr: "politique-de-confidentialite", es: "politica-de-privacidad", de: "datenschutz" },
  "cancellations-and-refunds": { en: "cancellations-and-refunds", tr: "iptal-ve-iade", ru: "otmena-i-vozvrat", fr: "annulations-et-remboursements", es: "cancelaciones-y-reembolsos", de: "stornierung-und-erstattung" },
  "terms-of-use": { en: "terms-of-use", tr: "kullanim-kosullari", ru: "usloviya-ispolzovaniya", fr: "conditions-d-utilisation", es: "condiciones-de-uso", de: "nutzungsbedingungen" },
} satisfies Record<string, LocalizedSegment>;

export type SiteSection = keyof typeof routeSegments;

export const detailSegments: Partial<Record<SiteSection, Record<string, LocalizedSegment>>> = {
  destinations: {
    cappadocia: { en: "cappadocia", tr: "kapadokya", ru: "kappadokiya", fr: "cappadoce", es: "capadocia", de: "kappadokien" },
    istanbul: { en: "istanbul", tr: "istanbul", ru: "stambul", fr: "istanbul", es: "estambul", de: "istanbul" },
    cyprus: { en: "cyprus", tr: "kibris", ru: "kipr", fr: "chypre", es: "chipre", de: "zypern" },
    fethiye: { en: "fethiye", tr: "fethiye", ru: "fethie", fr: "fethiye", es: "fethiye", de: "fethiye" },
    antalya: { en: "antalya", tr: "antalya", ru: "antalya", fr: "antalya", es: "antalya", de: "antalya" },
    pamukkale: { en: "pamukkale", tr: "pamukkale", ru: "pamukkale", fr: "pamukkale", es: "pamukkale", de: "pamukkale" },
    izmir: { en: "izmir", tr: "izmir", ru: "izmir", fr: "izmir", es: "esmirna", de: "izmir" },
  },
  "tour-packages": {
    "beauties-of-turkiye": {
      en: "beauties-of-turkiye", tr: "turkiyenin-guzellikleri", ru: "krasoty-turtsii",
      fr: "beautes-de-la-turquie", es: "bellezas-de-turquia", de: "schoenheiten-der-tuerkei",
    },
    "istanbul-cappadocia": {
      en: "istanbul-cappadocia", tr: "istanbul-kapadokya", ru: "stambul-kappadokiya",
      fr: "istanbul-cappadoce", es: "estambul-capadocia", de: "istanbul-kappadokien",
    },
    "magnificent-turkiye": {
      en: "magnificent-turkiye", tr: "muhtesem-turkiye", ru: "velikolepnaya-turtsiya",
      fr: "magnifique-turquie", es: "magnifica-turquia", de: "prachtvolle-tuerkei",
    },
  },
};

export function sitePath(lang: Locale, section: SiteSection, slug?: string) {
  const base = `/${lang}/${routeSegments[section][lang]}`;
  return slug ? `${base}/${detailSegments[section]?.[slug]?.[lang] ?? slug}` : base;
}
