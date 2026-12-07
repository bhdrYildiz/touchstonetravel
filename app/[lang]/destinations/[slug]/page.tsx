import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowDown, FiArrowLeft, FiArrowUpRight, FiChevronDown, FiMapPin } from "react-icons/fi";
import { TripShowcase } from "@/components/Home/TripShowcase";
import { SiteLayout } from "@/components/Layout/SiteLayout";
import { destinationStories } from "@/data/destinations";
import { destinations, tourPath, tours } from "@/data/tours";
import { isLocale, messages, type Locale } from "@/i18n/locales";

type DestinationKey = keyof typeof destinations;

const cappadociaBannerIntro: Record<Locale, string> = {
  en: "In Cappadocia, village streets give way to trails between rock spires and vineyards. In Göreme, you can follow those paths to see rooms carved into the rock. From Uçhisar, you can look back across the valleys you’ve walked through. Leave time for a second look as the late-afternoon light moves across the ridges.",
  tr: "Kapadokya’da köy sokakları, peri bacalarının ve bağların arasından geçen patikalara açılır. Göreme’de bu patikaları takip edip kayaya oyulmuş odaları yakından görebilirsiniz. Uçhisar’a çıktığınızda yürüdüğünüz vadilere bu kez yukarıdan bakın. Öğleden sonra ışık kayalık sırtlarda yer değiştirirken manzarayı yeniden görmek için zaman ayırın.",
};

const highlightImages: Partial<Record<DestinationKey, string>> = {
  cappadocia: "/images/balon2.jpg",
  istanbul: "/images/yarimada.jpg",
  cyprus: "/images/kibris.jpg",
};

const nearby: Record<DestinationKey, readonly DestinationKey[]> = {
  cappadocia: ["istanbul", "pamukkale"],
  istanbul: ["cappadocia", "izmir"],
  cyprus: ["antalya", "fethiye"],
  fethiye: ["antalya", "pamukkale"],
  antalya: ["fethiye", "pamukkale"],
  pamukkale: ["izmir", "fethiye"],
  izmir: ["pamukkale", "istanbul"],
};

export const instant = false;

export function generateStaticParams() {
  return Object.keys(destinations).map((slug) => ({ slug }));
}

async function resolveDestination(params: PageProps<"/[lang]/destinations/[slug]">["params"]) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !Object.hasOwn(destinations, slug)) notFound();
  const key = slug as DestinationKey;
  return { lang, key, destination: destinations[key], story: destinationStories[key][lang] };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/destinations/[slug]">) {
  const { lang, destination, story } = await resolveDestination(params);
  return { title: `${destination[lang]} | Touchstone Travel`, description: story.paragraphs[0] };
}

