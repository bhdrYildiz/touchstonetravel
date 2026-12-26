import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FiArrowRight } from "react-icons/fi";
import { PageHero } from "@/components/site/PageHero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { blogAuthor, blogTopics, posts } from "@/data/blog";
import { destinations } from "@/data/tours/catalog";
import { isLocale, messages, type Locale } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { pageAlternates } from "@/i18n/seo";
import { BlogLayout } from "./_components/BlogLayout";

type BlogPageProps = {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ q?: string | string[]; destination?: string | string[] }>;
};

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy";

export async function generateMetadata({ params }: Pick<BlogPageProps, "params">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { title, description } = messages[lang].blog;
  return {
    title, description,
    alternates: pageAlternates(lang, (locale) => sitePath(locale, "blog")),
  };
}

export default function BlogPage(props: BlogPageProps) {
  return (
    <Suspense fallback={<div aria-hidden="true" className="min-h-96 bg-off-white" />}>
      <BlogPageContent {...props} />
    </Suspense>
  );
}

async function BlogPageContent({ params, searchParams }: BlogPageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = messages[lang].blog;
  const cover = "/images/yarimada.jpg";

  return (
    <SiteLayout lang={lang} languagePath={(locale) => sitePath(locale, "blog")}
      loading={{ title: copy.title, description: copy.description, photo: cover }}>
      <main className="smooth-section-scroll bg-off-white">
        <PageHero
          underlineTitle
          title={copy.title}
          description={copy.description}
          action={{ href: "#blog-guides", label: copy.browse }}
          image={{ src: cover }}
        />
        <section id="blog-guides" aria-label={copy.all} className="scroll-mt-6 px-5 py-12 sm:px-8 lg:py-16">
          <Suspense fallback={<div aria-hidden="true" className="mx-auto aspect-[16/7] max-w-7xl bg-sand" />}>
            <BlogGuides lang={lang} searchParams={searchParams} />
          </Suspense>
        </section>
      </main>
    </SiteLayout>
  );
}

async function BlogGuides({ lang, searchParams }: { lang: Locale; searchParams: BlogPageProps["searchParams"] }) {
  const params = await searchParams;
  const copy = messages[lang].blog;
  const path = sitePath(lang, "blog");
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const selected = blogTopics.find((topic) => topic === params.destination);
  const normalize = (value: string) => value.toLocaleLowerCase(lang).normalize("NFD").replace(/\p{M}/gu, "").replaceAll("ı", "i");
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const results = posts.filter((post) => {
    if (selected && post.destination !== selected) return false;
    const { title, summary, paragraphs } = post.translations[lang];
    const text = normalize(`${title} ${summary} ${paragraphs[0] ?? ""} ${destinations[post.destination][lang]}`);
    return terms.every((term) => text.includes(term));
  });
  const date = new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeZone: "UTC" });
  return (
    <BlogLayout lang={lang} filters={{ query, selected }}>
      {(query || selected) && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-sand pb-3 text-sm text-navy">
          <span>{copy.resultCount.replace("{count}", new Intl.NumberFormat(lang).format(results.length))}</span>
          <Link href={`${path}#blog-guides`} className={`font-semibold underline decoration-apricot underline-offset-4 ${focus}`}>{copy.all}</Link>
        </div>
      )}
      {results.length === 0 ? (
        <p className="border border-sand bg-white p-6 text-ink">{copy.noResults}</p>
      ) : (
        <ul className="space-y-9 sm:space-y-12">
          {results.map(({ image, destination, addedOn, translations }) => {
            const { slug, title, summary, paragraphs } = translations[lang];
            const href = `${path}/${slug}`;
            return (
              <li key={slug}>
                <article className="max-w-2xl border-b border-sand pb-8 sm:pb-10">
                  <Link href={href} aria-label={title} className={`group relative block aspect-[16/9] overflow-hidden bg-sand sm:aspect-[2/1] ${focus}`}>
                    <Image src={image} alt="" fill sizes="(min-width: 740px) 672px, calc(100vw - 2.5rem)" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" />
                  </Link>
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-navy/75">
                    <span className="tracking-[0.12em] uppercase">{blogAuthor}</span>
                    <span aria-hidden="true" className="size-1 rounded-full bg-apricot" />
                    <span className="tracking-[0.12em] uppercase">{destinations[destination][lang]}</span>
                    <time dateTime={addedOn} className="sm:ml-auto">{date.format(new Date(`${addedOn}T00:00:00Z`))}</time>
                  </div>
                  <h2 className="mt-3 font-serif text-2xl leading-snug font-normal text-navy sm:text-3xl">
                    <Link href={href} className={`blog-title-underline ${focus}`}>{title}</Link>
                  </h2>
                  <p className="mt-5 max-w-prose text-base leading-relaxed text-ink">{paragraphs[0] ?? summary}</p>
                  <Link href={href} aria-label={`${copy.read}: ${title}`} className={`section-nav-link mt-3 inline-flex min-h-11 items-center gap-3 text-xs font-medium tracking-[0.14em] text-navy uppercase ${focus}`}>
                    {copy.read} <FiArrowRight aria-hidden="true" />
                  </Link>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </BlogLayout>
  );
}
