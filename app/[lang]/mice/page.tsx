import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  FiArrowRight, FiArrowUpRight, FiAward, FiBriefcase, FiCompass, FiHome, FiMapPin,
  FiChevronDown, FiGift, FiHeart, FiInfo, FiPenTool, FiStar, FiTarget,
  FiTruck, FiUserCheck, FiUsers,
} from "react-icons/fi";
import { PageHero } from "@/components/site/PageHero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { travelContact } from "@/data/contact";
import { mice } from "@/data/mice";
import { isLocale } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { pageAlternates } from "@/i18n/seo";
import { TopicGallery } from "./_components/TopicGallery";

export const instant = false;

const icons = [FiHome, FiTruck, FiCompass, FiUserCheck, FiUsers, FiStar, FiBriefcase, FiMapPin, FiAward];
const servicePhotos = ["/images/antalya/antalya2.jpg", "/images/kapadokya/kapadokya2.jpg", "/images/istanbul/istanbul2.jpg"];
const topicMedia = [
  { icon: FiBriefcase, photo: "/images/istanbul/istanbul4.jpg" },
  { icon: FiAward, photo: "/images/antalya.jpg" },
  { icon: FiPenTool, photo: "/images/izmir/izmir2.jpg" },
  { icon: FiTarget, photo: "/images/antalya/antalya4.jpg" },
  { icon: FiStar, photo: "/images/fethiye/fethiye3.jpg" },
  { icon: FiUsers, photo: "/images/at8.jpg" },
  { icon: FiGift, photo: "/images/kibris/kibris5.jpg" },
  { icon: FiHeart, photo: "/images/kapadokya.jpg" },
];

function MiceDetails({ title, icon: Icon, children, photo, initiallyOpen }: {
  title: string;
  icon: IconType;
  children: ReactNode;
  photo?: string;
  initiallyOpen?: boolean;
}) {
  return (
    <details open={initiallyOpen} name={photo ? "mice-topics" : undefined} data-photo={photo} className="group animated-details">
      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 border-l-2 border-transparent px-4 py-3 text-lg font-bold text-navy marker:content-none hover:border-apricot/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy group-open:border-apricot motion-safe:transition-colors sm:px-5 sm:text-xl [&::-webkit-details-marker]:hidden">
        <Icon aria-hidden="true" className="size-5 shrink-0" />
        {title}
        <FiChevronDown aria-hidden="true" className="ml-auto size-5 shrink-0 text-navy/70 group-open:rotate-180 group-open:text-apricot motion-safe:transition-[color,rotate] motion-safe:duration-500" />
      </summary>
      {photo && (
        <div className="relative mx-4 mb-4 aspect-video overflow-hidden bg-sand sm:mx-5 lg:hidden">
          <Image src={photo} alt="" fill sizes="100vw" className="object-cover" />
        </div>
      )}
      <div className="max-w-prose space-y-5 pt-1 pr-4 pb-6 pl-[3.125rem] leading-relaxed text-ink sm:pr-5 sm:pl-[3.375rem] sm:text-lg">
        {children}
      </div>
    </details>
  );
}

export async function generateMetadata({ params }: PageProps<"/[lang]/mice">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return {
    title: "MICE & DMC | Touchstone Travel",
    description: mice[lang].dmc.paragraphs[1],
    alternates: pageAlternates(lang, (locale) => sitePath(locale, "mice")),
  };
}

