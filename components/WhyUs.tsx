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
    <section aria-labelledby="why-us" className="border-y border-sand bg-off-white px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="border-b border-navy/20 pb-5 sm:pb-6">
          <h2 id="why-us" className="scroll-mt-24 text-3xl leading-tight font-bold tracking-tight text-navy sm:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink sm:text-lg">{copy.description}</p>
        </div>

        <ul className="mt-6 grid gap-4 sm:mt-8 md:grid-cols-2 lg:gap-6">
          {benefits.map(({ icon: Icon, title, description }) => (
            <li key={title} className="border border-sand bg-white p-6 sm:p-8">
              <div aria-hidden="true" className="grid size-14 place-items-center border-b-2 border-apricot bg-off-white text-navy">
                <Icon className="size-8" focusable="false" />
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-navy sm:text-2xl">{title}</h3>
              <p className="mt-2 max-w-prose leading-relaxed text-ink sm:text-lg">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
