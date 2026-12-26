import { destinationStories } from "@/data/destinations";
import { mice } from "@/data/mice";
import { policies } from "@/data/policies";
import { packageDuration, tourPackages } from "@/data/tour-packages/catalog";
import { destinations, tourPath, tours } from "@/data/tours/catalog";
import { messages, type Locale } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";
import { faqCopy } from "./copy";

type AnswerLink = { href: string; label: string };
type Answer = {
  question: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  link?: AnswerLink;
};
type Group = { id: string; title: string; answers: Answer[] };

const regionalTourIds = {
  istanbul: ["historic-peninsula", "bosphorus", "dolmabahce", "islands"],
  cyprus: ["cyprus", "cyprus-boat", "cyprus-diving", "cyprus-paragliding"],
  fethiye: ["fethiye", "fethiye-boat", "fethiye-paragliding", "lycian-way"],
  antalya: ["antalya", "perge-aspendos", "side-manavgat", "koprulu-canyon-rafting"],
  pamukkale: ["pamukkale", "laodikeia-kaklik", "karahayit-thermal", "tripolis-buldan"],
  izmir: ["izmir"],
} satisfies Partial<Record<keyof typeof destinations, string[]>>;
type RegionalDestination = keyof typeof regionalTourIds;

function writtenAnswer([question, paragraph]: readonly [string, string], link?: AnswerLink): Answer {
  return { question, paragraphs: [paragraph], link };
}

export function getFaqGroups(lang: Locale): Group[] {
  const copy = faqCopy[lang];
  const messagesForLanguage = messages[lang];

  function tourAnswers(ids: string[], includeCoverage = false): Answer[] {
    return ids.flatMap((id) => {
      const tour = tours.find((entry) => entry.id === id);
      if (!tour) return [];

      const { title, itinerary, details } = tour.translations[lang];
      const link = { href: tourPath(tour, lang), label: title };
      const answers: Answer[] = [{
        question: copy.programme.replace("{tour}", title),
        paragraphs: details?.overview.length ? details.overview : [itinerary],
        link,
      }];

      if (includeCoverage && details?.coverage?.included.length) {
        answers.push({
          question: copy.included.replace("{tour}", title),
          items: details.coverage.included,
          link,
        });
      }
      return answers;
    });
  }

  return [
    {
      id: "general",
      title: copy.general,
      answers: [
        writtenAnswer(copy.booking, { href: sitePath(lang, "tours"), label: messagesForLanguage.experienceCatalog.title }),
        ...messagesForLanguage.tourCatalog.faq.map(({ question, answer }) => ({ question, paragraphs: [answer] })),
        writtenAnswer(copy.planner, { href: sitePath(lang, "plan-your-trip"), label: messagesForLanguage.planTrip }),
        writtenAnswer(copy.cancel, { href: sitePath(lang, "cancellations-and-refunds"), label: policies[lang]["cancellations-and-refunds"].title }),
      ],
    },
    {
      id: "balloon",
      title: copy.balloon,
      answers: [...tourAnswers(["balloon"], true), writtenAnswer(copy.weather)],
    },
    {
      id: "cappadocia-tours",
      title: copy.routes,
      answers: tourAnswers(["red-tour", "green-tour", "blue-tour"]),
    },
    {
      id: "activities",
      title: copy.activities,
      answers: tourAnswers(["atv", "horseback-riding", "turkish-night"]),
    },
    {
      id: "airport-transfer",
      title: copy.transfers,
      answers: tourAnswers(["private-airport-transfer"], true),
    },
    ...(Object.keys(regionalTourIds) as RegionalDestination[]).map((destination) => {
      const title = destinations[destination][lang];
      const answers = tourAnswers(regionalTourIds[destination]);

      if (destination === "izmir") {
        answers.push({
          question: copy.city.replace("{destination}", title),
          paragraphs: destinationStories.izmir[lang].paragraphs,
          link: { href: sitePath(lang, "destinations", "izmir"), label: title },
        });
      }

      return { id: destination, title, answers };
    }),
    {
      id: "tour-packages",
      title: messagesForLanguage.tourPackages.title,
      answers: [
        writtenAnswer(copy.packages, { href: sitePath(lang, "tour-packages"), label: messagesForLanguage.tourPackages.all }),
        ...tourPackages.map((pack) => {
          const labels = messagesForLanguage.tourPackages;
          const title = labels[pack.key].title;
          return {
            question: copy.programme.replace("{tour}", title),
            paragraphs: [packageDuration(labels.duration, pack), labels.details[pack.key].itinerarySummary],
            link: { href: sitePath(lang, "tour-packages", pack.slug), label: title },
          };
        }),
      ],
    },
    {
      id: "mice",
      title: "MICE & DMC",
      answers: [
        {
          question: copy.eventServices,
          items: mice[lang].services.map(({ title }) => title),
          link: { href: `${sitePath(lang, "mice")}#services`, label: mice[lang].servicesTitle },
        },
        writtenAnswer(copy.event),
      ],
    },
  ];
}
