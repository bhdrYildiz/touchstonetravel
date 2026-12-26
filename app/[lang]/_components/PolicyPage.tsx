import { notFound } from "next/navigation";
import { SiteLayout } from "@/components/site/SiteLayout";
import { brandName } from "@/data/brand";
import { travelContact } from "@/data/contact";
import { policies, type PolicySlug } from "@/data/policies";
import { isLocale, messages } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";

export async function getPolicy(params: Promise<{ lang: string }>, slug: PolicySlug) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang, policy: policies[lang][slug] };
}

export function PolicyPage({ lang, slug }: { lang: keyof typeof policies; slug: PolicySlug }) {
  const { title, paragraphs } = policies[lang][slug];

  return (
    <SiteLayout lang={lang} languagePath={(locale) => sitePath(locale, slug)}
      loading={{ title, description: paragraphs[0], icon: slug }}>
      <main className="flex-1 bg-off-white px-5 py-12 sm:px-8 sm:py-20">
        <article aria-labelledby="policy-title" className="mx-auto max-w-3xl">
          <header className="border-b border-sand pb-6">
            <p className="mb-3 text-sm font-semibold text-navy">{brandName}</p>
            <h1 id="policy-title" className="text-4xl leading-tight tracking-tight sm:text-6xl">{title}</h1>
          </header>
          <div className="space-y-5 py-7 text-base leading-relaxed text-ink sm:text-lg">
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <section aria-labelledby="policy-contact" className="border-t border-sand pt-5">
            <h2 id="policy-contact" className="text-lg">{messages[lang].tourPackages.details.contact}</h2>
            <a href={`mailto:${travelContact.email}`}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-navy underline decoration-apricot underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
              {travelContact.email}
            </a>
          </section>
        </article>
      </main>
    </SiteLayout>
  );
}
