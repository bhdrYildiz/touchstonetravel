"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { FiArrowDown, FiArrowLeft, FiArrowRight, FiArrowUp, FiCheck, FiMail, FiMapPin, FiMessageCircle } from "react-icons/fi";
import { tripContactLinks } from "@/data/contact";
import type { Locale, messages } from "@/i18n/locales";

type Choice = {
  id: string;
  name: string;
  image: string;
  tours: { id: string; title: string; summary: string; kind: string }[];
};

type Stop = { id: string; nights: number; tourIds: string[] };

type PlannerProps = {
  lang: Locale;
  copy: (typeof messages)[Locale]["tripPlanner"];
  choices: Choice[];
};

const nightOptions = Array.from({ length: 31 }, (_, index) => index);
const guestOptions = Array.from({ length: 30 }, (_, index) => index + 1);
const fieldClass = "min-h-12 min-w-0 border border-sand bg-white px-3 text-base text-navy focus-visible:outline-2 focus-visible:outline-offset-2";
const orderButton = "inline-grid size-9 place-items-center border border-sand text-navy enabled:cursor-pointer enabled:hover:border-apricot focus-visible:outline-2 disabled:opacity-35";

export function TripPlanner({ lang, copy, choices }: PlannerProps) {
  const [step, setStep] = useState(0);
  const [stops, setStops] = useState<Stop[]>([]);
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const heading = useRef<HTMLHeadingElement>(null);

  const route = stops.flatMap((stop) => {
    const choice = choices.find(({ id }) => id === stop.id);
    if (!choice) return [];
    return [{ ...stop, name: choice.name, tours: choice.tours.filter(({ id }) => stop.tourIds.includes(id)) }];
  });
  const totalNights = route.reduce((total, stop) => total + stop.nights, 0);
  const arrival = date
    ? new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`))
    : copy.flexible;

  function goTo(nextStep: number) {
    setStep(nextStep);
    requestAnimationFrame(() => heading.current?.focus());
  }

  function toggleDestination(id: string) {
    setStops((current) => current.some((stop) => stop.id === id)
      ? current.filter((stop) => stop.id !== id)
      : [...current, { id, nights: 2, tourIds: [] }]);
  }

  function updateStop(id: string, update: (stop: Stop) => Stop) {
    setStops((current) => current.map((stop) => stop.id === id ? update(stop) : stop));
  }

  function moveStop(id: string, offset: -1 | 1) {
    setStops((current) => {
      const index = current.findIndex((stop) => stop.id === id);
      const target = index + offset;
      if (index < 0 || target < 0 || target >= current.length) return current;
      const reordered = [...current];
      [reordered[index], reordered[target]] = [reordered[target], reordered[index]];
      return reordered;
    });
  }

  const message = [
    copy.enquiry,
    `${copy.date}: ${arrival}`,
    `${copy.guests}: ${guests}`,
    `${copy.totalNights}: ${totalNights}`,
    "",
    ...route.flatMap((stop, index) => [
      `${index + 1}. ${stop.name} · ${copy.nights}: ${stop.nights}`,
      ...stop.tours.map((tour) => `   - ${tour.title}`),
    ]),
  ].join("\n");
  const { whatsappHref, emailHref } = tripContactLinks(copy.enquiry, message);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 lg:pb-20">
      <nav aria-label={copy.progress} className="border-b border-sand">
        <ol className="grid grid-cols-2 lg:grid-cols-4">
          {copy.steps.map((label, index) => (
            <li key={label} className={`border-b-2 ${index === step ? "border-apricot" : "border-transparent"}`}>
              <button type="button" aria-current={index === step ? "step" : undefined} disabled={index > step} onClick={() => goTo(index)}
                className="flex min-h-14 w-full items-center gap-2 px-2 py-2 text-left text-sm font-bold text-navy enabled:cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 disabled:text-ink/60 sm:gap-3 sm:px-4 sm:text-base">
                <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center border border-sand text-sm">
                  {index < step ? <FiCheck /> : index + 1}
                </span>
                {label}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="grid gap-10 pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.43fr)] lg:items-start lg:gap-12 lg:pt-12">
        <section aria-labelledby="planner-step-title" className="min-w-0">
          <h2 id="planner-step-title" ref={heading} tabIndex={-1} className="scroll-mt-5 text-3xl font-bold tracking-tight text-navy sm:text-4xl">{copy.steps[step]}</h2>
          <p className="mb-6 mt-3 max-w-prose text-lg leading-relaxed text-ink">{copy.descriptions[step]}</p>

          {step === 0 && (
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
              {choices.map((choice) => {
                const selected = stops.some(({ id }) => id === choice.id);

                return (
                  <li key={choice.id} className="min-w-0">
                    <button type="button" aria-pressed={selected} onClick={() => toggleDestination(choice.id)}
                      className="group h-full w-full cursor-pointer border-2 border-sand text-left focus-visible:outline-2 focus-visible:outline-offset-2 aria-pressed:border-apricot motion-safe:transition-colors">
                      <span className="relative block aspect-[4/3] overflow-hidden bg-sand">
                        <Image src={choice.image} alt="" fill sizes="(min-width: 1280px) 280px, (min-width: 1024px) 32vw, 50vw"
                          className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                        {selected && <span aria-hidden="true" className="absolute right-2 top-2 grid size-8 place-items-center bg-apricot text-navy"><FiCheck /></span>}
                      </span>
                      <span className="flex min-h-12 items-center justify-between gap-2 px-3 py-2 text-lg font-bold text-navy">
                        {choice.name}
                        {selected && <span aria-hidden="true" className="hidden text-xs font-semibold sm:inline">{copy.selected}</span>}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {step === 1 && (
            <div className="space-y-5">
              {route.map((stop) => (
                <section key={stop.id} aria-labelledby={`stay-${stop.id}`} className="border border-sand p-4 sm:p-6">
                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-sand pb-4">
                    <h3 id={`stay-${stop.id}`} className="flex items-center gap-2 text-2xl font-bold text-navy"><FiMapPin aria-hidden="true" />{stop.name}</h3>
                    <label className="flex max-w-full items-center gap-3 text-sm font-semibold text-navy">
                      {copy.nightsLabel}
                      <select value={stop.nights} aria-label={`${stop.name} · ${copy.nightsLabel}`}
                        onChange={(event) => {
                          const nights = Number(event.currentTarget.value);
                          updateStop(stop.id, (item) => ({ ...item, nights }));
                        }}
                        className={`${fieldClass} w-20`}>
                        {nightOptions.map((number) => <option key={number} value={number}>{number}</option>)}
                      </select>
                    </label>
                  </div>
                  <fieldset className="mt-4">
                    <legend className="mb-3 font-bold text-navy">{copy.tours}</legend>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {choices.find(({ id }) => id === stop.id)?.tours.map((tour) => (
                        <label key={tour.id} className="flex cursor-pointer items-start gap-3 border border-sand p-3 text-navy has-checked:border-apricot">
                          <input type="checkbox" checked={stop.tourIds.includes(tour.id)}
                            onChange={(event) => {
                              const checked = event.currentTarget.checked;
                              updateStop(stop.id, (item) => ({
                                ...item,
                                tourIds: checked ? [...item.tourIds, tour.id] : item.tourIds.filter((id) => id !== tour.id),
                              }));
                            }}
                            className="mt-1 size-4 shrink-0 accent-navy" />
                          <span>
                            <span className="block text-xs font-semibold text-ink">{tour.kind}</span>
                            <span className="block font-bold">{tour.title}</span>
                            <span className="mt-1 block text-sm leading-relaxed text-ink">{tour.summary}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </section>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="grid max-w-xl gap-4 sm:grid-cols-2">
              <label className="grid gap-2 font-semibold text-navy">
                {copy.date}
                <input type="date" value={date} onInput={(event) => setDate(event.currentTarget.value)} className={`${fieldClass} w-full`} />
              </label>
              <label className="grid gap-2 font-semibold text-navy">
                {copy.guests}
                <select value={guests} onChange={(event) => setGuests(Number(event.currentTarget.value))} className={`${fieldClass} w-full`}>
                  {guestOptions.map((number) => <option key={number} value={number}>{number}</option>)}
                </select>
              </label>
            </div>
          )}

          {step === 3 && (
            <>
              <ol className="divide-y divide-sand border-y border-sand">
                {route.map((stop) => (
                  <li key={stop.id} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3 className="text-xl font-bold text-navy">{stop.name}</h3>
                      <p className="text-sm font-semibold text-navy">{copy.nights} · {stop.nights}</p>
                    </div>
                    {stop.tours.length > 0 ? (
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-ink">
                        {stop.tours.map((tour) => <li key={tour.id}>{tour.title}</li>)}
                      </ul>
                    ) : <p className="mt-2 text-sm text-ink">{copy.noTours}</p>}
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary gap-2"><FiMessageCircle aria-hidden="true" />{copy.whatsapp}</a>
                <a href={emailHref} className="btn btn-secondary gap-2"><FiMail aria-hidden="true" />{copy.email}</a>
              </div>
              <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink">{copy.shareNote}</p>
            </>
          )}

          <div className="sticky bottom-0 z-10 mt-6 flex flex-wrap items-center gap-3 border-t border-sand bg-white py-3 sm:static sm:mt-8 sm:pt-5">
            {step > 0 && (
              <button type="button" onClick={() => goTo(step - 1)} className="btn btn-secondary cursor-pointer gap-2"><FiArrowLeft aria-hidden="true" />{copy.previous}</button>
            )}
            {step < copy.steps.length - 1 && (
              <button type="button" disabled={stops.length === 0} onClick={() => goTo(step + 1)}
                className="btn btn-primary ml-auto gap-2 enabled:cursor-pointer disabled:opacity-45">{copy.next}<FiArrowRight aria-hidden="true" /></button>
            )}
          </div>
        </section>

        <aside aria-labelledby="planner-summary-title" className="border border-sand border-t-2 border-t-apricot bg-off-white p-5 sm:p-6 lg:sticky lg:top-5">
          <h2 id="planner-summary-title" className="text-2xl font-bold tracking-tight text-navy">{copy.summary}</h2>
          {route.length === 0 ? (
            <p className="mt-3 leading-relaxed text-ink">{copy.empty}</p>
          ) : (
            <>
              <ol className="mt-3 divide-y divide-sand">
                {route.map((stop, index) => (
                  <li key={stop.id} className="grid grid-cols-[1fr_auto] items-start gap-2 py-3">
                    <div>
                      <p className="font-bold text-navy">{index + 1}. {stop.name}</p>
                      <p className="text-sm text-ink">{copy.nights} · {stop.nights}</p>
                      {step < 3 && stop.tours.length > 0 && (
                        <ul className="mt-2 space-y-1 text-sm text-ink">
                          {stop.tours.map((tour) => <li key={tour.id}>{tour.title}</li>)}
                        </ul>
                      )}
                    </div>
                    <div className="flex gap-1">
                      <button type="button" className={orderButton} onClick={() => moveStop(stop.id, -1)}
                        disabled={index === 0} aria-label={`${stop.name} · ${copy.earlier}`}><FiArrowUp aria-hidden="true" /></button>
                      <button type="button" className={orderButton} onClick={() => moveStop(stop.id, 1)}
                        disabled={index === route.length - 1} aria-label={`${stop.name} · ${copy.later}`}><FiArrowDown aria-hidden="true" /></button>
                    </div>
                  </li>
                ))}
              </ol>
              <dl className="mt-2 space-y-2 border-t border-sand pt-4 text-sm text-ink">
                <div className="flex flex-wrap justify-between gap-x-3"><dt>{copy.totalNights}</dt><dd className="font-bold text-navy">{totalNights}</dd></div>
                <div className="flex flex-wrap justify-between gap-x-3"><dt>{copy.date}</dt><dd className="font-bold text-navy">{arrival}</dd></div>
                <div className="flex flex-wrap justify-between gap-x-3"><dt>{copy.guests}</dt><dd className="font-bold text-navy">{guests}</dd></div>
              </dl>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
