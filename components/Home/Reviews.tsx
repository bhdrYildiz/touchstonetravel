import { reviews } from "@/data/reviews";
import { messages, type Locale } from "@/i18n/locales";
import { ReviewCarousel } from "./ReviewCarousel";

export function Reviews({ lang }: { lang: Locale }) {
  const copy = messages[lang].reviews;
  const formatDate = new Intl.DateTimeFormat(lang, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <ReviewCarousel
      title={copy.title}
      previous={copy.previous}
      next={copy.next}
      reviews={reviews.map((review) => ({
        id: review.id,
        date: review.date,
        dateLabel: formatDate.format(new Date(`${review.date}-01T00:00:00Z`)),
        group: review.group ? copy[review.group] : undefined,
        quote: review.quote[lang],
      }))}
    />
  );
}
