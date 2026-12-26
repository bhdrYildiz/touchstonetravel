import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { SiteLayout } from "@/components/site/SiteLayout";
import { travelContact } from "@/data/contact";
import { destinations } from "@/data/tours/catalog";
import { isLocale, messages } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { pageAlternates } from "@/i18n/seo";
import { ContactForm } from "./_components/ContactForm";

const cover = destinations.cappadocia.image;
const focus = "focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-navy";
const contactIcon = "grid size-10 shrink-0 place-items-center rounded-full border border-navy/15 text-navy";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = messages[lang].contact;

  return {
    title: copy.title,
    description: copy.intro,
    alternates: pageAlternates(lang, (locale) => sitePath(locale, "contact")),
  };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const messagesForPage = messages[lang];
  const copy = messagesForPage.contact;
  const channels = [
    { label: copy.phone, href: travelContact.phoneHref, detail: travelContact.phone, icon: FiPhone },
    { label: copy.email, href: `mailto:${travelContact.email}`, detail: travelContact.email, icon: FiMail },
    { label: copy.address, href: travelContact.mapHref, detail: travelContact.street, city: travelContact.city, icon: FiMapPin },
    { label: "WhatsApp", href: travelContact.whatsappHref, detail: messagesForPage.tourCatalog.whatsapp, icon: FaWhatsapp },
  ];

  return (
    <SiteLayout lang={lang} languagePath={(locale) => sitePath(locale, "contact")}
      loading={{ title: copy.title, description: copy.intro, photo: cover }}>
      <main className="flex-1 bg-white px-5 py-8 sm:px-8 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <section aria-labelledby="contact-title" className="grid bg-navy text-off-white md:grid-cols-[1fr_1.1fr]">
            <div className="min-w-0 self-center px-6 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
              <span aria-hidden="true" className="mb-5 block h-0.5 w-12 bg-apricot" />
              <h1 id="contact-title" className="text-5xl leading-none tracking-tight text-off-white sm:text-6xl lg:text-7xl">
                {copy.title}
              </h1>
              <p className="mt-5 max-w-[38ch] text-base leading-relaxed text-off-white/90 sm:text-lg">{copy.intro}</p>
              <a href={travelContact.whatsappHref}
                className="btn btn-primary mt-6 gap-2.5 hover:border-off-white hover:bg-off-white hover:text-navy focus-visible:outline-off-white">
                <FaWhatsapp aria-hidden="true" className="size-5 shrink-0" />
                {messagesForPage.tourCatalog.whatsapp}
              </a>
            </div>
            <div className="relative aspect-[16/7] min-w-0 overflow-hidden bg-sand md:aspect-auto">
              <Image src={cover} alt="" fill preload data-page-cover="" sizes="(min-width: 1344px) 672px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          </section>

          <div className="mt-5 grid gap-4 sm:mt-7 lg:grid-cols-[1.1fr_1fr]">
            <ContactForm copy={copy} />
            <section aria-labelledby="office-title" className="flex min-w-0 flex-col border border-sand bg-white">
              <div className="flex items-center gap-3 p-5 sm:p-8">
                <span className={contactIcon}>
                  <FiMapPin aria-hidden="true" className="size-5" />
                </span>
                <h2 id="office-title" className="text-2xl tracking-tight sm:text-3xl">{copy.office}</h2>
              </div>
              <iframe title={`${copy.office} · Google Maps`} src={travelContact.mapEmbedHref} loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
                className="block min-h-72 w-full flex-1 border-y border-sand bg-white" />
              <a href={travelContact.mapHref} className={`flex min-h-12 items-center justify-between gap-2 px-5 text-sm font-bold text-navy underline-offset-4 hover:underline sm:px-8 ${focus}`}>
                {copy.directions}<FiArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </a>
            </section>
          </div>

          <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {channels.map(({ label, href, detail, city, icon: Icon }) => (
              <li key={label} className="min-w-0">
                <a href={href} className={`flex h-full flex-col items-start gap-4 border border-sand bg-white p-5 hover:border-navy motion-safe:transition-colors ${focus}`}>
                  <div className="flex w-full items-center justify-between gap-3 text-navy">
                    <span className={contactIcon}>
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <FiArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-lg leading-tight tracking-tight sm:text-xl">{label}</h2>
                    <p className="mt-1.5 text-base leading-relaxed break-words text-ink">
                      {detail}
                      {city && <span className="block">{city}</span>}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ul>

          <Link href={sitePath(lang, "faq")} className={`mt-5 inline-flex min-h-11 items-center gap-2 px-1 text-sm font-bold text-navy underline-offset-4 hover:underline ${focus}`}>
            {messagesForPage.destinationPages.faq.title}<FiArrowUpRight aria-hidden="true" className="shrink-0" />
          </Link>
        </div>
      </main>
    </SiteLayout>
  );
}