export default async function DestinationPage({ params }: PageProps<"/[lang]/destinations/[slug]">) {
  const { lang, key, destination, story } = await resolveDestination(params);
  const copy = messages[lang];
  const detail = copy.destinationPages.detail;
  const name = destination[lang];
  const hasEditorialBanner = key === "cappadocia";
  const related = tours.filter((tour) => tour.destination === key);
  const catalog = `/${lang}/tours?destination=${key}`;

  return (
    <SiteLayout lang={lang} languagePath={(locale) => `/${locale}/destinations/${key}`} overlayHeader={!hasEditorialBanner}>
      <main className="smooth-section-scroll bg-off-white">
        {hasEditorialBanner ? (
          <DestinationBanner
            lang={lang}
            name={name}
            image="/images/tur40.jpg"
            intro={cappadociaBannerIntro[lang]}
          />
        ) : (
          <section aria-labelledby="destination-title" className="relative isolate flex min-h-[min(78svh,48rem)] items-end overflow-hidden bg-navy text-off-white">
            <Image src={destination.image} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-black/70 via-black/15 to-black/85" />
            <div className="mx-auto w-full max-w-7xl px-5 pb-10 pt-32 sm:px-8 sm:pb-16 lg:pb-20">
              <Link href={`/${lang}/destinations`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-off-white/45 underline-offset-4 hover:decoration-apricot focus-visible:outline-2 focus-visible:outline-offset-4">
                <FiArrowLeft aria-hidden="true" />{copy.destinationPages.all}
              </Link>
              <h1 id="destination-title" className="mt-3 text-[clamp(3.25rem,10vw,9rem)] font-bold leading-[0.95] tracking-tight">
                {name}
              </h1>
              <a href="#destination-overview" className="mt-5 inline-flex min-h-11 items-center gap-3 text-base font-semibold hover:text-apricot motion-safe:transition-colors motion-safe:duration-300 focus-visible:outline-2 focus-visible:outline-offset-4">
                {detail.overview}<FiArrowDown aria-hidden="true" />
              </a>
            </div>
          </section>
        )}

        <nav aria-label={detail.navigation} className="sticky top-0 z-20 border-b border-sand bg-off-white text-navy">
          <div className="mx-auto flex max-w-7xl items-center gap-x-6 overflow-x-auto px-5 sm:gap-x-8 sm:px-8">
            <a href="#destination-overview" className="section-nav-link shrink-0 py-4 font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2">{detail.overview}</a>
            <a href="#region-highlights" className="section-nav-link shrink-0 py-4 font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2">{copy.destinationPages.highlights}</a>
            {related.length > 0 && (
              <a href="#destination-experiences" className="section-nav-link shrink-0 py-4 font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2">{copy.destinationPages.experiences}</a>
            )}
            <a href="#destination-plan" className="ml-auto section-nav-link shrink-0 py-4 font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2">{copy.planTrip}</a>
          </div>
        </nav>

        <section id="destination-overview" aria-labelledby="destination-story-title" className="scroll-mt-20 px-5 py-16 sm:px-8 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <h2 id="destination-story-title" className="max-w-lg self-start border-l-2 border-apricot pl-5 text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl lg:text-6xl">
              {story.headline}
            </h2>
            <div className="space-y-5 text-lg leading-relaxed text-ink sm:text-xl">
              {story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>

        <section id="region-highlights" aria-labelledby="region-highlights-title" className="scroll-mt-20 border-t border-sand bg-white px-5 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div className="scroll-reveal-media relative aspect-[5/4] overflow-hidden bg-sand sm:aspect-[16/10] lg:aspect-[4/5]">
              <Image src={highlightImages[key] ?? destination.image} alt="" fill sizes="(min-width: 1200px) 540px, (min-width: 1024px) 46vw, 100vw" className="scroll-reveal-photo object-cover" />
            </div>
            <div>
              <h2 id="region-highlights-title" className="mb-6 text-3xl font-bold tracking-tight text-navy sm:text-5xl">
                {copy.destinationPages.highlights}
              </h2>
              {key === "cappadocia" ? (
                <div className="divide-y divide-sand border-y border-sand bg-white">
                  {story.highlights.map(({ title, description }) => (
                    <details key={title} name="cappadocia-places" className="group animated-details">
                      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 border-l-2 border-transparent px-4 py-3 text-lg font-bold text-navy marker:content-none hover:border-apricot/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy group-open:border-apricot motion-safe:transition-colors sm:px-5 sm:text-xl [&::-webkit-details-marker]:hidden">
                        <FiMapPin aria-hidden="true" className="size-5 shrink-0" />
                        {title}
                        <FiChevronDown aria-hidden="true" className="ml-auto size-5 shrink-0 text-navy/70 group-open:rotate-180 group-open:text-apricot motion-safe:transition-[color,rotate] motion-safe:duration-500" />
                      </summary>
                      <p className="max-w-prose pb-6 pl-[3.125rem] pr-4 pt-1 leading-relaxed text-ink sm:pl-[3.375rem] sm:pr-5 sm:text-lg">
                        {description}
                      </p>
                    </details>
                  ))}
                </div>
              ) : (
                <ul className="divide-y divide-sand border-y border-sand">
                  {story.highlights.map(({ title, description }) => (
                    <li key={title} className="py-5">
                      <h3 className="text-xl font-bold text-navy sm:text-2xl">{title}</h3>
                      <p className="mt-1 max-w-prose leading-relaxed text-ink sm:text-lg">{description}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <div id="destination-experiences" className="scroll-mt-20">
            <TripShowcase
              copy={{ ...copy.tripShowcase, title: copy.destinationPages.experiences, description: copy.destinationPages.showcaseIntro }}
              trips={related.map((tour) => ({
                href: tourPath(tour, lang),
                title: tour.translations[lang].title,
                summary: tour.translations[lang].summary,
                image: destination.image,
                destination: name,
              }))}
            />
          </div>
        )}

        <DestinationFaq lang={lang} />
        <DestinationPlanning lang={lang} current={key} catalog={catalog} />
      </main>
    </SiteLayout>
  );
}

type DestinationBannerProps = {
  lang: Locale;
  name: string;
  image: string;
  intro: string;
};

function DestinationBanner({ lang, name, image, intro }: DestinationBannerProps) {
  const copy = messages[lang].destinationPages;

  return (
    <section aria-labelledby="destination-title" className="border-b border-sand bg-white px-4 py-4 sm:px-8 sm:py-7 lg:py-10">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-[2fr_3fr]">
        <div className="relative isolate aspect-[3/2] overflow-hidden bg-sand sm:aspect-[2/1] lg:col-start-2 lg:row-start-1 lg:aspect-auto lg:min-h-[clamp(28rem,40vw,37rem)]">
          <Image
            src={image}
            alt=""
            fill
            preload
            sizes="(min-width: 1344px) 768px, (min-width: 1024px) 60vw, 100vw"
            className="photo-fade-in object-cover object-[50%_60%]"
          />
        </div>
        <div className="flex min-w-0 flex-col items-start border-b border-sand px-2 pb-8 pt-5 text-navy sm:px-5 sm:pb-10 lg:col-start-1 lg:row-start-1 lg:border-b-0 lg:border-y lg:border-l lg:px-[clamp(1.5rem,4vw,4rem)] lg:py-8">
          <Link href={`/${lang}/destinations`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-sand underline-offset-4 hover:decoration-apricot focus-visible:outline-2 focus-visible:outline-offset-4">
            <FiArrowLeft aria-hidden="true" />{copy.all}
          </Link>
          <div className="w-full flex-1 content-center py-5 lg:py-7">
            <span aria-hidden="true" className="mb-5 block h-0.5 w-12 bg-apricot sm:mb-7" />
            <h1 id="destination-title" className="text-[clamp(2.5rem,9vw,5.25rem)] font-bold leading-[0.98] tracking-tight lg:text-[clamp(3.25rem,5.25vw,5.25rem)]">
              {name}
            </h1>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-ink sm:text-lg">{intro}</p>
          </div>
          <a href="#destination-overview" className="group inline-flex min-h-11 items-center gap-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-base">
            <span className="inline-grid size-10 place-items-center rounded-full border border-navy/25 group-hover:border-navy group-hover:bg-navy group-hover:text-off-white motion-safe:transition-colors motion-safe:duration-300">
              <FiArrowDown aria-hidden="true" className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-y-0.5" />
            </span>
            {copy.detail.exploreRegion}
          </a>
        </div>
      </div>
    </section>
  );
}

function DestinationFaq({ lang }: { lang: Locale }) {
  const { title, questions } = messages[lang].destinationPages.faq;

  return (
    <section aria-labelledby="destination-faq-title" className="border-t border-sand bg-white px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <h2 id="destination-faq-title" className="mb-8 text-center text-3xl font-bold tracking-tight text-navy sm:mb-10 sm:text-5xl">
          {title}
        </h2>
        <div className="divide-y divide-sand border-y border-sand">
          {questions.map(({ question, answer }) => (
            <details key={question} name="destination-faq" className="group animated-details">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 border-l-2 border-transparent px-4 py-4 text-lg font-bold text-navy marker:content-none hover:border-apricot/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy group-open:border-apricot motion-safe:transition-colors sm:px-6 sm:text-xl [&::-webkit-details-marker]:hidden">
                {question}
                <FiChevronDown aria-hidden="true" className="size-5 shrink-0 text-navy/70 group-open:rotate-180 group-open:text-apricot motion-safe:transition-[color,rotate] motion-safe:duration-500" />
              </summary>
              <p className="max-w-prose px-4 pb-6 leading-relaxed text-ink sm:px-6 sm:text-lg">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function DestinationPlanning({ lang, current, catalog }: { lang: Locale; current: DestinationKey; catalog: string }) {
  const copy = messages[lang];
  const detail = copy.destinationPages.detail;

  return (
    <>
      <section id="destination-plan" aria-labelledby="destination-plan-title" className="scroll-mt-20 bg-sand px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 border-l-2 border-apricot pl-5 sm:pl-8">
          <div>
            <h2 id="destination-plan-title" className="text-3xl font-bold tracking-tight text-navy sm:text-5xl">{detail.planTitle}</h2>
            <p className="mt-3 max-w-prose text-lg text-ink">{detail.planIntro}</p>
          </div>
          <Link href={catalog} className="btn btn-primary gap-3">
            {detail.browseTours}<FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section aria-labelledby="other-destinations-title" className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <h2 id="other-destinations-title" className="text-3xl font-bold tracking-tight text-navy sm:text-5xl">{detail.more}</h2>
            <Link href={`/${lang}/destinations`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline decoration-apricot underline-offset-4 focus-visible:outline-2">
              {copy.destinationPages.all}<FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            {nearby[current].map((key) => {
              const destination = destinations[key];

              return (
                <li key={key}>
                  <Link href={`/${lang}/destinations/${key}`} className="group relative isolate flex aspect-[16/9] items-end justify-between gap-3 overflow-hidden bg-navy p-5 text-off-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy sm:p-7">
                    <Image src={destination.image} alt="" fill sizes="(min-width: 1200px) 564px, (min-width: 640px) 50vw, 100vw" className="-z-20 object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
                    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/15 to-transparent" />
                    <span className="text-2xl font-bold sm:text-3xl">{destination[lang]}</span>
                    <FiArrowUpRight aria-hidden="true" className="size-6 shrink-0" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
