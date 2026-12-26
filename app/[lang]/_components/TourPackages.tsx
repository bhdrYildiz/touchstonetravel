import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { TourPackageList } from "@/components/travel/TourPackageList";
import { messages, type Locale } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";

export function TourPackages({ lang }: { lang: Locale }) {
  const copy = messages[lang].tourPackages;

  return (
    <section aria-labelledby="tour-packages" className="bg-navy px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 text-center sm:mb-12">
          <div aria-hidden="true" className="scroll-reveal-line mx-auto mb-5 h-0.5 w-12 origin-left bg-apricot" />
          <h2 id="tour-packages" className="text-3xl leading-tight font-bold tracking-tight text-off-white sm:text-4xl lg:text-5xl">
            {copy.title}
          </h2>
          <Link href={sitePath(lang, "tour-packages")} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-off-white underline decoration-apricot underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-off-white">
            {copy.all} <FiArrowUpRight aria-hidden="true" />
          </Link>
        </header>
        <TourPackageList lang={lang} stacked />
      </div>
    </section>
  );
}
