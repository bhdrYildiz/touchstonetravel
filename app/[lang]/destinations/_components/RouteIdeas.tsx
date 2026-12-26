import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { destinations } from "@/data/tours/catalog";
import { messages, type Locale } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { Seasons } from "./Seasons";

const routes = [
  ["istanbul", "cappadocia"],
  ["antalya", "fethiye"],
] as const;

const seasonalDestinations = ["cappadocia", "fethiye", "izmir", "istanbul"] as const;

export function RouteIdeas({ lang }: { lang: Locale }) {
  const copy = messages[lang];
  const ideas = copy.destinationPages.routeIdeas;

  return (
    <>
      <section aria-labelledby="route-ideas-title" className="border-t border-sand bg-off-white px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <header className="border-b border-sand pb-6">
            <h2 id="route-ideas-title" className="border-l-2 border-apricot pl-4 text-3xl font-bold tracking-tight text-navy sm:text-5xl">{ideas.title}</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink">{ideas.intro}</p>
          </header>
          <ol className="divide-y divide-sand">
            {routes.map((stops, index) => (
              <li key={stops[0]} className="grid items-center gap-7 py-9 sm:py-12 lg:grid-cols-2 lg:gap-16 lg:py-16">
                <div className={index === 1 ? "scroll-reveal-media lg:col-start-2 lg:row-start-1" : "scroll-reveal-media"}>
                  <div className="grid grid-cols-[1.2fr_1fr] items-center gap-2 sm:gap-4">
                    {stops.map((stop, stopIndex) => (
                      <div key={stop} className={stopIndex === 0 ? "group relative aspect-[4/5] overflow-hidden bg-sand sm:aspect-[5/4]" : "group relative mt-8 aspect-[4/5] overflow-hidden bg-sand sm:mt-14 sm:aspect-[5/4]"}>
                        <Image src={destinations[stop].image} alt="" fill sizes="(min-width: 1024px) 28vw, 55vw" className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className={index === 1 ? "scroll-reveal-copy lg:col-start-1 lg:row-start-1" : "scroll-reveal-copy"}>
                  <h3 className="max-w-md text-3xl font-semibold leading-tight tracking-tight text-navy sm:text-4xl">{ideas.routes[index].title}</h3>
                  <p className="mt-4 max-w-prose leading-relaxed text-ink sm:text-lg">{ideas.routes[index].description}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-sand pt-3 text-navy">
                    {stops.map((stop, stopIndex) => (
                      <div key={stop} className="flex items-center gap-3">
                        {stopIndex === 1 && <FiArrowRight aria-hidden="true" className="shrink-0" />}
                        <Link href={sitePath(lang, "destinations", stop)} className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-sand underline-offset-4 hover:decoration-apricot focus-visible:outline-2 focus-visible:outline-offset-4">
                          <FiMapPin aria-hidden="true" className="shrink-0" />{destinations[stop][lang]}
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Seasons
        title={copy.destinationPages.seasons.title}
        seasons={seasonalDestinations.map((slug, index) => ({
          ...copy.destinationPages.seasons.options[index],
          image: destinations[slug].image,
          href: sitePath(lang, "destinations", slug),
          destination: destinations[slug][lang],
        }))}
      />

      <section aria-labelledby="destination-plan-title" className="border-t border-sand bg-sand px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl items-stretch overflow-clip border border-navy/15 bg-off-white lg:grid-cols-[1.1fr_1fr]">
          <div className="scroll-reveal-copy self-center px-6 py-8 sm:px-10 sm:py-12 lg:px-14">
            <div aria-hidden="true" className="scroll-reveal-line mb-5 h-0.5 w-14 origin-left bg-apricot" />
            <h2 id="destination-plan-title" className="max-w-lg text-3xl font-bold tracking-tight text-navy sm:text-5xl">{ideas.planTitle}</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink">{ideas.planDescription}</p>
            <Link href={sitePath(lang, "plan-your-trip")} className="btn btn-primary group mt-6 gap-3">
              {copy.planTrip}<FiArrowUpRight aria-hidden="true" className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
            </Link>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden bg-sand lg:aspect-auto lg:min-h-80">
            <Image src="/images/balon2.jpg" alt="" fill sizes="(min-width: 1024px) 48vw, 100vw" className="scroll-reveal-photo object-cover" />
          </div>
        </div>
      </section>
    </>
  );
}
