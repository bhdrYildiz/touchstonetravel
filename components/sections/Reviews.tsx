"use client";

import Image from "next/image";
import { FiArrowLeft, FiArrowRight, FiAward, FiHeadphones, FiUser, FiUsers } from "react-icons/fi";
import { RiDoubleQuotesR } from "react-icons/ri";

import { tripadvisorProfileUrl } from "@/data/brand";
import type { reviewsForLocale } from "@/data/reviews";
import { useCarouselEdges } from "@/hooks/useCarouselEdges";

const arrow =
  "inline-grid size-11 cursor-pointer place-items-center border border-navy text-navy transition-colors hover:bg-navy hover:text-off-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-navy";

const platforms = [
  { name: "GetYourGuide", asset: "getyourguide.svg", width: 46, height: 36 },
  { name: "Klook", asset: "klook.svg", width: 96, height: 27 },
  { name: "Google", asset: "google.svg", width: 34, height: 34 },
  { name: "Tripadvisor", asset: "tripadvisor.svg", width: 116, height: 18, href: tripadvisorProfileUrl },
  { name: "Viator", asset: "viator.svg", width: 85, height: 24 },
];

const logoTile = "flex h-full items-center justify-center rounded-md border border-sand bg-white px-2.5 sm:px-3";

export function Reviews({ copy, reviews, guestCount, tour = false }: ReturnType<typeof reviewsForLocale> & { tour?: boolean }) {
  const { trackRef, edges } = useCarouselEdges(reviews.length);
  const stats = [
    { value: "10+", label: copy.experience, icon: FiAward },
    { value: guestCount, label: copy.guests, icon: FiUsers },
    { value: copy.supportHours, label: copy.support, icon: FiHeadphones },
  ];

  function move(direction: number) {
    const track = trackRef.current;
    const second = track?.children[1] as HTMLElement | undefined;
    if (!track || !second) return;

    track.scrollBy({
      left: direction * second.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  if (tour && reviews.length === 0) {
    return (
      <section aria-labelledby="guest-reviews" className="border-y border-sand bg-white px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <h2 id="guest-reviews" className="scroll-mt-6 text-3xl font-bold tracking-tight text-navy sm:text-4xl">{copy.tourTitle}</h2>
          <p className="mt-4 flex items-start gap-3 rounded-md border border-sand px-4 py-4 leading-relaxed text-ink sm:px-6">
            <RiDoubleQuotesR aria-hidden="true" className="size-6 shrink-0 text-navy/70" />{copy.tourEmpty}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="guest-reviews" className={tour ? "border-y border-sand bg-white px-4 py-10 sm:px-6 sm:py-14" : "bg-off-white px-4 py-14 sm:px-6 sm:py-20 lg:py-24"}>
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-sand pb-5 sm:pb-6">
          <h2 id="guest-reviews" className={`text-3xl leading-tight font-bold tracking-tight text-navy ${tour ? "scroll-mt-6 sm:text-4xl" : "scroll-mt-24 sm:text-5xl"}`}>
            {tour ? copy.tourTitle : copy.title}
          </h2>
          {(!tour || reviews.length > 1) && <div className="ml-auto flex gap-2">
            <button type="button" aria-controls="review-track" aria-label={copy.previous} disabled={edges.start}
              onClick={() => move(-1)} className={arrow}>
              <FiArrowLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" aria-controls="review-track" aria-label={copy.next} disabled={edges.end}
              onClick={() => move(1)} className={arrow}>
              <FiArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>}
        </div>

        {!tour && <ul className="mt-5 flex flex-wrap justify-center gap-2 sm:mt-7 sm:gap-3">
          {platforms.map(({ name, asset, width, height, href }) => {
            const logo = (
              <Image
                src={`/images/review-platforms/${asset}`}
                alt={href ? "" : name}
                width={width}
                height={height}
                className="h-auto max-w-full"
              />
            );

            return (
              <li key={name} className="h-14 min-w-0 basis-[calc((100%-1rem)/3)] sm:h-16 sm:basis-28 md:basis-32">
                {href ? (
                  <a href={href} aria-label={copy.tripadvisor}
                    className={`${logoTile} transition-colors hover:border-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy`}>
                    {logo}
                  </a>
                ) : <span className={logoTile}>{logo}</span>}
              </li>
            );
          })}
        </ul>}

        <ul
          id="review-track"
          ref={trackRef}
          aria-labelledby="guest-reviews"
          tabIndex={0}
          className="relative mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy sm:mt-7 lg:gap-6"
        >
          {reviews.map((review) => (
            <li key={review.id} className="flex min-w-0 shrink-0 basis-[88%] snap-start sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-3rem)/3)]">
              <figure className="relative w-full rounded-md border border-sand bg-white p-5 sm:p-6">
                <RiDoubleQuotesR aria-hidden="true" className="absolute top-4 right-4 size-10 text-apricot/35 sm:top-5 sm:right-5" />
                <figcaption className="flex items-center gap-3 border-b border-sand pb-4 pr-9">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-off-white text-navy ring-1 ring-sand">
                    {review.group ? <FiUsers aria-hidden="true" className="size-5" /> : <FiUser aria-hidden="true" className="size-5" />}
                  </span>
                  <div className="min-w-0">
                    <div className="font-bold leading-snug text-navy">{review.group ?? copy.guest}</div>
                    <time className="mt-0.5 block text-sm text-ink/80" dateTime={review.date}>{review.dateLabel}</time>
                  </div>
                </figcaption>
                <blockquote className="mt-4 text-base leading-relaxed text-navy sm:text-lg">
                  <p>{review.quote}</p>
                </blockquote>
              </figure>
            </li>
          ))}
        </ul>

        {!tour && <dl className="mt-7 grid gap-px overflow-hidden rounded-xl border border-sand bg-sand shadow-xs sm:mt-10 sm:grid-cols-3">
          {stats.map(({ value, label, icon: Icon }) => (
            <div key={label} className="relative flex min-w-0 flex-col justify-center gap-1.5 bg-white py-4 pr-4 pl-18 sm:py-6 lg:pr-6 lg:pl-23">
              <dt className="order-last text-sm leading-snug font-semibold text-ink/80 lg:text-base">{label}</dt>
              <dd className="text-3xl leading-none font-bold tracking-tight whitespace-nowrap text-navy tabular-nums sm:text-2xl lg:text-4xl">
                <span aria-hidden="true" className="absolute top-1/2 left-4 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-apricot/15 text-navy ring-1 ring-apricot/25 lg:left-6 lg:size-13">
                  <Icon className="size-5 lg:size-6" />
                </span>
                {value}
              </dd>
            </div>
          ))}
        </dl>}
      </div>
    </section>
  );
}
