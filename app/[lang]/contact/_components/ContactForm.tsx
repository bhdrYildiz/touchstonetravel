"use client";

import { useState } from "react";
import { FiMail } from "react-icons/fi";
import { tripContactLinks } from "@/data/contact";
import type { Locale, messages } from "@/i18n/locales";

const fieldClass = "min-h-12 w-full min-w-0 border border-navy/20 bg-white px-3 py-2 text-base font-normal text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy";
const labelClass = "grid min-w-0 gap-2 text-sm font-bold text-navy";

export function ContactForm({ copy }: { copy: (typeof messages)[Locale]["contact"] }) {
  const [incomplete, setIncomplete] = useState(false);
  const form = copy.form;

  return (
    <section id="contact-form" aria-labelledby="message-title" className="min-w-0 scroll-mt-6 border border-sand bg-white p-5 sm:p-8">
      <h2 id="message-title" className="text-2xl tracking-tight sm:text-3xl">{form.title}</h2>
      <p id="message-instructions" className="mt-2 text-sm leading-relaxed text-ink">{form.instructions}</p>

      <form method="post" aria-describedby="message-instructions" className="mt-6 grid gap-4" onSubmit={(event) => {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        const name = String(values.get("name") ?? "").trim();
        const email = String(values.get("email") ?? "").trim();
        const subject = String(values.get("subject") ?? "").trim();
        const message = String(values.get("message") ?? "").trim();

        if (!name || !email || !subject || !message) {
          setIncomplete(true);
          return;
        }

        setIncomplete(false);
        const body = [`${form.name}: ${name}`, `${copy.email}: ${email}`, "", message].join("\r\n");
        window.location.href = tripContactLinks(subject, body).emailHref;
      }}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            {form.name}
            <input name="name" autoComplete="name" required maxLength={100} className={fieldClass} />
          </label>
          <label className={labelClass}>
            {copy.email}
            <input type="email" name="email" autoComplete="email" required maxLength={254} className={fieldClass} />
          </label>
        </div>
        <label className={labelClass}>
          {form.subject}
          <input name="subject" required maxLength={160} className={fieldClass} />
        </label>
        <label className={labelClass}>
          {form.message}
          <textarea name="message" required rows={5} maxLength={2000} className={`${fieldClass} resize-y`} />
        </label>
        {incomplete && <p role="alert" className="text-sm font-semibold text-navy">{form.incomplete}</p>}
        <button type="submit" className="btn btn-primary w-fit cursor-pointer gap-2.5">
          <FiMail aria-hidden="true" className="size-4 shrink-0" />
          {form.submit}
        </button>
      </form>
    </section>
  );
}
