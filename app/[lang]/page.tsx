import { notFound } from "next/navigation";
import { Reviews } from "@/components/sections/Reviews";
import { WhyUs } from "@/components/sections/WhyUs";
import { SiteLayout } from "@/components/site/SiteLayout";
import { TripShowcase } from "@/components/travel/TripShowcase";
import { posts } from "@/data/blog";
import { reviewsForLocale } from "@/data/reviews";
import { destinations, homeTours, tourPath, tours, type Tour } from "@/data/tours/catalog";
import { isLocale, messages } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { pageAlternates } from "@/i18n/seo";
import { BlogSection } from "./_components/BlogSection";
import { CallToAction } from "./_components/CallToAction";
import { Experiences } from "./_components/Experiences";
import { FeaturedDestinations } from "./_components/FeaturedDestinations";
import { Hero } from "./_components/Hero";
import { TourPackages } from "./_components/TourPackages";

export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const { title, description } = messages[lang];
  return {
    title, description,
    alternates: pageAlternates(lang, (locale) => `/${locale}`),
  };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const copy = messages[lang];
  const cover = "/images/videoPoster.jpg";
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
    <SiteLayout overlayHeader lang={lang} languagePath={(locale) => `/${locale}`}
      loading={{ title: copy.title, description: copy.description, photo: cover }}>
      <main className="flex-1">
        <Hero
          lang={lang}
          poster={cover}
          copy={{
            title: copy.title,
            description: copy.description,
            playVideo: copy.playVideo,
            pauseVideo: copy.pauseVideo,
            search: copy.search,
          }}
          destinationOptions={Object.entries(destinations).map(([value, labels]) => ({ value, label: labels[lang] }))}
        />
        <FeaturedDestinations lang={lang} />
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
          allHref={sitePath(lang, "tours")}
          experiences={featuredExperiences.map(toCard)}
        />
        <Reviews {...reviewsForLocale(lang)} />
        <TourPackages lang={lang} />
        <BlogSection
          copy={copy.blog}
          allHref={sitePath(lang, "blog")}
          posts={posts.map(({ image, translations }) => ({
            image,
            title: translations[lang].title,
            href: sitePath(lang, "blog", translations[lang].slug),
          }))}
        />
        <CallToAction
          title={copy.homeCta.title}
          description={copy.homeCta.description}
          action={{ href: sitePath(lang, "plan-your-trip"), label: copy.planTrip }}
          image={{ src: destinations.antalya.image, alt: copy.homeCta.imageAlt }}
        />
      </main>
    </SiteLayout>
  );
}
