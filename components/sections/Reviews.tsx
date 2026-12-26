"use client";

import Image from "next/image";
import { FiArrowLeft, FiArrowRight, FiUser, FiUsers } from "react-icons/fi";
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

export function Reviews({ copy, reviews }: ReturnType<typeof reviewsForLocale>) {
  const { trackRef, edges } = useCarouselEdges(reviews.length);

  function move(direction: number) {
    const track = trackRef.current;
    const second = track?.children[1] as HTMLElement | undefined;
    if (!track || !second) return;

    track.scrollBy({
      left: direction * second.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section aria-labelledby="guest-reviews" className="bg-off-white px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-sand pb-5 sm:pb-6">
          <h2 id="guest-reviews" className="scroll-mt-24 text-3xl leading-tight font-bold tracking-tight text-navy sm:text-5xl">
            {copy.title}
          </h2>
          <div className="ml-auto flex gap-2">
            <button type="button" aria-controls="review-track" aria-label={copy.previous} disabled={edges.start}
              onClick={() => move(-1)} className={arrow}>
              <FiArrowLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" aria-controls="review-track" aria-label={copy.next} disabled={edges.end}
              onClick={() => move(1)} className={arrow}>
              <FiArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>

        <ul className="mt-5 flex flex-wrap justify-center gap-2 sm:mt-7 sm:gap-3">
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
        </ul>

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

        <dl className="mt-7 grid grid-cols-2 divide-x divide-sand rounded-md border border-sand bg-white/65 text-center sm:mt-10">
          <div className="flex flex-col items-center gap-1.5 px-3 py-5 sm:py-6">
            <dt className="order-last text-sm font-semibold text-ink sm:text-base">{copy.experience}</dt>
            <dd className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">15</dd>
          </div>
          <div className="flex flex-col items-center gap-1.5 px-3 py-5 sm:py-6">
            <dt className="order-last text-sm font-semibold text-ink sm:text-base">{copy.team}</dt>
            <dd className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">7</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
