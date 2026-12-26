import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/PageHero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { TourPackageList } from "@/components/travel/TourPackageList";
import { isLocale, messages } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { pageAlternates } from "@/i18n/seo";

type PackageListPageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PackageListPageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { title, intro } = messages[lang].tourPackages;
  return {
    title, description: intro,
    alternates: pageAlternates(lang, (locale) => sitePath(locale, "tour-packages")),
  };
}

export default async function TourPackagesPage({ params }: PackageListPageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = messages[lang].tourPackages;
  const cover = "/images/istanbul.jpg";

  return (
    <SiteLayout lang={lang} languagePath={(locale) => sitePath(locale, "tour-packages")}
      loading={{ title: copy.title, description: copy.intro, photo: cover }}>
      <main className="smooth-section-scroll bg-off-white">
        <PageHero
          title={copy.title}
          description={copy.intro}
          action={{ href: "#package-list", label: copy.all }}
          image={{ src: cover }}
        />
        <div id="package-list" className="scroll-mt-5 px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <TourPackageList lang={lang} />
          </div>
        </div>
      </main>
    </SiteLayout>
  );
}
