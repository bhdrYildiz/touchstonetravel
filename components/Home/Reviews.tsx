"use client";

import { useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { RiDoubleQuotesL } from "react-icons/ri";
import { reviews } from "@/data/reviews";
import { messages, type Locale } from "@/i18n/locales";

const arrow =
  "inline-grid size-11 cursor-pointer place-items-center border border-navy text-navy transition-colors hover:bg-navy hover:text-off-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-navy";

export function Reviews({ lang }: { lang: Locale }) {
  const copy = messages[lang].reviews;
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const formatDate = new Intl.DateTimeFormat(lang, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      setEdges({
        start: track.scrollLeft <= 2,
        end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 2,
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, []);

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
    <section aria-labelledby="guest-reviews" className="border-t border-sand bg-sand px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-navy/20 pb-5 sm:pb-6">
          <h2 id="guest-reviews" className="text-3xl leading-tight font-bold tracking-tight text-navy sm:text-5xl">
            {copy.title}
          </h2>
          <div className="flex gap-2">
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

        <ul
          id="review-track"
          ref={trackRef}
          aria-labelledby="guest-reviews"
          tabIndex={0}
          className="relative mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy sm:mt-8 lg:gap-6"
        >
          {reviews.map((review) => (
            <li key={review.id} className="flex min-w-0 shrink-0 basis-[88%] snap-start sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-3rem)/3)]">
              <figure className="flex w-full flex-col border-t-2 border-apricot bg-off-white p-6 sm:p-7">
                <RiDoubleQuotesL aria-hidden="true" className="mb-5 size-10 text-navy" />
                <blockquote className="mb-7 flex-1 text-lg leading-relaxed text-navy">
                  <p>{review.quote[lang]}</p>
                </blockquote>
                <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-sand pt-4 text-sm font-semibold text-ink">
                  <time dateTime={review.date}>{formatDate.format(new Date(`${review.date}-01T00:00:00Z`))}</time>
                  {review.group && (
                    <>
                      <span aria-hidden="true" className="size-1.5 bg-apricot" />
                      <span>{copy[review.group]}</span>
                    </>
                  )}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
