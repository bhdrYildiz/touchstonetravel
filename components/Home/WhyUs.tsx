import { FiCalendar, FiCompass, FiList } from "react-icons/fi";
import { messages, type Locale } from "@/i18n/locales";

export function WhyUs({ lang }: { lang: Locale }) {
  const copy = messages[lang];
  const benefits = [
    { icon: FiCompass, ...copy.whyUs.routes },
    { icon: FiCalendar, ...copy.whyUs.planning },
    { icon: FiList, ...copy.whyUs.itinerary },
  ];

  return (
    <section aria-labelledby="why-us" className="bg-off-white px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 id="why-us" className="text-center text-4xl leading-tight font-bold tracking-tight text-navy sm:text-5xl">
          {copy.whyUs.title}
        </h2>
        <ul className="mt-8 divide-y divide-sand border-y border-sand sm:mt-12 md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
          {benefits.map(({ icon: Icon, title, description }) => (
            <li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 px-2 py-6 sm:px-4 md:flex md:flex-col md:items-center md:gap-0 md:px-6 md:py-9 md:text-center">
              <span className="relative grid size-14 place-items-center text-navy md:size-18">
                <span aria-hidden="true" className="absolute right-0 bottom-1 size-8 bg-apricot/35 md:size-10" />
                <Icon aria-hidden="true" className="relative size-8 md:size-10" />
              </span>
              <div className="md:mt-5">
                <h3 className="text-xl font-semibold tracking-tight text-navy lg:text-2xl">{title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-base leading-relaxed text-ink">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
