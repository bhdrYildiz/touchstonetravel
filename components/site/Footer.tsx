import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiFacebook, FiInstagram, FiMail, FiPhone } from "react-icons/fi";
import { FaStar, FaWhatsapp } from "react-icons/fa";
import { brandLogo, brandName, tripadvisorProfileUrl, tripadvisorReviewSnapshot } from "@/data/brand";
import { travelContact } from "@/data/contact";
import { policies, policySlugs } from "@/data/policies";
import { destinations } from "@/data/tours/catalog";
import { messages, type Locale } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { FooterAiSummary } from "./FooterAiSummary";

const featuredDestinations = ["cappadocia", "istanbul", "fethiye"] as const;
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";
const footerLink = `inline-flex min-h-11 items-start gap-2 py-2.5 text-sm leading-snug text-sand underline-offset-4 hover:text-apricot hover:underline ${focus}`;

export function Footer({ lang }: { lang: Locale }) {
  const copy = messages[lang];
  const rating = new Intl.NumberFormat(lang, { minimumFractionDigits: 1 }).format(tripadvisorReviewSnapshot.rating);
  const reviewCount = copy.footer.reviewCount.replace("{count}", new Intl.NumberFormat(lang).format(tripadvisorReviewSnapshot.count));
  const home = `/${lang}`;
  const destinationList = sitePath(lang, "destinations");
  const contactLinks = [
    { label: "Instagram", href: travelContact.instagramHref, icon: FiInstagram },
    { label: "Facebook", href: travelContact.facebookHref, icon: FiFacebook },
    { label: "WhatsApp", href: travelContact.whatsappHref, icon: FaWhatsapp },
    { label: copy.tourCatalog.email, href: `mailto:${travelContact.email}`, icon: FiMail },
  ];
  const groups = [
    {
      id: "footer-explore",
      title: copy.footer.explore,
      links: [
        { href: home, label: copy.home },
        { href: sitePath(lang, "tours"), label: copy.experienceCatalog.title },
        { href: sitePath(lang, "tour-packages"), label: copy.tourPackages.title },
        { href: sitePath(lang, "mice"), label: "MICE & DMC" },
        { href: sitePath(lang, "about"), label: copy.navbar.about },
        { href: sitePath(lang, "blog"), label: copy.blog.title },
        { href: `${home}#tour-search`, label: copy.search.submit },
      ],
    },
    {
      id: "footer-support",
      title: copy.footer.support,
      links: [
        { href: sitePath(lang, "contact"), label: copy.contact.title },
        { href: sitePath(lang, "faq"), label: copy.destinationPages.faq.title },
        { href: `${home}#guest-reviews`, label: copy.footer.reviews },
        ...policySlugs.map((slug) => ({ href: sitePath(lang, slug), label: policies[lang][slug].title })),
      ],
    },
  ];

  return (
    <footer className="bg-navy text-off-white">
      <Link href={sitePath(lang, "plan-your-trip")} prefetch={false}
        className="group block bg-apricot px-5 text-navy hover:bg-sand focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-navy motion-safe:transition-colors sm:px-8">
        <span className="mx-auto flex max-w-7xl items-center justify-between gap-4 py-9 sm:gap-8 sm:py-13 lg:py-16">
          <span className="text-[clamp(2.4rem,8vw,7.25rem)] leading-[0.92] font-bold tracking-tight text-balance">
            {copy.planTrip}
          </span>
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-navy/50 group-hover:bg-navy group-hover:text-off-white sm:size-20 lg:size-28">
            <FiArrowUpRight aria-hidden="true" className="size-6 sm:size-10 lg:size-14" />
          </span>
        </span>
      </Link>

      <div className="px-5 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-x-5 gap-y-9 py-10 sm:grid-cols-[1.3fr_1fr_1fr] sm:gap-x-8 sm:py-14 lg:grid-cols-[1.15fr_0.85fr_0.8fr_2fr] lg:gap-x-7 xl:gap-x-10">
            <div className="col-span-2 min-w-0 sm:col-span-1">
              <Link href={home} prefetch={false} className={`relative block aspect-[2.15] w-44 max-w-full overflow-hidden rounded-lg ${focus}`}>
                <Image src={brandLogo} alt={brandName} fill sizes="176px" className="object-cover object-[center_47%]" />
              </Link>
              <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-sand">{copy.footer.description}</p>
              <a href={travelContact.phoneHref} className={`${footerLink} mt-2 items-center font-semibold`}>
                <FiPhone aria-hidden="true" className="size-4 shrink-0 text-apricot" />
                <span>{travelContact.phone}</span>
              </a>
              <ul className="mt-2 flex flex-wrap gap-1.5 xl:gap-2">
                {contactLinks.map(({ label, href, icon: Icon }) => (
                  <li key={href}>
                    <a href={href} aria-label={label} title={label}
                      className={`grid size-11 place-items-center rounded-lg border border-off-white/30 text-off-white hover:border-apricot hover:bg-apricot hover:text-navy motion-safe:transition-colors ${focus}`}>
                      <Icon aria-hidden="true" className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-3">
                <a href={travelContact.whatsappHref}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-lg bg-apricot px-3 py-2 text-sm font-bold text-navy hover:bg-sand motion-safe:transition-colors ${focus} focus-visible:outline-off-white`}>
                  <FaWhatsapp aria-hidden="true" className="size-4 shrink-0" />
                  {copy.tourCatalog.whatsapp}
                </a>
              </div>
            </div>

            {groups.map(({ id, title, links }) => (
              <nav key={id} aria-labelledby={id} className="min-w-0">
                <h2 id={id} className="mb-3 border-b border-off-white/25 pb-3 text-base text-off-white">{title}</h2>
                <ul>
                  {links.map(({ href, label }) => (
                    <li key={href}>
                      <Link href={href} prefetch={false} className={footerLink}>
                        <FiArrowRight aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-apricot" />
                        <span>{label}</span>
                      </Link>
                    </li>
                  ))}
                  {id === "footer-support" && (
                    <li>
                      <a href={`mailto:${travelContact.email}`} className={footerLink}>
                        <FiArrowUpRight aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-apricot" />
                        <span>{copy.tourCatalog.email}</span>
                      </a>
                    </li>
                  )}
                </ul>
              </nav>
            ))}

            <section aria-labelledby="footer-featured" className="col-span-2 min-w-0 sm:col-span-3 lg:col-span-1">
              <h2 id="footer-featured" className="mb-5 border-b border-off-white/25 pb-3 text-base text-off-white">
                {copy.featuredDestinations.title}
              </h2>
              <ul className="grid grid-cols-3 gap-2 sm:gap-4">
                {featuredDestinations.map((key) => {
                  const destination = destinations[key];
                  return (
                    <li key={key} className="min-w-0">
                      <Link href={sitePath(lang, "destinations", key)} prefetch={false}
                        className={`group relative isolate flex aspect-[3/5] min-h-36 items-end overflow-hidden rounded-xl bg-ink p-2 text-off-white sm:p-3 ${focus}`}>
                        <Image src={destination.image} alt="" fill
                          sizes="(min-width: 1280px) 11rem, (min-width: 1024px) 14vw, 32vw"
                          className="-z-20 object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />
                        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/25 via-45% to-transparent" />
                        <FiArrowUpRight aria-hidden="true" className="absolute top-2 right-2 size-6 rounded-full bg-navy/80 p-1 sm:top-3 sm:right-3 sm:size-8" />
                        <span className="text-xs leading-tight font-bold [overflow-wrap:anywhere] sm:text-base lg:text-lg">{destination[lang]}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link href={destinationList} prefetch={false} className={`${footerLink} mt-2 items-center`}>
                {copy.destinationPages.all}<FiArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-apricot" />
              </Link>
            </section>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-off-white/25 py-5 text-sm text-sand">
            <a id="footer-reviews" href={tripadvisorProfileUrl} className={`flex min-h-11 flex-wrap items-center gap-x-3 gap-y-2 rounded-md border border-off-white/25 px-3 py-2 hover:border-apricot motion-safe:transition-colors ${focus}`}>
              <span aria-hidden="true" className="flex shrink-0 items-center gap-0.5">
                {Array.from({ length: 5 }, (_, index) => (
                  <span key={index} className={`grid size-5 place-items-center rounded-xs ${index < Math.round(tripadvisorReviewSnapshot.rating) ? "bg-apricot text-navy" : "bg-off-white/15 text-off-white"}`}>
                    <FaStar className="size-3" />
                  </span>
                ))}
              </span>
              <span className="font-bold text-off-white">Tripadvisor {rating}/5</span>
              <span className="inline-flex items-center gap-2">
                {reviewCount}<FiArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-apricot" />
              </span>
            </a>
            <FooterAiSummary copy={copy.footer.aiSummary} />
            <p>© {brandName}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
