import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FiArrowLeft, FiArrowUpRight, FiCalendar, FiCheck, FiChevronDown, FiClock, FiCompass, FiHeadphones, FiMapPin, FiPackage, FiX } from "react-icons/fi";
import { Reviews } from "@/components/sections/Reviews";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { reviewsForLocale } from "@/data/reviews";
import { PageHero } from "@/components/site/PageHero";
import { SectionNav } from "@/components/site/SectionNav";
import { SiteLayout } from "@/components/site/SiteLayout";
import { TourContact } from "@/components/travel/TourContact";
import { TourEnquiry } from "@/components/travel/TourEnquiry";
import { TourGallery } from "@/components/travel/TourGallery";
import { TourPackageList } from "@/components/travel/TourPackageList";
import { TravelFaq } from "@/components/travel/TravelFaq";
import { beautiesProgram } from "@/data/tour-packages/beauties-program";
import { istanbulCappadociaProgram } from "@/data/tour-packages/istanbul-cappadocia-program";
import { magnificentProgram } from "@/data/tour-packages/magnificent-program";
import { formatPrice, packagePrices } from "@/data/tour-packages/pricing";
import { packageDuration, tourPackages } from "@/data/tour-packages/catalog";
import { isLocale, messages } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { pageAlternates } from "@/i18n/seo";

type PackagePageProps = { params: Promise<{ lang: string; slug: string }> };
const fullPrograms = {
  beauties: beautiesProgram,
  istanbulCappadocia: istanbulCappadociaProgram,
  magnificent: magnificentProgram,
};

export function generateStaticParams() {
  return tourPackages.map(({ slug }) => ({ slug }));
}

async function resolvePackage(params: PackagePageProps["params"]) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const tourPackage = tourPackages.find((item) => item.slug === slug);
  if (!tourPackage) notFound();
  return { lang, tourPackage };
}

export async function generateMetadata({ params }: PackagePageProps) {
  const { lang, tourPackage } = await resolvePackage(params);
  const { title, description } = messages[lang].tourPackages[tourPackage.key];
  return {
    title, description,
    alternates: pageAlternates(lang, (locale) => sitePath(locale, "tour-packages", tourPackage.slug)),
  };
}

export default function TourPackagePage({ params }: PackagePageProps) {
  return (
    <Suspense fallback={<PackageHeroFallback />}>
      <TourPackageDetails params={params} />
    </Suspense>
  );
}

function PackageHeroFallback() {
  return (
    <div aria-hidden="true" className="border-b border-sand bg-white px-5 py-8 sm:px-8 lg:py-12">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-[1fr_1.15fr]">
        <div className="min-h-[25rem] space-y-6 py-6 sm:min-h-[22rem] lg:min-h-0 lg:py-8 lg:pr-12">
          <div className="h-0.5 w-12 bg-apricot" />
          <div className="h-16 w-4/5 bg-sand" />
          <div className="h-12 w-full bg-off-white" />
          <div className="h-12 w-36 bg-sand" />
        </div>
        <div className="aspect-[16/9] w-full bg-sand lg:aspect-auto lg:h-[28rem]" />
      </div>
    </div>
  );
}

