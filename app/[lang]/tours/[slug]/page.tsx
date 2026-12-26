import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowUpRight, FiCheck, FiChevronDown, FiCompass, FiHelpCircle, FiMap, FiMapPin, FiNavigation, FiSun, FiX } from "react-icons/fi";
import { Reviews } from "@/components/sections/Reviews";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { PageHero } from "@/components/site/PageHero";
import { SectionNav } from "@/components/site/SectionNav";
import { SiteLayout } from "@/components/site/SiteLayout";
import { TourCard } from "@/components/travel/TourCard";
import { TourContact } from "@/components/travel/TourContact";
import { TourGallery } from "@/components/travel/TourGallery";
import { TourEnquiry } from "@/components/travel/TourEnquiry";
import { TravelFaq, type TravelQuestion } from "@/components/travel/TravelFaq";
import { destinationPhotoPath, tourPhoto } from "@/data/destinations";
import { reviewsForLocale } from "@/data/reviews";
import { destinations, tourPath, tours, type Tour } from "@/data/tours/catalog";
import { routeStops } from "@/data/tours/routes";
import { isLocale, messages } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { pageAlternates } from "@/i18n/seo";
import { faqCopy } from "../../faq/copy";

const sectionTitle = "scroll-mt-6 text-3xl font-bold tracking-tight text-navy sm:text-4xl";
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
  const { lang, tour, translation } = await resolveTour(params);
  return {
    title: translation.title, description: translation.summary,
    alternates: pageAlternates(lang, (locale) => tourPath(tour, locale)),
  };
}

