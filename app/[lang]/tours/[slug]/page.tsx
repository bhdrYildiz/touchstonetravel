import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowDown, FiArrowLeft, FiArrowUpRight, FiCheck, FiChevronDown, FiCompass, FiInfo, FiMap, FiMapPin, FiNavigation, FiSun } from "react-icons/fi";
import { SiteLayout } from "@/components/Layout/SiteLayout";
import { TourGallery } from "@/components/TourGallery";
import { TourEnquiry } from "@/components/TourEnquiry";
import { destinationPhotoPath, tourPhoto } from "@/data/destinations";
import { destinations, tourPath, tours } from "@/data/tours";
import { isLocale, messages } from "@/i18n/locales";

const tourColumns = "mx-auto grid max-w-7xl gap-7 lg:grid-cols-[1fr_1.05fr] lg:gap-12";
const practicalIcons = { route: FiMap, meeting: FiNavigation, essentials: FiSun };

export const instant = false;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  const { lang } = params;
  if (!isLocale(lang)) return [];

  return tours.map((tour) => ({ slug: tour.translations[lang].slug }));
}

async function resolveTour(params: PageProps<"/[lang]/tours/[slug]">["params"]) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();

  const tour = tours.find((item) => item.translations[lang].slug === slug);
  if (!tour) notFound();

  return { lang, tour, translation: tour.translations[lang] };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/tours/[slug]">) {
  const { translation } = await resolveTour(params);
  return { title: translation.title, description: translation.summary };
}

