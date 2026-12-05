import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SiteLayout } from "@/components/Layout/SiteLayout";
import { destinations, tours, tourPath, type Tour } from "@/data/tours";
import { isLocale, messages, type Locale } from "@/i18n/locales";

export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[lang]/tours">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return { title: messages[lang].tours };
}

export default async function ToursPage({ params, searchParams }: PageProps<"/[lang]/tours">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <SiteLayout lang={lang} languagePath={(locale) => `/${locale}/tours`}>
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16">
        <h1 className="mb-8 text-4xl">{messages[lang].tours}</h1>
        <Suspense>
          <TourResults lang={lang} searchParams={searchParams} />
        </Suspense>
      </main>
    </SiteLayout>
  );
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function formatDate(value: string | string[] | undefined, lang: Locale) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return;

  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return;

  return new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeZone: "UTC" }).format(date);
}

async function TourResults({ lang, searchParams }: { lang: Locale; searchParams: SearchParams }) {
  const { destination, start, end, guests } = await searchParams;
  const copy = messages[lang].search;
  const destinationId = typeof destination === "string" ? destination : "";
  const matchingTours = destinationId
    ? tours.filter((tour) => tour.destination === destinationId)
    : tours;
  const destinationName = Object.hasOwn(destinations, destinationId)
    ? destinations[destinationId as keyof typeof destinations][lang]
    : undefined;
  const startDate = formatDate(start, lang);
  const endDate = formatDate(end, lang);
  const guestCount = typeof guests === "string" && /^(?:[1-9]|1[0-2])$/.test(guests) ? guests : undefined;

  return (
    <>
      <div className="mb-6 space-y-2 text-sm">
        {destinationName && <p>{copy.destination}: {destinationName}</p>}
        {startDate && <p>{copy.start}: {startDate}</p>}
        {endDate && <p>{copy.end}: {endDate}</p>}
        {guestCount && <p>{copy.guests}: {guestCount}</p>}
        {(startDate || endDate || guestCount) && <p>{copy.availabilityNote}</p>}
      </div>
      {matchingTours.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2">
          {matchingTours.map((tour) => <TourCard key={tour.id} tour={tour} lang={lang} />)}
        </div>
      ) : (
        <p>{copy.noResults}</p>
      )}
    </>
  );
}

function TourCard({ tour, lang }: { tour: Tour; lang: Locale }) {
  const { title, summary } = tour.translations[lang];

  return (
    <article className="border border-sand bg-off-white p-6">
      <p className="text-sm">{messages[lang].sample}</p>
      <h2 className="mt-2 text-2xl">
        <Link href={tourPath(tour, lang)} className="underline underline-offset-4">
          {title}
        </Link>
      </h2>
      <p className="mt-3">{summary}</p>
    </article>
  );
}
