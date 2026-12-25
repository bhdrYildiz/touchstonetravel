"use client";

import { useState } from "react";
import { FiMail, FiMessageCircle } from "react-icons/fi";
import { SiteSelect } from "@/components/site/SiteSelect";
import { tripContactLinks } from "@/data/contact";
import type { Locale, messages } from "@/i18n/locales";

const guestOptions = Array.from({ length: 30 }, (_, index) => {
  const number = String(index + 1);
  return { value: number, label: number };
});
const fieldClass = "min-h-12 w-full min-w-0 border border-sand bg-white px-3 text-base font-medium text-navy focus-visible:outline-2 focus-visible:outline-offset-2";

type EnquiryCopy = Pick<(typeof messages)[Locale]["tourCatalog"],
  "preferredDate" | "chooseGuests" | "contactTitle" | "contactIntro" | "whatsapp" | "email" | "enquiryDraft"
>;

type TourEnquiryProps = {
  lang: Locale;
  title: string;
  copy: EnquiryCopy;
  guestsLabel: string;
  price?: { label: string; value: string };
};

export function TourEnquiry({ lang, title, copy, guestsLabel, price }: TourEnquiryProps) {
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("");
  const day = date ? new Date(`${date}T00:00:00Z`) : null;
  const formattedDate = day && Number.isFinite(day.getTime())
    ? new Intl.DateTimeFormat(lang, { dateStyle: "long", timeZone: "UTC" }).format(day)
    : "";
  const message = [
    title,
    formattedDate && `${copy.preferredDate}: ${formattedDate}`,
    guests && `${guestsLabel}: ${guests}`,
  ].filter(Boolean).join("\n");
  const { whatsappHref, emailHref } = tripContactLinks(title, message);

  return (
    <section id="tour-contact" aria-labelledby="tour-contact-title" className="scroll-mt-6 border border-sand border-t-2 border-t-apricot bg-white p-5 sm:p-6">
      {price && (
        <div className="mb-4 border-b border-sand pb-4">
          <p className="text-sm font-semibold text-ink">{price.label}</p>
          <p className="mt-1 text-3xl font-bold tabular-nums text-navy">{price.value}</p>
        </div>
      )}
      <h2 id="tour-contact-title" className="text-3xl font-bold tracking-tight text-navy">{copy.contactTitle}</h2>
      <p className="mt-3 leading-relaxed text-ink">{copy.contactIntro}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <label className="grid min-w-0 gap-2 text-sm font-bold text-navy">
          {copy.preferredDate}
          <input type="date" value={date} onInput={(event) => setDate(event.currentTarget.value)} className={fieldClass} />
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-bold text-navy">
          {guestsLabel}
          <SiteSelect label={guestsLabel} value={guests} onValueChange={setGuests}
            options={[{ value: "", label: copy.chooseGuests }, ...guestOptions]} />
        </label>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary flex-1 gap-2">
          <FiMessageCircle aria-hidden="true" className="shrink-0" />{copy.whatsapp}
        </a>
        <a href={emailHref} className="btn btn-secondary flex-1 gap-2">
          <FiMail aria-hidden="true" className="shrink-0" />{copy.email}
        </a>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink">{copy.enquiryDraft}</p>
    </section>
  );
}
