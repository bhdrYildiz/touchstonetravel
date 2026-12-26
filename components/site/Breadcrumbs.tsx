import Link from "next/link";
import { FiHome } from "react-icons/fi";
import { brandUrl } from "@/data/brand";
import { messages, type Locale } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";

const navigationLabel = {
  en: "Breadcrumb",
  tr: "Sayfa yolu",
  de: "Navigationspfad",
  es: "Ruta de navegación",
  fr: "Fil d’Ariane",
  ru: "Навигационная цепочка",
} satisfies Record<Locale, string>;

type BreadcrumbsProps = {
  lang: Locale;
  section: "destinations" | "tours" | "tour-packages" | "blog";
  title: string;
  href: string;
};

export function Breadcrumbs({ lang, section, title, href }: BreadcrumbsProps) {
  const copy = messages[lang];
  const sectionLabels: Record<BreadcrumbsProps["section"], string> = {
    destinations: copy.navbar.destinations,
    tours: copy.tourCatalog.title,
    "tour-packages": copy.tourPackages.title,
    blog: copy.blog.title,
  };
  const parents = [
    { name: copy.home, href: `/${lang}` },
    { name: sectionLabels[section], href: sitePath(lang, section) },
  ];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [...parents, { name: title, href }].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.href, brandUrl).href,
    })),
  };

  return (
    <>
      <nav aria-label={navigationLabel[lang]} className="mb-3 min-w-0 sm:mb-4">
        <ol className="flex min-w-0 items-center gap-2 text-xs leading-snug sm:text-sm">
          {parents.map(({ name, href }, index) => (
            <li key={href} className="flex min-w-0 max-w-[48%] shrink-0 items-center gap-2">
              <Link href={href} className="inline-flex min-h-11 min-w-0 items-center gap-1.5 py-2 font-semibold text-navy/85 underline-offset-4 hover:text-navy hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">
                {index === 0 && <FiHome aria-hidden="true" className="size-3.5 shrink-0" />}
                <span className={index === 0 ? "sr-only sm:not-sr-only" : "truncate"}>{name}</span>
              </Link>
              <span aria-hidden="true" className="text-navy/45">/</span>
            </li>
          ))}
          <li aria-current="page" className="min-w-0 truncate text-navy/70">{title}</li>
        </ol>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replaceAll("<", "\\u003c"),
      }} />
    </>
  );
}
