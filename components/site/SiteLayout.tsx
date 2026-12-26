import type { ReactNode } from "react";
import { destinations } from "@/data/tours/catalog";
import { languageAbbreviations, languageNames, messages, supportedLocales, type Locale } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { PageLoading, type LoadingContent } from "./PageLoading";
import { PageMotion } from "./PageMotion";

type SiteLayoutProps = {
  lang: Locale;
  languagePath: (locale: Locale) => string;
  loading: LoadingContent;
  overlayHeader?: boolean;
  children: ReactNode;
};

export function SiteLayout({ lang, languagePath, loading, overlayHeader = false, children }: SiteLayoutProps) {
  const copy = messages[lang];
  const home = `/${lang}`;

  return (
    <PageLoading key={languagePath(lang).split(/[?#]/, 1)[0]} lang={lang} {...loading}>
      <Navbar
        overlay={overlayHeader}
        lang={lang}
        home={home}
        planHref={sitePath(lang, "plan-your-trip")}
        destinationsHref={sitePath(lang, "destinations")}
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
          { href: sitePath(lang, "destinations"), label: copy.navbar.destinations },
          { href: sitePath(lang, "tours"), label: copy.navbar.experiences },
          { href: sitePath(lang, "mice"), label: "MICE" },
          { href: sitePath(lang, "about"), label: copy.navbar.about },
          { href: sitePath(lang, "contact"), label: copy.contact.title },
        ]}
        quickLinks={[
          { href: sitePath(lang, "blog"), label: copy.blog.title },
          { href: sitePath(lang, "tour-packages"), label: copy.tourPackages.title },
        ]}
        languages={supportedLocales.map((locale) => ({
          code: locale,
          abbreviation: languageAbbreviations[locale],
          label: languageNames[locale],
          href: languagePath(locale),
        }))}
        destinationCards={Object.entries(destinations).map(([key, destination]) => ({
          href: sitePath(lang, "destinations", key),
          label: destination[lang],
          image: destination.image,
        }))}
      />
      <PageMotion>{children}</PageMotion>
      <Footer lang={lang} />
    </PageLoading>
  );
}