export default async function TourPage({ params }: PageProps<"/[lang]/tours/[slug]">) {
  const { lang, tour, translation } = await resolveTour(params);
  const copy = messages[lang];
  const catalog = copy.tourCatalog;
  const destination = destinations[tour.destination][lang];
  const details = translation.details;
  const kindLabel = tour.kind === "tour" ? catalog.tour : catalog.activity;
  const regionTours = `/${lang}/tours?destination=${tour.destination}#tour-catalog`;
  const heroImage = tourPhoto(tour);
  const photos = tour.gallery?.map(({ photo, alt }) => ({
    src: destinationPhotoPath(tour.destination, photo),
    alt: alt[lang],
  })) ?? [1, 2, 3, 4, 5, 6]
    .map((photo) => destinationPhotoPath(tour.destination, photo))
    .filter((src) => src !== heroImage)
    .slice(0, 4)
    .map((src) => ({ src, alt: "" }));
  const paragraphs = details?.overview ?? [translation.summary];
  const stops = details?.stops ?? [];
  const questions = details?.questions ?? [
    { icon: "meeting", title: catalog.pickupQuestion, description: catalog.pickupAnswer },
    { icon: "route", title: catalog.packageQuestion, description: catalog.packageAnswer },
  ] as const;
  const facts = [
    { label: copy.search.destination, value: destination, Icon: FiMapPin },
    { label: catalog.kind, value: kindLabel, Icon: FiCompass },
  ];

  if (stops.length > 0) {
    facts.push({ label: catalog.stopCount, value: new Intl.NumberFormat(lang).format(stops.length), Icon: FiMap });
  }

  return (
    <SiteLayout lang={lang} languagePath={(locale) => tourPath(tour, locale)}>
      <main className="smooth-section-scroll bg-white">
        <section aria-labelledby="tour-title" className="border-b border-sand bg-white px-5 py-8 sm:px-8 lg:py-12">
          <div className={tourColumns}>
            <div className="self-center lg:py-8">
              <Link href={`/${lang}/tours`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline decoration-sand underline-offset-4 hover:decoration-apricot focus-visible:outline-2 focus-visible:outline-offset-4">
                <FiArrowLeft aria-hidden="true" />{copy.back}
              </Link>
              <p className="mt-6 flex flex-wrap items-center gap-2 text-sm font-semibold text-navy">
                <FiMapPin aria-hidden="true" />
                <Link href={`/${lang}/destinations/${tour.destination}`} className="underline decoration-sand underline-offset-4 hover:decoration-apricot">{destination}</Link>
                <span aria-hidden="true">·</span>
                {kindLabel}
              </p>
              <h1 id="tour-title" className="mt-3 text-4xl font-bold leading-tight tracking-tight text-navy sm:text-6xl">{translation.title}</h1>
              {details && <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink sm:text-xl">{translation.summary}</p>}
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#tour-contact" className="btn btn-primary gap-2">
                  {catalog.enquire}<FiArrowUpRight aria-hidden="true" />
                </a>
                <a href="#tour-itinerary" className="btn btn-secondary gap-2">
                  {catalog.view}<FiArrowDown aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden bg-sand">
              <Image src={heroImage} alt="" fill preload sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw" className="photo-fade-in object-cover" />
            </div>
          </div>
        </section>
        <section aria-labelledby="tour-overview-title" className="px-5 py-14 sm:px-8 lg:py-20">
          <div className={tourColumns}>
            <div>
              <h2 id="tour-overview-title" className="border-l-2 border-apricot pl-4 text-3xl font-bold tracking-tight text-navy sm:text-5xl">
                {catalog.overview}
              </h2>
              <h3 className="mb-3 mt-6 text-lg font-bold text-navy">{catalog.quickFacts}</h3>
              <dl className="max-w-sm divide-y divide-sand border-y border-sand">
                {facts.map(({ label, value, Icon }) => (
                  <div key={label} className="grid grid-cols-[auto_1fr] gap-x-3 py-3">
                    <Icon aria-hidden="true" className="row-span-2 mt-1 size-5 text-apricot" />
                    <dt className="text-sm font-medium text-ink">{label}</dt>
                    <dd className="mt-0.5 font-bold text-navy">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="min-w-0 space-y-5 text-lg leading-relaxed text-ink sm:text-xl">
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>
        <section id="tour-itinerary" aria-labelledby="tour-itinerary-title" className="scroll-mt-5 border-t border-sand px-5 py-14 sm:px-8 lg:py-20">
          <div className="mx-auto max-w-5xl">
            <h2 id="tour-itinerary-title" className="flex items-center gap-3 text-3xl font-bold tracking-tight text-navy sm:text-5xl"><FiCompass aria-hidden="true" className="size-7 shrink-0 text-apricot" />{catalog.itinerary}</h2>
            {stops.length > 0 ? (
              <ol className="mt-7 grid gap-4 sm:grid-cols-2 sm:gap-5">
                {stops.map(({ title, description, mapQuery }, index) => (
                  <li key={title} className="grid content-start gap-4 border border-sand border-t-2 border-t-apricot bg-white p-5 sm:p-7">
                    <span aria-hidden="true" className="flex items-center gap-2 text-sm font-bold text-navy"><FiMapPin className="size-5 text-apricot" />{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">{title}</h3>
                      <p className="mt-2 max-w-prose text-lg leading-relaxed text-ink">{description}</p>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery ?? `${title}, ${destination}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline decoration-apricot underline-offset-4 focus-visible:outline-2"
                        aria-label={`${catalog.onMap} · ${title}`}
                      >
                        {catalog.onMap}<FiArrowUpRight aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-5 max-w-prose text-lg leading-relaxed text-ink sm:text-xl">{translation.itinerary}</p>
            )}
          </div>
        </section>
        <TourGallery title={catalog.gallery} previous={catalog.previousPhoto} next={catalog.nextPhoto} photos={photos} />
        <section aria-labelledby="tour-plans-title" className="border-t border-sand bg-white px-5 py-14 sm:px-8 lg:py-20">
          <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,0.48fr)] lg:gap-10">
            <div className="min-w-0">
              <h2 id="tour-plans-title" className="text-3xl font-bold tracking-tight text-navy sm:text-5xl">{catalog.plans}</h2>
              <div className={`mt-6 grid gap-4 ${stops.length > 0 ? "sm:grid-cols-2" : ""}`}>
                {stops.length > 0 && (
                  <div className="border border-sand p-5">
                    <h3 className="flex items-center gap-2 text-xl font-bold text-navy"><FiCheck aria-hidden="true" className="shrink-0 text-apricot" />{catalog.routeStops}</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-ink">
                      {stops.map(({ title }) => <li key={title}>{title}</li>)}
                    </ul>
                  </div>
                )}
                <div className="border border-sand p-5">
                  <h3 className="flex items-center gap-2 text-xl font-bold text-navy"><FiInfo aria-hidden="true" className="shrink-0 text-apricot" />{catalog.confirm}</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-ink">
                    {[catalog.admission, catalog.transport, catalog.guide, catalog.meals, catalog.timing].map((label) => <li key={label}>{label}</li>)}
                  </ul>
                </div>
              </div>
              <h3 id="tour-practical-title" className="mb-5 mt-10 text-2xl font-bold tracking-tight text-navy sm:text-3xl">{catalog.practical}</h3>
              <div className="divide-y divide-sand border-y border-sand">
                {questions.map(({ icon, title, description }) => {
                  const Icon = practicalIcons[icon];
                  return (
                    <details key={title} name="tour-practical" className="group animated-details">
                      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 border-l-2 border-transparent px-4 py-4 text-lg font-bold text-navy marker:content-none hover:border-apricot/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy group-open:border-apricot motion-safe:transition-colors sm:px-6 sm:text-xl [&::-webkit-details-marker]:hidden">
                        <Icon aria-hidden="true" className="size-5 shrink-0 text-navy/75 group-open:text-apricot" />
                        {title}
                        <FiChevronDown aria-hidden="true" className="ml-auto size-5 shrink-0 text-navy/70 group-open:rotate-180 group-open:text-apricot motion-safe:transition-[color,rotate] motion-safe:duration-500" />
                      </summary>
                      <p className="max-w-prose px-4 pb-6 leading-relaxed text-ink sm:px-6 sm:text-lg">{description}</p>
                    </details>
                  );
                })}
              </div>
              <Link href={regionTours} className="btn btn-secondary mt-6 gap-2">{catalog.otherTours}<FiArrowUpRight aria-hidden="true" /></Link>
            </div>
            <TourEnquiry lang={lang} title={translation.title} copy={catalog} guestsLabel={copy.search.guests} />
          </div>
        </section>
        <nav aria-label={catalog.enquire} className="sticky bottom-0 z-20 border-t border-sand bg-white px-5 py-3 lg:hidden">
          <a href="#tour-contact" className="btn btn-primary w-full gap-2">{catalog.enquire}<FiArrowUpRight aria-hidden="true" /></a>
        </nav>
      </main>
    </SiteLayout>
  );
}
