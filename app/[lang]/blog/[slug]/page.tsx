import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { PageHero } from "@/components/site/PageHero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { blogAuthor, posts } from "@/data/blog";
import { destinations } from "@/data/tours/catalog";
import { isLocale, messages } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { pageAlternates } from "@/i18n/seo";
import { BlogLayout } from "../_components/BlogLayout";

type BlogParams = PageProps<"/[lang]/blog/[slug]">["params"];

export function generateStaticParams({ params }: { params: { lang: string } }) {
  const { lang } = params;
  if (!isLocale(lang)) return [];
  return posts.map(({ translations }) => ({ slug: translations[lang].slug }));
}

async function findPost(params: BlogParams) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();

  const post = posts.find(({ translations }) => translations[lang].slug === slug);
  if (!post) notFound();

  return { lang, post, copy: post.translations[lang] };
}

export async function generateMetadata({ params }: { params: BlogParams }) {
  const { lang, post, copy } = await findPost(params);
  return {
    title: copy.title, description: copy.summary,
    alternates: pageAlternates(lang, (locale) => sitePath(locale, "blog", post.translations[locale].slug)),
  };
}

export default function BlogArticle({ params }: { params: BlogParams }) {
  return (
    <Suspense fallback={<div aria-hidden="true" className="min-h-96 bg-off-white" />}>
      <BlogArticleContent params={params} />
    </Suspense>
  );
}

async function BlogArticleContent({ params }: { params: BlogParams }) {
  const { lang, post, copy } = await findPost(params);
  const labels = messages[lang].blog;
  const date = new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeZone: "UTC" });


  return (
    <SiteLayout lang={lang} languagePath={(locale) => sitePath(locale, "blog", post.translations[locale].slug)}
      loading={{ title: copy.title, description: copy.summary, photo: post.image, previewAction: labels.read }}>
      <main className="smooth-section-scroll flex-1 bg-off-white">
        <PageHero
          breadcrumb={<Breadcrumbs lang={lang} section="blog" title={copy.title} href={sitePath(lang, "blog", copy.slug)} />}
          underlineTitle
          title={copy.title}
          description={copy.summary}
          action={{ href: "#blog-article", label: labels.read }}
          image={{ src: post.image }}
        />
        <div className="px-5 py-12 sm:px-8 lg:py-16">
          <BlogLayout lang={lang}>
            <article id="blog-article" aria-labelledby="page-title" className="max-w-2xl scroll-mt-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-sand pb-4 text-xs text-navy/75">
                <span className="tracking-[0.12em] uppercase">{blogAuthor}</span>
                <span aria-hidden="true" className="size-1 rounded-full bg-apricot" />
                <span className="tracking-[0.12em] uppercase">{destinations[post.destination][lang]}</span>
                <time dateTime={post.addedOn} className="sm:ml-auto">{date.format(new Date(`${post.addedOn}T00:00:00Z`))}</time>
              </div>
              <div className="mt-6 max-w-prose space-y-5 text-base leading-relaxed text-ink sm:text-lg">
                {copy.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <Link href={sitePath(lang, "blog")} className="section-nav-link mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-navy focus-visible:outline-2 focus-visible:outline-offset-4">
                <FiArrowLeft aria-hidden="true" /> {labels.back}
              </Link>
            </article>
          </BlogLayout>
        </div>
      </main>
    </SiteLayout>
  );
}
