import { messages, type Locale } from "@/i18n/locales";
import { HeroVideo } from "./Video";
import { TourSearch } from "./TourSearch";

export function Hero({ lang }: { lang: Locale }) {
  const copy = messages[lang];

  return (
    <section
      className="relative isolate grid min-h-svh items-center overflow-hidden bg-navy bg-cover bg-center"
      style={{ backgroundImage: "url('/images/videoPoster.jpg')" }}
    >
      <HeroVideo playLabel={copy.playVideo} pauseLabel={copy.pauseVideo} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gray-800 opacity-70" />
      <div className="relative mx-auto w-full max-w-6xl px-4 pt-28 pb-20 text-center sm:px-6 md:pt-32 md:pb-24">
        <h1 className="mx-auto max-w-4xl text-4xl leading-[1.05] font-bold tracking-tight text-off-white sm:text-5xl lg:text-7xl">
          {copy.title}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-off-white sm:text-lg">
          {copy.description}
        </p>
        <TourSearch lang={lang} />
      </div>
    </section>
  );
}
