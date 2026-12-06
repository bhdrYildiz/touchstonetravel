import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import { TripShowcase } from "@/components/Home/TripShowcase";
import { SiteLayout } from "@/components/Layout/SiteLayout";
import { destinationStories } from "@/data/destinations";
import { destinations, tourPath, tours } from "@/data/tours";
import { isLocale, messages } from "@/i18n/locales";

const highlightImages: Partial<Record<keyof typeof destinations, string>> = {
  cappadocia: "/images/balon2.jpg",
  istanbul: "/images/yarimada.jpg",
  cyprus: "/images/kibris.jpg",
};

export const instant = false;

export function generateStaticParams() {
  return Object.keys(destinations).map((slug) => ({ slug }));
}

async function resolveDestination(params: PageProps<"/[lang]/destinations/[slug]">["params"]) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !Object.hasOwn(destinations, slug)) notFound();
  const key = slug as keyof typeof destinations;
  return { lang, key, destination: destinations[key], story: destinationStories[key][lang] };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/destinations/[slug]">) {
  const { lang, destination, story } = await resolveDestination(params);
  return { title: `${destination[lang]} | Touchstone Travel`, description: story.paragraphs[0] };
}

export default async function DestinationPage({ params }: PageProps<"/[lang]/destinations/[slug]">) {
  const { lang, key, destination, story } = await resolveDestination(params);
  const copy = messages[lang];
  const related = tours.filter((tour) => tour.destination === key);

  return (
    <SiteLayout lang={lang} languagePath={(locale) => `/${locale}/destinations/${key}`}>
      <main className="bg-white">
        <section aria-labelledby="destination-title" className="bg-off-white px-4 pt-8 pb-12 sm:px-6 lg:pb-16">
          <div className="mx-auto max-w-7xl">
            <Link href={`/${lang}/destinations`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy underline-offset-4 hover:underline focus-visible:outline-2">
              <FiArrowLeft aria-hidden="true" />{copy.navbar.destinations}
            </Link>
            <h1 id="destination-title" className="mt-4 border-l-2 border-apricot pl-4 text-5xl font-bold tracking-tight text-navy sm:text-7xl">{destination[lang]}</h1>
            <div className="relative mt-6 aspect-[4/3] bg-sand sm:aspect-[2.25/1]">
              <Image src={destination.image} alt="" fill preload sizes="(min-width: 1280px) 1232px, 100vw" className="object-cover" />
            </div>
          </div>
        </section>
        <section aria-labelledby="region-story" className="border-t border-sand px-4 py-14 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-3xl">
            <h2 id="region-story" className="border-l-2 border-apricot pl-4 text-3xl font-bold leading-tight tracking-tight text-navy sm:text-5xl">
              {story.headline}
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink sm:text-xl">
              {story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <Link href={`/${lang}#tour-search`} className="btn btn-primary mt-7 gap-3">
              {copy.planTrip}<FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </section>

        {related.length > 0 && (
          <TripShowcase
            copy={{ ...copy.tripShowcase, title: copy.destinationPages.experiences, description: copy.destinationPages.showcaseIntro }}
            trips={related.map((tour) => ({
              href: tourPath(tour, lang),
              title: tour.translations[lang].title,
              summary: tour.translations[lang].summary,
              image: destination.image,
              destination: destination[lang],
            }))}
          />
        )}

        <section aria-labelledby="region-highlights" className="bg-off-white px-4 py-14 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 id="region-highlights" className="mb-7 border-b border-sand pb-5 text-3xl font-bold tracking-tight text-navy sm:mb-10 sm:text-5xl">
              {copy.destinationPages.highlights}
            </h2>
            <div className="grid items-start gap-7 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
              <div className="relative aspect-[16/10] bg-sand lg:aspect-[5/4]">
                <Image src={highlightImages[key] ?? destination.image} alt="" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover" />
              </div>
              <div className="border-t border-sand">
                {story.highlights.map(({ title, description }, index) => (
                  <details key={title} name="region-highlights" open={index === 0} className="group border-b border-sand">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-xl font-semibold text-navy marker:content-none focus-visible:outline-2 focus-visible:outline-offset-2 sm:py-5 sm:text-2xl [&::-webkit-details-marker]:hidden">
                      {title}
                      <FiChevronDown aria-hidden="true" className="size-5 shrink-0 group-open:rotate-180 motion-safe:transition-transform" />
                    </summary>
                    <p className="max-w-prose pb-5 pr-7 leading-relaxed text-ink sm:text-lg">{description}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
