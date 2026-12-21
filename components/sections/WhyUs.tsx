import { FiCompass, FiMap, FiMessageCircle, FiUsers } from "react-icons/fi";
import { messages, type Locale } from "@/i18n/locales";

export function WhyUs({ lang }: { lang: Locale }) {
  const copy = messages[lang].whyUs;
  const benefits = [
    { icon: FiUsers, ...copy.team },
    { icon: FiCompass, ...copy.routes },
    { icon: FiMap, ...copy.planning },
    { icon: FiMessageCircle, ...copy.itinerary },
  ];

  return (
    <section aria-labelledby="why-us" className="bg-off-white px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12 lg:gap-20">
        <div className="scroll-reveal-copy">
          <div aria-hidden="true" className="scroll-reveal-line mb-5 h-0.5 w-12 origin-left bg-apricot" />
          <h2 id="why-us" className="scroll-mt-24 text-3xl leading-tight font-bold tracking-tight text-balance text-navy sm:text-4xl lg:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-ink sm:text-lg">{copy.description}</p>
        </div>

        <ul className="divide-y divide-sand border-y border-sand">
          {benefits.map(({ icon: Icon, title, description }) => (
            <li key={title} className="scroll-reveal-copy flex items-start gap-4 py-5 sm:gap-6 sm:py-6">
              <Icon aria-hidden="true" focusable="false" className="size-9 shrink-0 text-navy sm:size-10" strokeWidth={1.5} />
              <div className="min-w-0">
                <h3 className="relative w-fit max-w-full text-lg font-semibold tracking-tight text-navy after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-apricot hover:after:scale-x-100 motion-safe:after:transition-transform motion-safe:after:duration-300 sm:text-xl">
                  {title}
                </h3>
                <p className="mt-3 max-w-prose leading-relaxed text-ink">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