export default async function TourPage({ params }: PageProps<"/[lang]/tours/[slug]">) {
  const { lang, tour, translation } = await resolveTour(params);
  const copy = messages[lang];
  const catalog = copy.tourCatalog;
  const destination = destinations[tour.destination][lang];
  const details = translation.details;
  const kindLabel = tour.kind === "tour" ? catalog.tour : catalog.activity;
  const regionTours = `${sitePath(lang, "tours")}?destination=${tour.destination}#tour-catalog`;
  const heroImage = tourPhoto(tour);
  const photos = tour.gallery?.map(({ photo, alt }) => ({
    src: destinationPhotoPath(tour.destination, photo),
    alt: alt[lang],
  })) ?? [1, 2, 3, 4, 5, 6]
    .map((photo) => destinationPhotoPath(tour.destination, photo))
    .filter((src) => src !== heroImage)
    .slice(0, 4)
    .map((src) => ({ src, alt: "" }));
  const stops = details?.stops ?? routeStops(tour.id, lang);
  const paragraphs = details?.overview ?? (stops.length ? [translation.itinerary] : []);
  const coverage = details?.coverage;
  const detailLabels = copy.tourPackages.details;
  const faqTitle = copy.destinationPages.faq.title;
  const faq = faqCopy[lang];
  const questions: TravelQuestion[] = [
    { title: faq.programme.replace("{tour}", translation.title), description: translation.itinerary, Icon: FiMap },
    ...(details?.questions?.map(({ title, description, icon }) => ({ title, description, Icon: practicalIcons[icon] })) ?? []),
  ];

  if (coverage?.included.length) {
    questions.push({ title: faq.included.replace("{tour}", translation.title), items: coverage.included, Icon: FiCheck });
  }
  if (tour.id === "balloon") {
    questions.push({ title: faq.weather[0], description: faq.weather[1], Icon: FiSun });
  }
  questions.push({ title: faq.booking[0], description: catalog.enquiryDraft, Icon: FiHelpCircle });

  const rank = (candidate: Tour) => 2 * Number(candidate.destination === tour.destination) + Number(candidate.kind === tour.kind);
  const relatedTours = tours.filter(({ id }) => id !== tour.id).sort((a, b) => rank(b) - rank(a)).slice(0, 4);
  const planCards = coverage
    ? [
        { heading: detailLabels.includedLabel, items: coverage.included, icon: FiCheck },
        { heading: detailLabels.excludedLabel, items: coverage.excluded, icon: FiX },
      ]
    : [
        { heading: catalog.itinerary, items: stops.map(stop => stop.title), icon: FiMapPin },
        { heading: catalog.confirm, items: [catalog.admission, catalog.transport, catalog.guide, catalog.meals, catalog.timing], icon: FiHelpCircle },
      ];
  const facts = [
    { label: copy.search.destination, value: destination, Icon: FiMapPin, href: sitePath(lang, "destinations", tour.destination) },
    { label: catalog.kind, value: kindLabel, Icon: FiCompass },
  ];

  if (stops.length > 0) {
    facts.push({ label: catalog.stopCount, value: new Intl.NumberFormat(lang).format(stops.length), Icon: FiMap });
  }

  return (
    <SiteLayout lang={lang} languagePath={(locale) => tourPath(tour, locale)}
      loading={{ title: translation.title, description: translation.summary, photo: heroImage, previewAction: catalog.view }}>
      <main className="smooth-section-scroll bg-off-white">
        <PageHero
          breadcrumb={<Breadcrumbs lang={lang} section="tours" title={translation.title} href={tourPath(tour, lang)} />}
          title={translation.title}
          description={translation.summary}
          action={{ href: "#tour-contact", label: catalog.enquire }}
          image={{ src: heroImage }}
        />
        <SectionNav
          label={translation.title}
          sections={[
            { id: "tour-overview-title", label: catalog.overview },
            { id: "tour-itinerary", label: catalog.itinerary },
            { id: "tour-plans-title", label: catalog.plans },
            { id: "tour-gallery-title", label: catalog.gallery },
            { id: "guest-reviews", label: copy.reviews.tourTitle },
            { id: "tour-faq-title", label: faqTitle },
          ]}
        />
        <div className="px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto grid max-w-6xl items-start gap-9 lg:grid-cols-[minmax(0,2fr)_minmax(19rem,1fr)] lg:gap-12">
            <div className="min-w-0 space-y-9 lg:space-y-12">
              <section aria-labelledby="tour-overview-title">
                <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
                  <h2 id="tour-overview-title" className={sectionTitle}>{catalog.overview}</h2>
                  <Link href={sitePath(lang, "tours")} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy underline decoration-apricot underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">
                    <FiArrowLeft aria-hidden="true" />{copy.back}
                  </Link>
                </div>
                <dl aria-label={catalog.quickFacts} className="mt-4 flex flex-wrap gap-x-6 gap-y-3 border-y border-sand py-4 text-sm font-semibold text-navy sm:text-base">
                  {facts.map(({ label, value, Icon, href }) => (
                    <div key={label} className="grid grid-cols-[auto_1fr] gap-x-2.5">
                      <Icon aria-hidden="true" className="row-span-2 mt-0.5 size-5 text-apricot" />
                      <dt className="text-xs text-ink">{label}</dt>
                      <dd className="font-semibold text-navy">
                        {href ? (
                          <Link href={href} className="underline decoration-sand underline-offset-4 hover:decoration-apricot">{value}</Link>
                        ) : value}
                      </dd>
                    </div>
                  ))}
                </dl>
                {paragraphs.length > 0 && (
                  <div className="mt-5 max-w-prose space-y-3 leading-relaxed text-ink sm:text-lg">
                    {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                )}
              </section>

              <section id="tour-itinerary" aria-labelledby="tour-itinerary-title" className="scroll-mt-6">
                <h2 id="tour-itinerary-title" className={sectionTitle}>{catalog.itinerary}</h2>
                {stops.length > 0 ? (
                  <ol className="mt-6 divide-y divide-sand border border-sand bg-white">
                    {stops.map(({ title, description }, index) => (
                      <li key={title}>
                        <details open={index === 0} className="animated-details group">
                          <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 bg-navy px-4 py-3 font-semibold text-off-white hover:bg-navy/90 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-apricot motion-safe:transition-colors [&::-webkit-details-marker]:hidden sm:px-5">
                            <span aria-hidden="true" className="shrink-0 text-sm font-medium tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                            <span>{title}</span>
                            <FiChevronDown aria-hidden="true" className="ml-auto size-5 shrink-0 group-open:rotate-180 motion-safe:transition-transform" />
                          </summary>
                          <div className="px-4 py-4 sm:px-5">
                            <p className="max-w-prose leading-relaxed text-ink">{description}</p>
                          </div>
                        </details>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="mt-3 max-w-prose leading-relaxed text-ink">{translation.itinerary}</p>
                )}
              </section>

              <section aria-labelledby="tour-plans-title">
                <h2 id="tour-plans-title" className={sectionTitle}>{catalog.plans}</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {planCards.map(({ heading, items, icon: Icon }) => (
                    <div key={heading} className="min-w-0 border border-sand bg-white p-5">
                      <h3 className="text-lg font-bold text-navy">{heading}</h3>
                      <ul className="mt-3 space-y-3 text-sm leading-relaxed text-ink sm:text-base">
                        {items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Icon aria-hidden="true" className="mt-1 size-4 shrink-0 text-apricot" />{item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <TourGallery
                title={catalog.gallery}
                previous={catalog.previousPhoto}
                next={catalog.nextPhoto}
                preview={{ open: detailLabels.openPhoto, close: detailLabels.closePhoto }}
                photos={photos}
              />
            </div>
            <aside className="min-w-0 space-y-4 lg:sticky lg:top-[calc(var(--site-navbar-offset)+1.5rem)]">
              <TourEnquiry lang={lang} title={translation.title} copy={catalog} guestsLabel={copy.search.guests} />
              <TourContact id="tour-contact-details" title={detailLabels.contact} />
            </aside>
          </div>
        </div>

        <Reviews {...reviewsForLocale(lang, tour.id)} tour />

        <TravelFaq id="tour-faq-title" title={faqTitle} questions={questions} />

        <section aria-labelledby="related-tours-title" className="border-t border-sand bg-white px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="related-tours-title" className={sectionTitle}>{catalog.recommendedTours}</h2>
              {relatedTours.some((related) => related.destination === tour.destination) && (
                <Link href={regionTours} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy underline decoration-apricot underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">
                  {catalog.otherTours}<FiArrowUpRight aria-hidden="true" className="shrink-0" />
                </Link>
              )}
            </div>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedTours.map((related) => (
                <li key={related.id} className="min-w-0">
                  <TourCard tour={related} lang={lang} sizes="(min-width: 1280px) 276px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <nav aria-label={catalog.enquire} className="sticky bottom-0 z-20 border-t border-sand bg-white px-5 py-3 lg:hidden">
          <a href="#tour-contact" className="btn btn-primary w-full gap-2">{catalog.enquire}<FiArrowUpRight aria-hidden="true" /></a>
        </nav>
      </main>
    </SiteLayout>
  );

}
