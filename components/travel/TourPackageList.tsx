import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiClock, FiMapPin } from "react-icons/fi";
import { packageDuration, tourPackages } from "@/data/tour-packages/catalog";
import { messages, type Locale } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";

export function TourPackageList({ lang, stacked = false, compact = false, packages = tourPackages }: {
  lang: Locale;
  stacked?: boolean;
  compact?: boolean;
  packages?: readonly (typeof tourPackages)[number][];
}) {
  const copy = messages[lang].tourPackages;
  const Heading = stacked || compact ? "h3" : "h2";

  return (
    <ul className={compact ? "grid gap-5 sm:grid-cols-2" : stacked ? "scroll-stack space-y-4 [--scroll-stack-start:3rem]" : "space-y-6"}>
      {packages.map((tourPackage) => {
        const { key, slug, image } = tourPackage;
        const { title, description, highlights } = copy[key];
        const duration = packageDuration(copy.duration, tourPackage);
        return (
          <li key={key} className={stacked ? "scroll-stack-card min-w-0 focus-within:z-10" : "min-w-0"}>
            <article className={`group overflow-hidden border border-sand bg-white text-navy ${compact ? "flex h-full flex-col" : "grid md:grid-cols-2"}`}>
              <div className={`relative overflow-hidden bg-sand ${compact ? "aspect-video" : "min-h-[clamp(11rem,30svh,18rem)] md:min-h-[clamp(22rem,60svh,32rem)]"}`}>
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes={compact ? "(min-width: 1200px) 566px, (min-width: 640px) 50vw, 100vw" : "(min-width: 1200px) 576px, (min-width: 768px) 50vw, 100vw"}
                  className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105 motion-safe:group-focus-within:scale-105"
                />
              </div>
              <div className={`flex min-w-0 flex-col items-start border-t-2 border-apricot ${compact ? "flex-1 p-5 sm:p-7" : "justify-center p-6 sm:p-8 md:border-t-0 lg:p-12"}`}>
                <p className="mb-3 inline-flex items-center gap-2 border border-sand bg-off-white px-3 py-1.5 text-sm font-semibold text-navy">
                  <FiClock aria-hidden="true" className="size-5 shrink-0 text-apricot" />
                  {duration}
                </p>
                <Heading className={`leading-tight font-bold tracking-tight text-balance text-navy ${compact ? "text-2xl sm:text-3xl" : "text-3xl lg:text-4xl xl:text-5xl"}`}>{title}</Heading>
                <p className="mt-3 max-w-[48ch] leading-relaxed text-ink lg:mt-4 lg:text-lg">{description}</p>
                {highlights && (
                  <ul className="mt-4 flex w-full flex-wrap gap-x-4 gap-y-2 border-t border-sand pt-3 sm:mt-5 sm:pt-4">
                    {highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-1.5 text-sm font-semibold text-navy">
                        <FiMapPin aria-hidden="true" className="size-4 shrink-0 text-apricot" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
                <div className={compact ? "mt-auto pt-5" : "mt-5 sm:mt-6"}>
                  <Link
                    href={sitePath(lang, "tour-packages", slug)}
                    aria-label={`${messages[lang].experienceCatalog.view}: ${title}`}
                    className="btn btn-primary gap-2"
                  >
                    {messages[lang].experienceCatalog.view} <FiArrowUpRight aria-hidden="true" className="shrink-0" />
                  </Link>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
