import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { destinations } from "@/data/tours";
import { messages, type Locale } from "@/i18n/locales";

export function CallToAction({ lang }: { lang: Locale }) {
  const copy = messages[lang];

  return (
    <section aria-labelledby="plan-trip" className="border-t border-navy/15 bg-sand px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl bg-navy text-off-white md:grid-cols-[1fr_1.05fr]">
        <div className="flex flex-col items-start justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
          <span aria-hidden="true" className="mb-6 h-0.5 w-10 bg-apricot sm:mb-7" />
          <h2 id="plan-trip" className="max-w-[13ch] text-4xl leading-[1.05] font-bold tracking-tight text-off-white sm:text-5xl lg:text-6xl">
            {copy.homeCta.title}
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-sand sm:mt-5 sm:text-lg">
            {copy.homeCta.description}
          </p>
          <Link
            href={`/${lang}/plan-your-trip`}
            className="btn btn-primary mt-7 gap-3 hover:border-off-white hover:bg-off-white hover:text-navy focus-visible:outline-off-white sm:mt-8"
          >
            {copy.planTrip}
            <FiArrowUpRight aria-hidden="true" className="size-5" />
          </Link>
        </div>
        <div className="relative aspect-[4/3] bg-sand sm:aspect-[16/9] md:aspect-auto md:min-h-96">
          <Image
            src={destinations.antalya.image}
            alt={copy.homeCta.imageAlt}
            fill
            sizes="(min-width: 1200px) 590px, (min-width: 768px) 52vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
