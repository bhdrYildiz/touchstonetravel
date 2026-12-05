import type { ReactNode } from "react";
import { languageNames, messages, supportedLocales, type Locale } from "@/i18n/locales";

import { homeTours, tourPath } from "@/data/tours";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

type SiteLayoutProps = {
  lang: Locale;
  languagePath: (locale: Locale) => string;
  overlayHeader?: boolean;
  children: ReactNode;
};

export function SiteLayout({ lang, languagePath, overlayHeader = false, children }: SiteLayoutProps) {
  const copy = messages[lang];
  const home = `/${lang}`;
  const tourList = `/${lang}/tours`;

  return (
    <>
      <Navbar
        overlay={overlayHeader}
        lang={lang}
        currentPath={languagePath(lang)}
        home={home}
        tourList={tourList}
        copy={{
          home: copy.home,
          tours: copy.tours,
          menu: copy.menu,
          navigation: copy.navigation,
          language: copy.language,
          plan: copy.planTrip,
          explore: copy.explore,
        }}
        languages={supportedLocales.map((locale) => ({
          code: locale,
          label: languageNames[locale],
          href: languagePath(locale),
        }))}
        featured={homeTours.slice(0, 2).map((tour) => ({
          title: tour.translations[lang].title,
          href: tourPath(tour, lang),
        }))}
      />
      {children}
      <Footer lang={lang} />
    </>
  );
}
