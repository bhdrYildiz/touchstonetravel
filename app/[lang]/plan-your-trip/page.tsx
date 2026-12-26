import { notFound } from "next/navigation";
import { SiteLayout } from "@/components/site/SiteLayout";
import { destinationPhotoPath, destinationPhotos } from "@/data/destinations";
import { destinations, tours, type Tour } from "@/data/tours/catalog";
import { isLocale, messages } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { pageAlternates } from "@/i18n/seo";
import { TripPlanner } from "./_components/TripPlanner";

export async function generateMetadata({ params }: PageProps<"/[lang]/plan-your-trip">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = messages[lang].tripPlanner;
  return {
    title: copy.title, description: copy.intro,
    alternates: pageAlternates(lang, (locale) => sitePath(locale, "plan-your-trip")),
  };
}

export default async function PlanYourTripPage({ params }: PageProps<"/[lang]/plan-your-trip">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = messages[lang].tripPlanner;
  const choices = (Object.keys(destinations) as Tour["destination"][]).map((id) => ({
    id,
    name: destinations[id][lang],
    image: destinationPhotoPath(id, destinationPhotos[id].banner),
    tours: tours.filter(({ destination }) => destination === id).map((tour) => ({
      id: tour.id,
      title: tour.translations[lang].title,
      summary: tour.translations[lang].summary,
      kind: tour.kind === "tour" ? messages[lang].tourCatalog.tour : messages[lang].tourCatalog.activity,
    })),
  }));

  return (
    <SiteLayout lang={lang} languagePath={(locale) => sitePath(locale, "plan-your-trip")}
      loading={{ title: copy.title, description: copy.intro, icon: "planner" }}>
      <main className="bg-white">
        <section aria-labelledby="planner-title" className="border-b border-sand px-5 pb-9 pt-12 sm:px-8 sm:pb-12 sm:pt-16">
          <div className="mx-auto max-w-7xl">
            <span aria-hidden="true" className="mb-5 block h-0.5 w-12 bg-apricot" />
            <h1 id="planner-title" className="text-5xl font-bold leading-[0.98] tracking-tight text-navy sm:text-7xl">{copy.title}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink sm:text-xl">{copy.intro}</p>
          </div>
        </section>
        <TripPlanner lang={lang} copy={copy} choices={choices} />
      </main>
    </SiteLayout>
  );
}
