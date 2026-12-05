import type { Locale } from "@/i18n/locales";

type Review = {
  id: string;
  date: string;
  group?: "couples" | "friends";
  quote: Record<Locale, string>;
};

export const reviews: Review[] = [
  {
    id: "cappadocia",
    date: "2025-11",
    group: "couples",
    quote: {
      en: "Our Cappadocia experience was very good. Especially our tour guide, Harun Balaban, got it at its very best.",
      tr: "Kapadokya deneyimimiz çok güzeldi. Özellikle rehberimiz Harun Balaban sayesinde geziden en iyi şekilde yararlandık.",
    },
  },
  {
    id: "tailoredTour",
    date: "2025-09",
    group: "couples",
    quote: {
      en: "Excellent tour guide. Tailored to our interests. Expert knowledge. Superb English. Very informative. Friendly and good fun! Highly recommended.",
      tr: "Harika bir rehberdi. Turu ilgi alanlarımıza göre uyarladı. Bilgisi çok derindi, İngilizcesi mükemmeldi. Hem bilgilendirici hem samimi hem de eğlenceliydi. Kesinlikle tavsiye ederiz!",
    },
  },
  {
    id: "privateTour",
    date: "2025-09",
    group: "friends",
    quote: {
      en: "We had a private two-day tour with Mert. The tour was amazing and Mert is very knowledgeable on the history. He tailored the trip to what we wanted to do and see.",
      tr: "Mert’le iki günlük özel bir tura çıktık. Tur harikaydı ve Mert tarih konusunda çok bilgiliydi. Geziyi yapmak ve görmek istediklerimize göre uyarladı.",
    },
  },
  {
    id: "harunTour",
    date: "2025-11",
    quote: {
      en: "We were very pleasant, especially Mr. Harun who guided us in our attitude, young and knowledgeable, and everything was very nice.",
      tr: "Geziden çok memnun kaldık. Özellikle bize rehberlik eden Harun Bey genç ve bilgiliydi. Her şey çok güzeldi.",
    },
  },
  {
    id: "holidayWelcome",
    date: "2025-08",
    quote: {
      en: "First, thank you very much for the Ace Hotel, which has given us comfort. We also thank Mr. Berkay for welcoming us with a smile and interest.",
      tr: "Öncelikle rahat bir konaklama sağlayan Ace Hotel’e çok teşekkür ederiz. Bizi güler yüzle ve ilgiyle karşılayan Berkay Bey’e de teşekkür ederiz.",
    },
  },
];
