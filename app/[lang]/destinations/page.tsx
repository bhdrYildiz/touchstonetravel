import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowUpRight } from "react-icons/fi";
import { PageHero } from "@/components/site/PageHero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { destinations } from "@/data/tours/catalog";
import { isLocale, messages } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { pageAlternates } from "@/i18n/seo";
import { RouteIdeas } from "./_components/RouteIdeas";

export async function generateMetadata({ params }: PageProps<"/[lang]/destinations">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return {
    title: messages[lang].navbar.destinations, description: messages[lang].destinationPages.intro,
    alternates: pageAlternates(lang, (locale) => sitePath(locale, "destinations")),
  };
}

export default async function DestinationsPage({ params }: PageProps<"/[lang]/destinations">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = messages[lang];
  const cover = "/images/balon4.jpg";
  return (
    <SiteLayout lang={lang} languagePath={(locale) => sitePath(locale, "destinations")}
      loading={{ title: copy.navbar.destinations, description: copy.destinationPages.intro, photo: cover }}>
      <main className="smooth-section-scroll">
        <PageHero
          title={copy.navbar.destinations}
          description={copy.destinationPages.intro}
          action={{ href: "#destination-list", label: copy.destinationPages.browse }}
          image={{ src: cover }}
        />
        <section id="destination-list" aria-labelledby="destination-list-title" className="scroll-mt-5 bg-white px-4 py-14 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <h2 id="destination-list-title" className="border-b border-sand pb-5 text-3xl font-bold tracking-tight text-navy sm:text-5xl">{copy.destinationPages.prompt}</h2>
            <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
              {Object.entries(destinations).map(([slug, destination], index) => (
                <li key={slug} className={index < 2 || index >= 5 ? "lg:col-span-3" : "lg:col-span-2"}>
                  <Link href={sitePath(lang, "destinations", slug)} className="group block border border-sand bg-off-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
                    <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                      <Image src={destination.image} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                    </div>
                    <h3 className="flex items-center justify-between gap-4 border-t border-sand px-4 py-4 text-2xl font-semibold text-navy sm:px-5">
                      {destination[lang]}<FiArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
                    </h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <RouteIdeas lang={lang} />
      </main>
    </SiteLayout>
  );
}
