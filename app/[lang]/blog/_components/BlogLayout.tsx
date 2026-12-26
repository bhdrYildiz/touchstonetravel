import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaTripadvisor, FaWhatsapp } from "react-icons/fa";
import { FiGlobe, FiMail, FiSearch } from "react-icons/fi";
import { blogAuthor, blogTopics, posts } from "@/data/blog";
import { tripadvisorProfileUrl } from "@/data/brand";
import { travelContact } from "@/data/contact";
import { destinations } from "@/data/tours/catalog";
import { messages, type Locale } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";

type BlogFilters = { query: string; selected?: (typeof blogTopics)[number] };
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy";

export function BlogLayout({ lang, children, filters }: { lang: Locale; children: ReactNode; filters?: BlogFilters }) {
  const sidebar = <BlogSidebar lang={lang} filters={filters} />;

  return (
    <div className="mx-auto grid max-w-[67.5rem] items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,34%)] lg:gap-8 xl:gap-10">
      {filters && sidebar}
      <div className="min-w-0 lg:col-start-1 lg:row-start-1">{children}</div>
      {!filters && sidebar}
    </div>
  );
}

function BlogSidebar({ lang, filters }: { lang: Locale; filters?: BlogFilters }) {
  const { query = "", selected } = filters ?? {};
  const copy = messages[lang].blog;
  const path = sitePath(lang, "blog");
  const recentDate = new Intl.DateTimeFormat(lang, { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" });
  const recent = [...posts].sort((first, second) => second.addedOn.localeCompare(first.addedOn)).slice(0, 3);
  const profileLinks = [
    { label: "touchstoneturkey.com", href: "https://www.touchstoneturkey.com/", icon: FiGlobe },
    { label: "Tripadvisor", href: tripadvisorProfileUrl, icon: FaTripadvisor },
    { label: "WhatsApp", href: travelContact.whatsappHref, icon: FaWhatsapp },
    { label: messages[lang].tourCatalog.email, href: `mailto:${travelContact.email}`, icon: FiMail },
  ];

  function topicHref(destination?: string) {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (destination) params.set("destination", destination);
    return `${path}${params.size ? `?${params}` : ""}#blog-guides`;
  }

  return (
    <aside className="min-w-0 divide-y divide-sand border border-sand bg-white lg:sticky lg:top-[calc(var(--site-navbar-offset)+1.5rem)] lg:col-start-2 lg:row-start-1">
      <section aria-labelledby="touchstone-profile" className="px-5 py-7 text-center sm:px-6">
        <div className="relative mx-auto grid size-24 place-items-center overflow-hidden rounded-full bg-navy sm:size-28">
            <Image src="/images/Logo.jpeg" alt="" fill sizes="(min-width: 640px) 112px, 96px" className="object-contain" />
        </div>
        <h2 id="touchstone-profile" className="mt-4 font-serif text-2xl font-normal text-navy">{blogAuthor}</h2>
        <p className="mx-auto mt-2 max-w-[30ch] text-sm leading-relaxed text-ink">{messages[lang].footer.description}</p>
        <ul className="mt-4 flex flex-wrap justify-center gap-1.5">
          {profileLinks.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <a href={href} aria-label={label} title={label} className={`grid size-11 place-items-center rounded-full text-navy hover:bg-off-white ${focus}`}>
                <Icon aria-hidden="true" className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="p-5 sm:px-6">
        <form action={`${path}#blog-guides`} className="flex" method="get" role="search">
          {selected && <input type="hidden" name="destination" value={selected} />}
          <input
            key={query}
            aria-label={copy.search}
            name="q"
            type="search"
            defaultValue={query}
            maxLength={100}
            placeholder={copy.search}
            className="min-h-12 min-w-0 flex-1 border border-sand px-3 text-navy focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
          />
          <button type="submit" aria-label={copy.search} className={`grid size-12 shrink-0 cursor-pointer place-items-center bg-navy text-off-white hover:bg-ink ${focus}`}>
            <FiSearch aria-hidden="true" className="size-5" />
          </button>
        </form>
      </div>

      <div className="p-5 sm:px-6">
        <h2 className="bg-navy px-4 py-3 font-serif text-lg font-normal text-off-white">{copy.topics}</h2>
        <ul className="divide-y divide-sand border border-t-0 border-sand">
          {[{ id: undefined, label: copy.all }, ...blogTopics.map((id) => ({ id, label: destinations[id][lang] }))].map(({ id, label }) => (
            <li key={id ?? "all"}>
              <Link href={topicHref(id)} aria-current={filters && selected === id ? "true" : undefined} className={`block px-5 py-3 text-sm text-navy hover:bg-off-white aria-[current=true]:bg-off-white aria-[current=true]:font-medium ${focus}`}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="hidden p-5 sm:px-6 lg:block">
        <h2 className="bg-navy px-4 py-3 font-serif text-lg font-normal text-off-white">{copy.recent}</h2>
        <ul className="divide-y divide-sand border border-t-0 border-sand">
          {recent.map(({ image, addedOn, translations }) => {
            const { slug, title } = translations[lang];
            return (
              <li key={slug}>
                <Link href={`${path}/${slug}`} className="group flex items-center gap-3 px-3 py-3 text-navy hover:bg-off-white focus-visible:outline-2 focus-visible:outline-offset-[-2px] sm:px-4">
                  <div className="relative size-16 shrink-0 overflow-hidden bg-sand">
                    <Image src={image} alt="" fill sizes="64px" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="line-clamp-2 font-serif text-base leading-snug underline-offset-4 group-hover:underline">{title}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-xs text-ink">
                      <span>{blogAuthor}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={addedOn}>{recentDate.format(new Date(`${addedOn}T00:00:00Z`))}</time>
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