async function TourPackageDetails({ params }: PackagePageProps) {
  const { lang, tourPackage } = await resolvePackage(params);
  const { tourPackages: copy, tourCatalog, search, footer, destinationPages } = messages[lang];
  const { title, description } = copy[tourPackage.key];
  const labels = copy.details;
  const details = labels[tourPackage.key];
  const content = fullPrograms[tourPackage.key][lang === "tr" ? "tr" : "en"];
  const bookingLabel = tourPackage.key === "istanbulCappadocia" ? labels.istanbulCappadocia.bookingAction : labels.booking;
  const duration = packageDuration(copy.duration, tourPackage);
  const dayNumber = new Intl.NumberFormat(lang);
  const benefits = [
    { icon: FiCompass, label: labels.guided },
    { icon: FiHeadphones, label: labels.support },
    { icon: FiCalendar, label: labels.daily },
  ];
  const coverage = [
    { title: labels.includedLabel, items: content.included, icon: FiCheck },
    { title: labels.excludedLabel, items: content.excluded, icon: FiX },
  ];
  const faqTitle = destinationPages.faq.title;
  const questions = [
    { title: copy.faq.duration, description: duration, Icon: FiClock },
    { title: copy.faq.route, description: details.itinerarySummary, Icon: FiMapPin },
    { title: copy.faq.included, items: content.included, lang: content.lang, Icon: FiCheck },
    { title: copy.faq.excluded, items: content.excluded, lang: content.lang, Icon: FiX },
  ];
  const otherPackages = tourPackages.filter(({ slug }) => slug !== tourPackage.slug);

  return (
    <SiteLayout lang={lang} languagePath={(locale) => sitePath(locale, "tour-packages", tourPackage.slug)}
      loading={{ title, description, photo: tourPackage.image, previewAction: tourCatalog.view }}>
      <main className="smooth-section-scroll">
        <PageHero
          breadcrumb={<Breadcrumbs lang={lang} section="tour-packages" title={title} href={sitePath(lang, "tour-packages", tourPackage.slug)} />}
          title={title}
          description={description}
          action={{ href: "#tour-contact", label: bookingLabel }}
          image={{ src: tourPackage.image }}
        />
        <SectionNav
          label={copy.title}
          sections={[
            { id: "package-details", label: labels.about },
            { id: "package-itinerary", label: copy.program },
            { id: "tour-gallery-title", label: labels.gallery },
            { id: "guest-reviews", label: footer.reviews },
            { id: "package-faq-title", label: faqTitle },
          ]}
        />
        <div className="bg-off-white px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto grid max-w-6xl items-start gap-9 lg:grid-cols-[minmax(0,2fr)_minmax(19rem,1fr)] lg:gap-12">
            <div className="min-w-0 space-y-9 lg:space-y-12">
              <section aria-labelledby="package-details">
                <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
                  <h2 id="package-details" className="scroll-mt-6 text-3xl font-bold tracking-tight sm:text-4xl">{labels.about}</h2>
                  <Link href={sitePath(lang, "tour-packages")} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy underline decoration-apricot underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">
                    <FiArrowLeft aria-hidden="true" /> {copy.all}
                  </Link>
                </div>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 border-y border-sand py-4 text-sm font-semibold text-navy sm:text-base">
                  <p className="flex items-center gap-2"><FiPackage aria-hidden="true" className="size-5 shrink-0 text-apricot" />{title}</p>
                  <p className="flex items-center gap-2"><FiClock aria-hidden="true" className="size-5 shrink-0 text-apricot" />{duration}</p>
                </div>
                <div className="mt-5">
                  <h3 className="text-xl font-bold">{labels.summary}</h3>
                  <p className="mt-2 max-w-prose leading-relaxed text-ink sm:text-lg">{details.itinerarySummary}</p>
                </div>
                <div className="mt-5 flex items-start gap-3 border-l-2 border-apricot bg-white p-4 sm:p-5">
                  <FiMapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-apricot" />
                  <div>
                    <h3 className="font-bold">{labels.route}</h3>
                    <p className="mt-1 leading-relaxed text-ink">{details.route}</p>
                  </div>
                </div>
              </section>

              <section aria-labelledby="package-itinerary">
                <h2 id="package-itinerary" className="scroll-mt-6 text-3xl font-bold tracking-tight sm:text-4xl">{copy.program}</h2>
                <ol className="mt-6 divide-y divide-sand border border-sand bg-white">
                  {content.itinerary.map((day, index) => {
                    const number = dayNumber.format(index + 1);
                    return (
                      <li key={day}>
                        <details name="package-itinerary-days" open={index === 0} className="animated-details group">
                          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 bg-navy px-4 py-3 font-semibold text-off-white hover:bg-navy/90 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-apricot motion-safe:transition-colors [&::-webkit-details-marker]:hidden sm:px-5">
                            {labels.day.replace("{number}", number)}
                            <FiChevronDown aria-hidden="true" className="size-5 shrink-0 group-open:rotate-180 group-open:text-apricot motion-safe:transition-transform" />
                          </summary>
                          <p lang={content.lang} className="whitespace-pre-line px-4 pt-1 pb-5 leading-relaxed text-ink sm:px-5">{day}</p>
                        </details>
                      </li>
                    );
                  })}
                </ol>
              </section>

              <div className="grid gap-4 sm:grid-cols-2">
                {coverage.map(({ title: heading, items, icon: Icon }) => (
                  <section key={heading} className="min-w-0 border border-sand bg-white p-5">
                    <h2 className="text-lg font-bold">{heading}</h2>
                    <ul lang={content.lang} className="mt-3 space-y-3 text-sm leading-relaxed text-ink sm:text-base">
                      {items.map((item, index) => (
                        <li key={`${index}-${item}`} className="flex items-start gap-2.5">
                          <Icon aria-hidden="true" className="mt-1 size-4 shrink-0 text-apricot" />{item}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>

              <TourGallery
                title={labels.gallery}
                previous={tourCatalog.previousPhoto}
                next={tourCatalog.nextPhoto}
                preview={{ open: labels.openPhoto, close: labels.closePhoto }}
                photos={tourPackage.gallery.map((src) => ({ src, alt: "" }))}
              />
            </div>

            <aside className="min-w-0 space-y-4 lg:sticky lg:top-[calc(var(--site-navbar-offset)+1.5rem)]">
              <TourEnquiry
                lang={lang}
                title={title}
                guestsLabel={search.guests}
                copy={{ ...tourCatalog, contactTitle: labels.booking }}
                price={{ label: labels.price, value: formatPrice(packagePrices[tourPackage.key], lang) }}
              />
              <section aria-labelledby="package-why-book" className="border border-sand bg-white p-5 sm:p-6">
                <h2 id="package-why-book" className="text-xl font-bold">{labels.whyBook}</h2>
                <ul className="mt-4 space-y-3 text-sm text-ink">
                  {benefits.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-3">
                      <Icon aria-hidden="true" className="size-5 shrink-0 text-apricot" />{label}
                    </li>
                  ))}
                </ul>
              </section>
              <TourContact id="package-contact" title={labels.contact} />
            </aside>
          </div>
        </div>
        <Reviews {...reviewsForLocale(lang)} />
        <TravelFaq id="package-faq-title" title={faqTitle} questions={questions} openFirst />

        <section aria-labelledby="related-packages-title" className="border-t border-sand bg-white px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-6xl">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 id="related-packages-title" className="scroll-mt-6 text-3xl font-bold tracking-tight sm:text-4xl">{copy.recommended}</h2>
              <Link href={sitePath(lang, "tour-packages")} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy underline decoration-apricot underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">
                {copy.all}<FiArrowUpRight aria-hidden="true" className="shrink-0" />
              </Link>
            </div>
            <TourPackageList lang={lang} packages={otherPackages} compact />
          </div>
        </section>
      </main>
    </SiteLayout>
  );

}
