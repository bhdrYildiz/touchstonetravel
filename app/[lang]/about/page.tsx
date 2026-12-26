import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowUpRight } from "react-icons/fi";
import { Reviews } from "@/components/sections/Reviews";
import { reviewsForLocale } from "@/data/reviews";
import { PageHero } from "@/components/site/PageHero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { WhyUs } from "@/components/sections/WhyUs";
import { destinations } from "@/data/tours/catalog";
import { isLocale, messages } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { pageAlternates } from "@/i18n/seo";

import { TripPlanning } from "./_components/TripPlanning";
import { StorySections } from "./_components/StorySections";

export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return {
    title: `${messages[lang].navbar.about} | Touchstone Travel`, description: messages[lang].about.intro,
    alternates: pageAlternates(lang, (locale) => sitePath(locale, "about")),
  };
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
    <SiteLayout lang={lang} languagePath={(locale) => sitePath(locale, "about")}
      loading={{ title: about.title, description: about.intro, photo: destinations.fethiye.image }}>
      <main className="smooth-section-scroll flex-1 bg-white">
        <PageHero
          title={about.title}
          description={about.intro}
          action={{ href: "#approach", label: about.readApproach }}
          image={{ src: destinations.fethiye.image, alt: about.coastAlt }}
        />

        <section id="approach" aria-labelledby="story-title" className="scroll-mt-5 border-b border-sand bg-white py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 id="story-title" className="mb-9 max-w-3xl text-4xl leading-tight font-bold tracking-tight sm:mb-14 sm:text-5xl lg:text-6xl">
              {about.storyTitle}
            </h2>
          </div>
          <StorySections>
            {chapters.map((chapter, index) => (
              <li key={chapter.image} className="about-chapter border-t border-sand pt-6 lg:pt-12">
                <article className={`grid gap-5 lg:min-h-[105svh] ${index % 2 === 0 ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]" : "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"}`}>
                  <figure className={`story-reveal-photo relative mx-2 aspect-[10/7] min-w-0 overflow-clip bg-off-white sm:mx-3 lg:sticky lg:top-[calc(var(--site-navbar-offset)+4rem)] lg:mx-0 lg:h-[min(62svh,33rem)] lg:self-start lg:aspect-auto ${index % 2 === 0 ? "lg:col-start-2 lg:row-start-1" : ""}`}>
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

        <Reviews {...reviewsForLocale(lang)} />

        <section aria-labelledby="about-planning" className="bg-white px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 bg-navy px-6 py-8 text-off-white sm:px-10 sm:py-10">
            <h2 id="about-planning" className="text-3xl tracking-tight text-off-white sm:text-4xl">{copy.homeCta.title}</h2>
            <Link href={sitePath(lang, "plan-your-trip")} className="btn btn-primary gap-3 hover:border-off-white hover:bg-off-white hover:text-navy focus-visible:outline-off-white">
              {copy.planTrip}<FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
