import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteLayout } from "@/components/Layout/SiteLayout";
import { posts } from "@/data/blog";
import { isLocale, messages } from "@/i18n/locales";

export const instant = false;

type BlogParams = PageProps<"/[lang]/blog/[slug]">["params"];

async function findPost(params: BlogParams) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();

  const post = posts.find(({ translations }) => translations[lang].slug === slug);
  if (!post) notFound();

  return { lang, post, copy: post.translations[lang] };
}

export async function generateMetadata({ params }: { params: BlogParams }) {
  const { copy } = await findPost(params);
  return { title: copy.title, description: copy.summary };
}

export default async function BlogArticle({ params }: { params: BlogParams }) {
  const { lang, post, copy } = await findPost(params);

  return (
    <SiteLayout lang={lang} languagePath={(locale) => `/${locale}/blog/${post.translations[locale].slug}`}>
      <main className="flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <article className="mx-auto max-w-4xl">
          <Link href={`/${lang}#blog`} className="font-semibold text-navy underline underline-offset-4">
            {messages[lang].blog.back}
          </Link>
          <h1 className="mt-6 text-4xl tracking-tight sm:text-5xl">{copy.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink">{copy.summary}</p>
          <div className="relative mt-8 aspect-[16/9] bg-sand">
            <Image src={post.image} alt="" fill sizes="(min-width: 960px) 896px, 100vw" className="object-cover" />
          </div>
          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-ink">
            {copy.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </article>
      </main>
    </SiteLayout>
  );
}
