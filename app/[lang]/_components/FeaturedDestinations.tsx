import Image from "next/image";
import Link from "next/link";
import { messages, type Locale } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { destinations, homeTours } from "@/data/tours/catalog";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy";

export function FeaturedDestinations({ lang }: { lang: Locale }) {
  const copy = messages[lang].featuredDestinations;

  return (
    <section aria-labelledby="featured-destinations" className="bg-off-white px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-sand pb-4 sm:mb-8">
          <h2 id="featured-destinations" className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {copy.title}
          </h2>
          <Link href={sitePath(lang, "destinations")} className={`inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline-offset-4 hover:underline ${focus}`}>
            {messages[lang].destinationPages.all} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:gap-6 lg:grid-cols-12 lg:auto-rows-[13rem]">
          {homeTours.filter(({ kind }) => kind === "tour").map((tour, index) => {
            const isLead = tour.destination === "cappadocia";
            const position = isLead
              ? "min-h-86 sm:col-span-2 lg:col-span-8 lg:row-span-2"
              : index < 3 ? "min-h-56 lg:col-span-4 lg:min-h-0" : "min-h-56 lg:col-span-3 lg:min-h-0";
            const destination = destinations[tour.destination];
            const title = destination[lang];

            return (
              <li key={tour.id} className={`min-w-0 ${position}`}>
                <Link href={sitePath(lang, "destinations", tour.destination)} className={`group flex h-full min-h-[inherit] flex-col overflow-hidden border border-sand bg-off-white text-navy ${focus}`}>
                  <div className="relative min-h-0 flex-1 overflow-hidden bg-sand">
                    <Image
                      src={destination.image}
                      alt=""
                      fill
                      sizes={isLead ? "(min-width: 1200px) 760px, (min-width: 1024px) 67vw, 100vw" : "(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw"}
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
                    />
                  </div>
                  <div className="flex min-h-16 items-center justify-between gap-3 border-t border-sand px-4 py-3 sm:px-5">
                    <div className="min-w-0">
                      <h3 className={`font-semibold text-navy ${isLead ? "text-3xl tracking-tight sm:text-4xl" : "text-xl"}`}>{title}</h3>
                      {isLead && <p className="mt-2 max-w-lg text-sm leading-relaxed sm:text-base">{tour.translations[lang].summary}</p>}
                    </div>
                    <span aria-hidden="true" className="shrink-0 text-xl leading-none motion-safe:transition-transform motion-safe:group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
