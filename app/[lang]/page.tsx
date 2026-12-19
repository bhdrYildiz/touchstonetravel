import { notFound } from "next/navigation";
import { Hero } from "@/components/Home/Hero/Hero";
import { SiteLayout } from "@/components/Layout/SiteLayout";
import { Experiences } from "@/components/Home/Experiences";
import { Destinations } from "@/components/Home/Destinations";
import { TripShowcase } from "@/components/Home/TripShowcase";
import { TourPackages } from "@/components/Home/TourPackages";
import { Blog } from "@/components/Home/Blog";
import { CallToAction } from "@/components/Home/CallToAction";
import { posts } from "@/data/blog";
import { Reviews } from "@/components/Home/Reviews";
import { WhyUs } from "@/components/WhyUs";
import { destinations, homeTours, tourPath, tours, type Tour } from "@/data/tours";
import { isLocale, messages } from "@/i18n/locales";

export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const { title, description } = messages[lang];
  return { title, description };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const copy = messages[lang];
  const itineraries = homeTours.filter(({ kind }) => kind === "tour");
  const featuredActivities = [
    ...homeTours.filter(({ kind }) => kind === "activity"),
    ...tours.filter(({ kind, destination }) => kind === "activity" && destination === "cappadocia"),
  ].slice(0, 2);
  const featuredExperiences = [...itineraries.slice(0, 4), ...featuredActivities];
  const toCard = (tour: Tour) => ({
    id: tour.id,
    kind: tour.kind,
    href: tourPath(tour, lang),
    title: tour.translations[lang].title,
    summary: tour.translations[lang].summary,
    destination: destinations[tour.destination][lang],
    image: destinations[tour.destination].image,
  });

  return (
    <SiteLayout overlayHeader lang={lang} languagePath={(locale) => `/${locale}`}>
      <main className="flex-1">
        <Hero lang={lang} />
        <Destinations lang={lang} />
        <TripShowcase
          copy={copy.tripShowcase}
          trips={itineraries.map((tour) => {
            const { href, title, summary, destination, image } = toCard(tour);
            return { href, title, summary, destination, image };
          })}
        />
        <WhyUs lang={lang} />
        <Experiences
          copy={copy.experienceCatalog}
          allHref={`/${lang}/tours`}
          experiences={featuredExperiences.map(toCard)}
        />
        <Reviews lang={lang} />
        <TourPackages lang={lang} />
        <Blog
          copy={copy.blog}
          allHref={`/${lang}/blog`}
          posts={posts.map(({ image, translations }) => ({
            image,
            title: translations[lang].title,
            href: `/${lang}/blog/${translations[lang].slug}`,
          }))}
        />
        <CallToAction lang={lang} />
      </main>
    </SiteLayout>
  );
}
