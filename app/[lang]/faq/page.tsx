import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowRight, FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import { SiteLayout } from "@/components/site/SiteLayout";
import { travelContact } from "@/data/contact";
import { isLocale, messages } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { pageAlternates } from "@/i18n/seo";
import { faqCopy } from "./copy";
import { getFaqGroups } from "./groups";

export async function generateMetadata({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return {
    title: messages[lang].destinationPages.faq.title, description: faqCopy[lang].intro,
    alternates: pageAlternates(lang, (locale) => sitePath(locale, "faq")),
  };
}

export default async function FaqPage({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const title = messages[lang].destinationPages.faq.title;
  const copy = faqCopy[lang];
  const groups = getFaqGroups(lang);

  return (
    <SiteLayout lang={lang} languagePath={(locale) => sitePath(locale, "faq")}
      loading={{ title, description: copy.intro, icon: "faq" }}>
      <main className="smooth-section-scroll flex-1 bg-white">
        <header className="bg-navy px-5 py-12 text-center sm:px-8 sm:py-18 lg:py-22">
          <span aria-hidden="true" className="mx-auto mb-5 block h-0.5 w-12 bg-apricot" />
          <h1 className="text-4xl leading-tight tracking-tight text-balance text-white sm:text-6xl">{title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{copy.intro}</p>
        </header>

        <div className="mx-auto grid max-w-7xl gap-9 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:items-start lg:gap-14 lg:py-18">
          <nav aria-labelledby="faq-topics" className="rounded-xl border border-navy/10 bg-navy/4 p-4 sm:p-5 lg:sticky lg:top-[calc(var(--site-navbar-offset)+2rem)] lg:max-h-[calc(100dvh-4rem-var(--site-navbar-offset))] lg:overflow-y-auto">
            <h2 id="faq-topics" className="border-b border-navy/12 pb-3 text-lg">{copy.topics}</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-3 lg:grid-cols-1">
              {groups.map(({ id, title }) => (
                <li key={id} className="min-w-0">
                  <a href={`#${id}`}
                    className="flex min-h-11 items-center justify-between gap-3 border-b border-navy/12 px-2 py-2.5 text-sm font-semibold text-navy hover:bg-navy/8 focus-visible:outline-2 focus-visible:-outline-offset-2 lg:text-base">
                    <span>{title}</span>
                    <FiArrowRight aria-hidden="true" className="size-4 shrink-0 text-navy/70" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 space-y-8 sm:space-y-10">
            {groups.map(({ id, title, answers }) => (
              <section key={id} id={id} aria-labelledby={`${id}-title`}
                className="scroll-mt-5 rounded-2xl border border-navy/14 bg-white px-4 target:border-apricot sm:px-7">
                <h2 id={`${id}-title`} className="border-b border-navy/12 py-5 text-2xl tracking-tight sm:text-3xl">{title}</h2>
                <div className="divide-y divide-navy/12">
                  {answers.map(({ question, paragraphs, items, link }, index) => (
                    <details key={question} name={`faq-${id}`} open={index === 0} className="group animated-details">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-bold text-navy marker:content-none hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-lg [&::-webkit-details-marker]:hidden">
                        {question}
                        <FiChevronDown aria-hidden="true" className="size-5 shrink-0 text-navy group-open:rotate-180 motion-safe:transition-transform" />
                      </summary>
                      <div className="space-y-3 pb-5 leading-relaxed text-ink sm:pr-7">
                        {paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                        {items && (
                          <ul className="list-disc space-y-1 pl-5 marker:text-navy">
                            {items.map((item) => <li key={item}>{item}</li>)}
                          </ul>
                        )}
                        {link && (
                          <Link href={link.href} className="inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline decoration-apricot underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
                            {link.label}<FiArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                          </Link>
                        )}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            ))}

            <section aria-labelledby="faq-contact" className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-navy/10 bg-navy/4 p-5 sm:p-7">
              <h2 id="faq-contact" className="text-xl">{copy.contact}</h2>
              <a href={travelContact.whatsappHref} className="btn btn-primary gap-2">
                {messages[lang].tourCatalog.whatsapp}<FiArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </a>
            </section>
          </div>
        </div>
      </main>
    </SiteLayout>
  );
}
