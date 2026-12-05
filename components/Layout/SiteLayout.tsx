import type { ReactNode } from "react";
import { destinations } from "@/data/tours";
import { languageNames, messages, supportedLocales, type Locale } from "@/i18n/locales";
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
          allTours: copy.featuredDestinations.allTours,
        }}
        primaryLinks={[
          { href: `${home}#featured-destinations`, label: copy.navbar.destinations },
          { href: `${home}#experience-catalog`, label: copy.navbar.experiences },
          { href: `${home}#why-us`, label: copy.navbar.about },
        ]}
        quickLinks={[
          { href: `${home}/tours`, label: copy.tours },
          { href: `${home}#blog`, label: copy.blog.title },
          { href: `${home}#guest-reviews`, label: copy.footer.reviews },
        ]}
        languages={supportedLocales.map((locale) => ({
          code: locale,
          label: languageNames[locale],
          href: languagePath(locale),
        }))}
        destinationCards={Object.entries(destinations).map(([key, destination]) => ({
          href: `${home}/tours?destination=${key}`,
          label: destination[lang],
          image: destination.image,
        }))}
      />
      {children}
      <Footer lang={lang} />
    </>
  );
}
