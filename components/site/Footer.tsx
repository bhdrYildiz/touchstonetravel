import Link from "next/link";
import { brandName } from "@/data/brand";
import { destinations } from "@/data/tours/catalog";
import { messages, type Locale } from "@/i18n/locales";

const featuredDestinations = ["cappadocia", "istanbul", "fethiye", "cyprus"] as const;
const footerLink =
  "inline-flex min-h-11 items-center py-1 text-sm text-sand sm:text-base underline-offset-4 hover:text-off-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-off-white";

export function Footer({ lang }: { lang: Locale }) {
  const copy = messages[lang];
  const home = `/${lang}`;
  const tourList = `${home}/tours`;
  const links = [
    { href: home, label: copy.home },
    { href: tourList, label: copy.tours },
    { href: `${home}/mice`, label: "MICE & DMC" },
    { href: `${home}/blog`, label: copy.blog.title },
    { href: `${home}#guest-reviews`, label: copy.footer.reviews },
  ];

  return (
    <footer className="border-t-2 border-apricot/65 bg-navy px-4 text-off-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 py-12 sm:gap-x-9 sm:py-16 md:grid-cols-[1.4fr_1fr_1fr] md:gap-x-10 lg:gap-x-16 lg:py-20">
          <div className="col-span-2 border-b border-off-white/20 pb-6 md:col-span-1 md:border-b-0 md:pb-0">
            <Link
              href={home}
              className="inline-flex min-h-11 items-center text-2xl font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-off-white sm:text-4xl"
            >
              {brandName}
            </Link>
            <p className="mt-4 max-w-[32ch] leading-relaxed text-sand sm:text-lg">{copy.footer.description}</p>
          </div>

          <nav aria-labelledby="footer-explore" className="md:border-l md:border-off-white/20 md:pl-8 lg:pl-10">
            <h2 id="footer-explore" className="mb-3 text-base font-semibold text-off-white sm:text-lg">{copy.footer.explore}</h2>
            <ul>
              {links.map(({ href, label }) => (
                <li key={href}><Link href={href} className={footerLink}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-destinations" className="md:border-l md:border-off-white/20 md:pl-8 lg:pl-10">
            <h2 id="footer-destinations" className="mb-3 text-base font-semibold text-off-white sm:text-lg">{copy.footer.destinations}</h2>
            <ul>
              {featuredDestinations.map((destination) => (
                <li key={destination}>
                  <Link href={`${home}/destinations/${destination}`} className={footerLink}>
                    {destinations[destination][lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 border-t border-off-white/20 py-3 text-sm text-sand sm:py-5">
          <p>© {brandName}</p>
          <Link href={`${home}/photo-credits`} className={footerLink}>{copy.featuredDestinations.photoCredits}</Link>
        </div>
      </div>
    </footer>
  );
}
