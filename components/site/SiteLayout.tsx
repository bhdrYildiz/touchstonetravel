import type { ReactNode } from "react";
import { destinations } from "@/data/tours/catalog";
import { languageAbbreviations, languageNames, messages, supportedLocales, type Locale } from "@/i18n/locales";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { PageMotion } from "./PageMotion";

type SiteLayoutProps = {
  lang: Locale;
  languagePath: (locale: Locale) => string;
  overlayHeader?: boolean;
  children: ReactNode;
};

export function SiteLayout({ lang, languagePath, overlayHeader = false, children }: SiteLayoutProps) {
  const copy = messages[lang];
  const home = `/${lang}`;

  return (
    <>
      <Navbar
        overlay={overlayHeader}
        lang={lang}
        home={home}
        copy={{
          navigation: copy.navigation,
          language: copy.language,
          menu: copy.menu,
          close: copy.navbar.close,
          plan: copy.planTrip,
          destinations: copy.navbar.destinations,
          allDestinations: copy.destinationPages.all,
        }}
        primaryLinks={[
          { href: `${home}/destinations`, label: copy.navbar.destinations },
          { href: `${home}/tours`, label: copy.navbar.experiences },
          { href: `${home}/mice`, label: "MICE" },
          { href: `${home}/about`, label: copy.navbar.about },
        ]}
        quickLinks={[
          { href: `${home}/blog`, label: copy.blog.title },
          { href: `${home}/tour-packages`, label: copy.tourPackages.title },
        ]}
        languages={supportedLocales.map((locale) => ({
          code: locale,
          abbreviation: languageAbbreviations[locale],
          label: languageNames[locale],
          href: languagePath(locale),
        }))}
        destinationCards={Object.entries(destinations).map(([key, destination]) => ({
          href: `${home}/destinations/${key}`,
          label: destination[lang],
          image: destination.image,
        }))}
      />
      <PageMotion>{children}</PageMotion>
      <Footer lang={lang} />
    </>
  );
}
