import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { tourPhoto } from "@/data/destinations";
import { destinations, tourPath, type Tour } from "@/data/tours/catalog";
import { messages, type Locale } from "@/i18n/locales";

export function TourCard({ tour, lang, sizes }: { tour: Tour; lang: Locale; sizes?: string }) {
  const { title, summary } = tour.translations[lang];
  const catalog = messages[lang].tourCatalog;

  return (
    <article className="group flex h-full flex-col border border-sand bg-white">
      <div className="relative aspect-[16/10] overflow-hidden bg-sand">
        <Image src={tourPhoto(tour)} alt="" fill sizes={sizes ?? "(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"} className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" />
        <span className="absolute left-3 top-3 bg-white px-3 py-1 text-sm font-semibold text-navy">{tour.kind === "tour" ? catalog.tour : catalog.activity}</span>
      </div>
      <div className="flex flex-1 flex-col items-start p-5 sm:p-6">
        <p className="flex items-center gap-2 text-sm font-semibold text-navy"><FiMapPin aria-hidden="true" />{destinations[tour.destination][lang]}</p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight text-navy">{title}</h3>
        <p className="mb-5 mt-2 leading-relaxed text-ink">{summary}</p>
        <Link href={tourPath(tour, lang)} aria-label={`${catalog.view} · ${title}`} className="btn btn-secondary mt-auto gap-2">
          {catalog.view}<FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
