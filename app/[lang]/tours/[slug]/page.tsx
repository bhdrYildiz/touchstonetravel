import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteLayout } from "@/components/Layout/SiteLayout";
import { tourPath, tours } from "@/data/tours";
import { isLocale, messages } from "@/i18n/locales";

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

  return (
    <SiteLayout lang={lang} languagePath={(locale) => tourPath(tour, locale)}>
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16">
        <Link href={`/${lang}/tours`} className="underline underline-offset-4">
          {messages[lang].back}
        </Link>
        <p className="mt-8 text-sm">{messages[lang].sample}</p>
        <h1 className="mt-2 text-4xl">{translation.title}</h1>
        <p className="mt-4 max-w-prose">{translation.summary}</p>
        <p className="mt-4 max-w-prose">{translation.itinerary}</p>
      </main>
    </SiteLayout>
  );
}
