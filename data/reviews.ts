import { messages, type Locale } from "@/i18n/locales";
import type { Tour } from "@/data/tours/catalog";

type Review = {
  id: string;
  tourId?: Tour["id"];
  date: string;
  group?: "couples" | "friends";
  quote: Record<Locale, string>;
};

const reviews: Review[] = [
  {
    id: "cappadocia",
    date: "2025-11",
    group: "couples",
    quote: {
      en: "Our Cappadocia experience was very good. Especially our tour guide, Harun Balaban, got it at its very best.",
      es: "Disfrutamos mucho de Capadocia. Nuestro guía, Harun Balaban, nos ayudó a aprovechar al máximo la visita.",
      fr: "Nous avons beaucoup apprécié la Cappadoce. Notre guide, Harun Balaban, nous a aidés à profiter pleinement du voyage.",
      ru: "Нам очень понравилась поездка в Каппадокию. Наш гид Харун Балабан помог нам получить от неё максимум впечатлений.",
      de: "Unsere Reise nach Kappadokien hat uns sehr gut gefallen. Besonders unser Reiseleiter Harun Balaban hat uns geholfen, das Beste aus dem Besuch zu machen.",
      tr: "Kapadokya deneyimimiz çok güzeldi. Özellikle rehberimiz Harun Balaban sayesinde geziden en iyi şekilde yararlandık.",
    },
  },
  {
    id: "tailoredTour",
    date: "2025-09",
    group: "couples",
    quote: {
      en: "Excellent tour guide. Tailored to our interests. Expert knowledge. Superb English. Very informative. Friendly and good fun! Highly recommended.",
      es: "Fue un guía estupendo. Adaptó la excursión a nuestros intereses. Sabía muchísimo y hablaba un inglés excelente. La visita fue informativa, cercana y divertida. ¡Lo recomendamos sin duda!",
      fr: "Un guide formidable. Il a adapté la visite à nos centres d’intérêt. Il possédait de solides connaissances et parlait un anglais excellent. La visite était enrichissante, chaleureuse et amusante. Nous le recommandons vivement !",
      ru: "Замечательный гид! Он подстроил экскурсию под наши интересы, отлично знал историю и говорил по-английски. Было познавательно, душевно и весело. Однозначно рекомендуем!",
      de: "Ein großartiger Reiseleiter. Er hat die Tour an unsere Interessen angepasst, wusste sehr viel und sprach ausgezeichnet Englisch. Es war informativ, herzlich und unterhaltsam. Wir empfehlen ihn auf jeden Fall!",
      tr: "Harika bir rehberdi. Turu ilgi alanlarımıza göre uyarladı. Bilgisi çok derindi, İngilizcesi mükemmeldi. Hem bilgilendirici hem samimi hem de eğlenceliydi. Kesinlikle tavsiye ederiz!",
    },
  },
  {
    id: "privateTour",
    date: "2025-09",
    group: "friends",
    quote: {
      en: "We had a private two-day tour with Mert. The tour was amazing and Mert is very knowledgeable on the history. He tailored the trip to what we wanted to do and see.",
      es: "Hicimos una excursión privada de dos días con Mert. Fue una experiencia estupenda y Mert sabía mucho de historia. Adaptó el viaje a lo que queríamos hacer y ver.",
      fr: "Nous sommes partis deux jours en visite privée avec Mert. L’excursion était formidable et Mert connaissait très bien l’histoire. Il a adapté la visite à ce que nous voulions faire et voir.",
      ru: "Мы отправились с Мертом в двухдневную индивидуальную поездку. Всё было замечательно, а Мерт оказался прекрасным знатоком истории. Он учёл, что мы хотели увидеть и чем заняться.",
      de: "Wir haben mit Mert eine zweitägige private Tour gemacht. Die Reise war wunderbar, und Mert wusste sehr viel über die Geschichte. Er hat die Tour danach gestaltet, was wir sehen und erleben wollten.",
      tr: "Mert’le iki günlük özel bir tura çıktık. Tur harikaydı ve Mert tarih konusunda çok bilgiliydi. Geziyi yapmak ve görmek istediklerimize göre uyarladı.",
    },
  },
  {
    id: "harunTour",
    date: "2025-11",
    quote: {
      en: "We were very pleasant, especially Mr. Harun who guided us in our attitude, young and knowledgeable, and everything was very nice.",
      es: "Quedamos muy satisfechos con el viaje. Nuestro guía, Harun, era joven y estaba muy bien informado. Todo salió muy bien.",
      fr: "Nous sommes très satisfaits du voyage. Notre guide Harun était jeune et très bien informé. Tout s’est très bien passé.",
      ru: "Мы остались очень довольны поездкой. Наш гид Харун молод и хорошо знает своё дело. Всё прошло замечательно.",
      de: "Wir waren mit der Reise sehr zufrieden. Unser Reiseleiter Harun war jung und sehr sachkundig. Alles hat wunderbar geklappt.",
      tr: "Geziden çok memnun kaldık. Özellikle bize rehberlik eden Harun Bey genç ve bilgiliydi. Her şey çok güzeldi.",
    },
  },
  {
    id: "holidayWelcome",
    date: "2025-08",
    quote: {
      en: "First, thank you very much for the Ace Hotel, which has given us comfort. We also thank Mr. Berkay for welcoming us with a smile and interest.",
      es: "En primer lugar, muchas gracias al Ace Hotel por una estancia cómoda. También agradecemos a Berkay su cálida bienvenida y su atención.",
      fr: "Merci à l’Ace Hotel pour ce séjour confortable. Merci également à Berkay pour son accueil chaleureux et son attention.",
      ru: "Большое спасибо отелю Ace Hotel за комфортное проживание. Отдельная благодарность Беркаю за радушный приём и внимание.",
      de: "Vielen Dank an das Ace Hotel für den angenehmen Aufenthalt. Auch Berkay danken wir für den freundlichen Empfang und die aufmerksame Betreuung.",
      tr: "Öncelikle rahat bir konaklama sağlayan Ace Hotel’e çok teşekkür ederiz. Bizi güler yüzle ve ilgiyle karşılayan Berkay Bey’e de teşekkür ederiz.",
    },
  },
];

export function reviewsForLocale(lang: Locale, tourId?: Tour["id"]) {
  const copy = messages[lang].reviews;
  const formatDate = new Intl.DateTimeFormat(lang, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return {
    copy,
    guestCount: `+${new Intl.NumberFormat(lang).format(50_000)}`,
    reviews: (tourId === undefined ? reviews : reviews.filter((review) => review.tourId === tourId)).map((review) => ({
      id: review.id,
      date: review.date,
      dateLabel: formatDate.format(new Date(`${review.date}-01T00:00:00Z`)),
      group: review.group ? copy[review.group] : undefined,
      quote: review.quote[lang],
    })),
  };
}