export default async function MicePage({ params }: PageProps<"/[lang]/mice">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = mice[lang];
  const title = "MICE & DMC";
  const description = copy.dmc.paragraphs[1];
  const cover = "/images/balon2.jpg";

  return (
    <SiteLayout lang={lang} languagePath={(locale) => sitePath(locale, "mice")}
      loading={{ title, description, photo: cover }}>
      <main lang={lang} className="smooth-section-scroll flex-1 bg-white wrap-anywhere">
        <PageHero
          title={title}
          description={description}
          action={{ href: "#services", label: copy.servicesTitle }}
          image={{ src: cover }}
        />

        <section id="services" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-24">
          <h2 className="mb-10 text-4xl font-bold tracking-tight sm:text-5xl">{copy.servicesTitle}</h2>
          <div className="space-y-12 lg:space-y-20">
            {servicePhotos.map((src, row) => (
              <div key={src} className="grid items-center gap-5 lg:grid-cols-2 lg:gap-16">
                <div className={`scroll-reveal-media relative aspect-video overflow-hidden bg-sand lg:aspect-auto lg:min-h-96 lg:self-stretch ${row % 2 ? "lg:order-last" : ""}`}>
                  <Image src={src} alt="" fill sizes="(min-width: 1280px) 576px, (min-width: 1024px) 45vw, 100vw" className="scroll-reveal-photo object-cover" />
                </div>
                <div>
                  {copy.services.slice(row * 3, row * 3 + 3).map(({ title, description }, index) => {
                    const Icon = icons[row * 3 + index];
                    return (
                      <article key={title} className="scroll-reveal-copy group relative flex gap-4 py-6 sm:gap-6">
                        <span aria-hidden="true" className="scroll-reveal-line absolute inset-x-0 top-0 h-px origin-left bg-sand" />
                        <Icon aria-hidden="true" className="mt-1 size-7 shrink-0 text-navy motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1" strokeWidth={1.5} />
                        <div>
                          <h3 className="text-2xl leading-tight font-semibold tracking-tight">{title}</h3>
                          <p className="mt-2 leading-relaxed text-ink sm:text-lg">{description}</p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="bg-off-white px-5 py-14 sm:px-8 lg:py-24">
          <TopicGallery initialPhoto={topicMedia[0].photo}>
            {copy.topics.map(({ title, paragraphs, items }, index) => (
              <MiceDetails key={title} title={title} initiallyOpen={index === 0} {...topicMedia[index]}>
                {items && (
                  <ul className="space-y-3">
                    {items.map(item => (
                      <li key={item} className="flex items-start gap-2">
                        <FiArrowRight aria-hidden="true" className="mt-[0.3125em] size-[1em] shrink-0 text-apricot" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {paragraphs.map(text => <p key={text}>{text}</p>)}
              </MiceDetails>
            ))}
          </TopicGallery>
        </div>

        <section className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-24">
          <div>
            <p className="mb-4 text-sm font-bold tracking-widest text-navy">DMC</p>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">{copy.dmc.title}</h2>
          </div>
          <div className="space-y-5 leading-relaxed text-ink sm:text-lg">
            <p>{copy.dmc.paragraphs[0]}</p>
            <p>{copy.dmc.paragraphs[2]}</p>
            <figure className="my-9 border-l-2 border-apricot pl-6 text-navy">
              <blockquote className="text-2xl font-semibold tracking-tight">{copy.quote}</blockquote>
              <figcaption className="mt-3 text-base">{copy.credit}</figcaption>
            </figure>
            <div className="border-y border-sand">
              <MiceDetails title={copy.about.title} icon={FiInfo}>
                {copy.about.paragraphs.map(text => <p key={text}>{text}</p>)}
              </MiceDetails>
            </div>
          </div>
        </section>

        <section className="mx-auto mb-16 flex max-w-6xl flex-wrap items-center justify-between gap-6 bg-navy px-5 py-10 sm:px-10">
          <h2 className="text-3xl tracking-tight text-off-white sm:text-4xl">{copy.contact}</h2>
          <a href={`mailto:${travelContact.email}?subject=MICE%20%26%20DMC`} className="btn btn-primary gap-2 hover:border-off-white hover:bg-off-white hover:text-navy focus-visible:outline-off-white active:border-sand active:bg-sand active:text-navy">
            {travelContact.email}<FiArrowUpRight aria-hidden="true" />
          </a>
        </section>
      </main>
    </SiteLayout>
  );
}
