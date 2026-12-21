import { notFound } from "next/navigation";
import { SiteLayout } from "@/components/site/SiteLayout";
import { destinations, type Tour } from "@/data/tours/catalog";
import { isLocale, messages } from "@/i18n/locales";

const photoCredits = {
  cappadocia: {
    file: "Landscape_in_Rose_Valley_-_Near_Goreme_-_Cappadocia_-_Turkey_-_03_%285764805651%29.jpg",
    author: "Adam Jones from Kelowna, BC, Canada",
    license: "CC BY-SA 2.0",
    licensePath: "by-sa/2.0",
  },
  istanbul: {
    file: "Galata_Tower%2C_Istanbul.jpg",
    author: "Antti T. Nissinen",
    license: "CC BY 2.0",
    licensePath: "by/2.0",
  },
  cyprus: {
    file: "Kyrenia_Harbour_Panorama%2C_North_Cyprus.jpg",
    author: "Zeki Murad",
    license: "CC BY-SA 3.0",
    licensePath: "by-sa/3.0",
  },
  fethiye: {
    file: "Oludeniz.jpg",
    author: "Dan Taylor",
    license: "CC BY 2.0",
    licensePath: "by/2.0",
  },
  antalya: {
    file: "Kalei%C3%A7i_Liman%C4%B1.jpg",
    author: "Enessubasi33",
    license: "CC BY-SA 4.0",
    licensePath: "by-sa/4.0",
  },
  pamukkale: {
    file: "Pamukkale_Travertines.jpg",
    author: "Adilahredzuan001",
    license: "CC BY-SA 4.0",
    licensePath: "by-sa/4.0",
  },
  izmir: {
    file: "Celsus_library_in_Ephesus.jpg",
    author: "Dennis G. Jarvis",
    license: "CC BY-SA 2.0",
    licensePath: "by-sa/2.0",
  },
} satisfies Record<Tour["destination"], {
  file: string;
  author: string;
  license: string;
  licensePath: string;
}>;

export const instant = false;

export default async function PhotoCreditsPage({ params }: PageProps<"/[lang]/photo-credits">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const title = messages[lang].featuredDestinations.photoCredits;
  return (
    <SiteLayout lang={lang} languagePath={(locale) => `/${locale}/photo-credits`}>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6">
        <h1 className="mb-8 text-4xl">{title}</h1>
        <ul className="grid max-w-3xl gap-4 sm:grid-cols-2">
          {Object.entries(photoCredits).map(([id, credit]) => (
            <li key={id} className="border border-sand p-4">
              <p className="font-semibold text-navy">{destinations[id as keyof typeof photoCredits][lang]}</p>
              <a href={`https://commons.wikimedia.org/wiki/File:${credit.file}`} className="underline underline-offset-4">
                {credit.author}
              </a>
              {" · "}
              <a href={`https://creativecommons.org/licenses/${credit.licensePath}/`} className="underline underline-offset-4">
                {credit.license}
              </a>
            </li>
          ))}
        </ul>
      </main>
    </SiteLayout>
  );
}
