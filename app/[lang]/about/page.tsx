import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowDown, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { Reviews } from "@/components/Home/Reviews";
import { SiteLayout } from "@/components/Layout/SiteLayout";
import { WhyUs } from "@/components/WhyUs";
import { destinations } from "@/data/tours";
import { isLocale, messages } from "@/i18n/locales";

import { TripPlanning } from "./TripPlanning";
import { StorySections } from "./StorySections";

export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return { title: `${messages[lang].navbar.about} | Touchstone Travel`, description: messages[lang].about.intro };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const copy = messages[lang];
  const about = copy.about;
  const chapters = [
    { image: "/images/balon2.jpg", ...about.personal, paragraphs: about.storyParagraphs.personal },
    { image: "/images/kibris/kibris.jpg", ...about.team, paragraphs: about.storyParagraphs.team },
    { image: "/images/yarimada.jpg", ...about.feeling, paragraphs: about.storyParagraphs.feeling },
    { image: "/images/tur40.jpg", ...about.feeling, paragraphs: about.storyParagraphs.feeling },

  ];

  return (
    <SiteLayout lang={lang} languagePath={(locale) => `/${locale}/about`}>
      <main className="flex-1 bg-white">
        <section className="bg-white px-4 pt-12 pb-12 sm:px-6 sm:py-16 lg:py-20" aria-labelledby="about-title">
          <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <p className="mb-4 border-l-2 border-apricot pl-3 text-sm font-semibold text-navy">{copy.navbar.about}</p>
              <h1 id="about-title" className="max-w-[13ch] text-4xl leading-[1.04] font-bold tracking-tight sm:text-6xl lg:text-7xl">
                {about.title}
              </h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-ink">{about.intro}</p>
              <Link href="#approach" className="btn btn-secondary mt-7 gap-3">
                {about.readApproach}<FiArrowDown aria-hidden="true" />
              </Link>
            </div>
            <figure>
              <div className="relative aspect-[4/3] bg-sand sm:aspect-[16/10]">
                <Image src={destinations.fethiye.image} alt={about.coastAlt} fill preload
                  sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 flex items-center gap-2 text-sm font-semibold text-navy">
                <FiMapPin aria-hidden="true" />{destinations.fethiye[lang]}
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="approach" aria-labelledby="story-title" className="border-y border-sand bg-white py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 id="story-title" className="mb-9 max-w-3xl text-4xl leading-tight font-bold tracking-tight sm:mb-14 sm:text-5xl lg:text-6xl">
              {about.storyTitle}
            </h2>
          </div>
          <StorySections>
            {chapters.map((chapter, index) => (
              <li key={chapter.image} className="about-chapter border-t border-sand pt-6 lg:pt-12">
                <article className={`grid gap-5 lg:min-h-[105svh] ${index % 2 === 0 ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]" : "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"}`}>
                  <figure className={`story-reveal-photo relative mx-2 aspect-[10/7] min-w-0 overflow-clip bg-off-white sm:mx-3 lg:sticky lg:top-16 lg:mx-0 lg:h-[min(62svh,33rem)] lg:self-start lg:aspect-auto ${index % 2 === 0 ? "lg:col-start-2 lg:row-start-1" : ""}`}>
                    <Image src={chapter.image} alt={chapter.alt} fill sizes="(min-width: 1024px) 52vw, (min-width: 640px) calc(100vw - 1.5rem), calc(100vw - 1rem)" className="object-cover" />
                  </figure>

                  <div className={`story-reveal-copy w-full min-w-0 max-w-xl px-4 sm:px-6 lg:px-10 lg:pt-[13svh] lg:pb-[24svh] xl:px-14 ${index % 2 === 0 ? "lg:col-start-1 lg:row-start-1 lg:justify-self-end" : ""}`}>
                    <h3 className="max-w-[16ch] text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">{chapter.title}</h3>
                    <div className="mt-5 max-w-prose space-y-5 text-base leading-relaxed text-ink sm:text-lg lg:space-y-8">
                      <p>{chapter.description}</p>
                      {chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </StorySections>
        </section>

        <WhyUs lang={lang} />

        <TripPlanning lang={lang} />

        <Reviews lang={lang} />

        <section aria-labelledby="about-planning" className="bg-white px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 bg-navy px-6 py-8 text-off-white sm:px-10 sm:py-10">
            <h2 id="about-planning" className="text-3xl tracking-tight text-off-white sm:text-4xl">{copy.homeCta.title}</h2>
            <Link href={`/${lang}/plan-your-trip`} className="btn btn-primary gap-3 hover:border-off-white hover:bg-off-white hover:text-navy focus-visible:outline-off-white">
              {copy.planTrip}<FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
