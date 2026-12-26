import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowUpRight, FiChevronDown, FiMapPin } from "react-icons/fi";
import { PageHero } from "@/components/site/PageHero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SiteSelect } from "@/components/site/SiteSelect";
import { tourPhoto } from "@/data/destinations";
import { destinations, tours, tourPath, type Tour } from "@/data/tours/catalog";
import { isLocale, messages, type Locale } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { pageAlternates } from "@/i18n/seo";

export const instant = false;

const fieldClass = "min-h-12 w-full border border-sand bg-white px-3 text-base text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy";

export async function generateMetadata({ params }: PageProps<"/[lang]/tours">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = messages[lang].tourCatalog;
  return {
    title: copy.title, description: copy.intro,
    alternates: pageAlternates(lang, (locale) => sitePath(locale, "tours")),
  };
}

function dateValue(value: unknown) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : "";
}

function searchable(text: string, lang: Locale) {
  return text.toLocaleLowerCase(lang).normalize("NFD").replace(/\p{M}/gu, "").replaceAll("ı", "i");
}

export default async function ToursPage({ params, searchParams }: PageProps<"/[lang]/tours">) {
  const [{ lang }, query] = await Promise.all([params, searchParams]);
  if (!isLocale(lang)) notFound();

  const copy = messages[lang];
  const catalog = copy.tourCatalog;
  const path = sitePath(lang, "tours");
  const cover = "/images/kapadokya/kapadokya3.jpg";
  const destination = typeof query.destination === "string" && Object.hasOwn(destinations, query.destination) ? query.destination : "";
  const kind = query.kind === "tour" || query.kind === "activity" ? query.kind : "";
  const search = typeof query.q === "string" ? query.q.trim().slice(0, 100) : "";
  const preferences = {
    start: dateValue(query.start),
    end: dateValue(query.end),
    guests: typeof query.guests === "string" && /^(?:[1-9]|1[0-2])$/.test(query.guests) ? query.guests : "",
  };
  const preferenceParams = new URLSearchParams();
  for (const [name, value] of Object.entries(preferences)) {
    if (value) preferenceParams.set(name, value);
  }

  const selected = new URLSearchParams(preferenceParams);
  if (destination) selected.set("destination", destination);
  if (kind) selected.set("kind", kind);
  if (search) selected.set("q", search);
  const suffix = selected.size ? `?${selected}` : "";
  const resetHref = `${path}${preferenceParams.size ? `?${preferenceParams}` : ""}#tour-catalog`;
  const terms = searchable(search, lang).split(/\s+/).filter(Boolean);
  const results = tours.filter((tour) => {
    if (destination && tour.destination !== destination) return false;
    if (kind && tour.kind !== kind) return false;
    const { title, summary } = tour.translations[lang];
    const text = searchable(`${title} ${summary} ${destinations[tour.destination][lang]}`, lang);
    return terms.every((term) => text.includes(term));
  });
  const dateFormat = new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeZone: "UTC" });
  const formatDate = (value: string) => dateFormat.format(new Date(`${value}T00:00:00Z`));

  return (
    <SiteLayout lang={lang} languagePath={(locale) => `${sitePath(locale, "tours")}${suffix}`}
      loading={{ title: catalog.title, description: catalog.intro, photo: cover }}>
      <main className="smooth-section-scroll bg-off-white">
        <PageHero
          title={catalog.title}
          description={catalog.intro}
          action={{ href: "#tour-catalog", label: catalog.browse }}
          image={{ src: cover }}
        />

        <section id="tour-catalog" aria-labelledby="tour-catalog-title" className="scroll-mt-5 px-5 py-12 sm:px-8 lg:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 id="tour-catalog-title" className="text-3xl font-bold tracking-tight text-navy sm:text-5xl">{catalog.browse}</h2>
            <form action={`${path}#tour-catalog`} method="get" className="mt-6 grid items-end gap-4 border-y border-sand py-5 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
              {Array.from(preferenceParams, ([name, value]) => <input key={name} type="hidden" name={name} value={value} />)}
              <label className="grid min-w-0 gap-2 font-semibold text-navy">
                {catalog.search}
                <input className={fieldClass} name="q" type="search" defaultValue={search} maxLength={100} placeholder={catalog.placeholder} />
              </label>
              <label className="grid gap-2 font-semibold text-navy">
                {copy.search.destination}
                <SiteSelect key={destination} name="destination" label={copy.search.destination} defaultValue={destination}
                  options={[
                    { value: "", label: copy.destinationPages.all },
                    ...Object.entries(destinations).map(([value, item]) => ({ value, label: item[lang] })),
                  ]} />
              </label>
              <label className="grid gap-2 font-semibold text-navy">
                {catalog.kind}
                <SiteSelect key={kind} name="kind" label={catalog.kind} defaultValue={kind}
                  options={[
                    { value: "", label: catalog.allKinds },
                    { value: "tour", label: copy.tours },
                    { value: "activity", label: catalog.activities },
                  ]} />
              </label>
              <button type="submit" className="btn btn-primary cursor-pointer lg:w-auto">{catalog.apply}</button>
            </form>

            {preferenceParams.size > 0 && (
              <div className="mt-5 border-l-2 border-apricot bg-white px-4 py-3 text-sm text-ink">
                <ul className="flex flex-wrap gap-x-5 gap-y-1 font-semibold">
                  {preferences.start && <li>{copy.search.start} · {formatDate(preferences.start)}</li>}
                  {preferences.end && <li>{copy.search.end} · {formatDate(preferences.end)}</li>}
                  {preferences.guests && <li>{copy.search.guests} · {preferences.guests}</li>}
                </ul>
                <p className="mt-1">{copy.search.availabilityNote}</p>
              </div>
            )}

            <div className="my-5 flex min-h-11 flex-wrap items-center justify-between gap-3">
              <p className="font-semibold text-navy">{catalog.resultCount.replace("{count}", new Intl.NumberFormat(lang).format(results.length))}</p>
              {(destination || kind || search) && <Link href={resetHref} className="font-semibold text-navy underline decoration-apricot underline-offset-4 focus-visible:outline-2">{catalog.reset}</Link>}
            </div>
            {results.length > 0 ? (
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((tour) => <li key={tour.id} className="min-w-0"><TourCard tour={tour} lang={lang} /></li>)}
              </ul>
            ) : (
              <p className="border border-sand bg-white p-6 text-ink">{copy.search.noResults}</p>
            )}
          </div>
        </section>

        <section aria-labelledby="tour-planning-title" className="border-t border-sand bg-white px-5 py-14 sm:px-8 lg:py-20">
          <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div>
              <h2 id="tour-planning-title" className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">{catalog.planningTitle}</h2>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink">{catalog.planningIntro}</p>
              <Link href={sitePath(lang, "destinations")} className="btn btn-secondary mt-5 gap-2">{copy.destinationPages.all}<FiArrowUpRight aria-hidden="true" /></Link>
            </div>
            <div>
              <h3 id="tour-faq" className="mb-4 scroll-mt-6 text-2xl font-bold text-navy">{catalog.tourFaq.title}</h3>
              <div className="divide-y divide-sand border-y border-sand">
                {catalog.tourFaq.questions.map(({ question, answer }) => (
                  <details key={question} name="tour-catalog-faq" className="group animated-details">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 border-l-2 border-transparent px-4 py-3 font-semibold text-navy outline-none marker:content-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy focus-visible:outline-solid group-open:border-apricot [&::-webkit-details-marker]:hidden">
                      {question}<FiChevronDown aria-hidden="true" className="size-5 shrink-0 group-open:rotate-180 group-open:text-apricot motion-safe:transition-[color,rotate]" />
                    </summary>
                    <p className="px-4 pb-4 leading-relaxed text-ink">{answer}</p>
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

function TourCard({ tour, lang }: { tour: Tour; lang: Locale }) {
  const { title, summary } = tour.translations[lang];
  const catalog = messages[lang].tourCatalog;

  return (
    <article className="group flex h-full flex-col border border-sand bg-white">
      <div className="relative aspect-[16/10] overflow-hidden bg-sand">
        <Image src={tourPhoto(tour)} alt="" fill sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" />
        <span className="absolute left-3 top-3 bg-white px-3 py-1 text-sm font-semibold text-navy">{tour.kind === "tour" ? catalog.tour : catalog.activity}</span>
      </div>
      <div className="flex flex-1 flex-col items-start p-5 sm:p-6">
        <p className="flex items-center gap-2 text-sm font-semibold text-navy"><FiMapPin aria-hidden="true" />{destinations[tour.destination][lang]}</p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight text-navy">{title}</h3>
        <p className="mb-5 mt-2 leading-relaxed text-ink">{summary}</p>
        <Link href={tourPath(tour, lang)} aria-label={`${catalog.view} · ${title}`} className="btn btn-secondary mt-auto gap-2">
          {catalog.view}<FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
