import Image from "next/image";
import { messages, type Locale } from "@/i18n/locales";

export function TripPlanning({ lang }: { lang: Locale }) {
  const about = messages[lang].about;
  const steps = [
    { image: "/images/balon4.jpg", ...about.destination },
    { image: "/images/green3.jpg", ...about.itinerary },
    { image: "/images/doga.jpg", ...about.preferences },
  ];

  return (
    <section aria-labelledby="planning-title" className="border-b border-sand bg-white px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)] lg:gap-14">
        <header className="scroll-stack-title z-10 border-b border-sand bg-white py-3 lg:border-0 lg:py-0">
          <h2 id="planning-title" className="text-3xl leading-tight font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            {about.planningTitle}
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink sm:text-base lg:mt-4 lg:text-lg">{about.planningDescription}</p>
        </header>

        <ol className="scroll-stack space-y-4">
          {steps.map(({ image, title, description }) => (
            <li key={image} className="scroll-stack-card border border-sand bg-white">
              <div className="relative h-[clamp(9rem,29svh,20rem)] bg-sand">
                <Image src={image} alt="" fill sizes="(min-width: 1200px) 690px, (min-width: 1024px) 60vw, 100vw" className="object-cover" />
              </div>
              <div className="p-4 sm:p-6">
                <div aria-hidden="true" className="mb-3 h-0.5 w-9 bg-apricot" />
                <h3 className="text-xl font-semibold tracking-tight text-navy sm:text-2xl">{title}</h3>
                <p className="mt-2 max-w-prose leading-relaxed text-ink">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
