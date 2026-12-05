"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type TripShowcaseProps = {
  copy: {
    title: string;
    description: string;
    view: string;
    previous: string;
    next: string;
  };
  trips: {
    href: string;
    title: string;
    destination: string;
    image: string;
  }[];
};

const arrowButton =
  "inline-flex size-11 cursor-pointer items-center justify-center border border-off-white/45 text-xl text-off-white hover:bg-off-white hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-off-white disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-off-white";

export function TripShowcase({ copy, trips }: TripShowcaseProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function updateEdges() {
      if (!track) return;
      setEdges({
        start: track.scrollLeft <= 2,
        end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 2,
      });
    }

    const resize = new ResizeObserver(updateEdges);
    resize.observe(track);
    track.addEventListener("scroll", updateEdges, { passive: true });
    return () => {
      resize.disconnect();
      track.removeEventListener("scroll", updateEdges);
    };
  }, []);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.children) as HTMLElement[];
    const left = track.scrollLeft;
    const target = direction === 1
      ? cards.find((card) => card.offsetLeft > left + 2)
      : cards.findLast((card) => card.offsetLeft < left - 2);

    track.scrollTo({
      left: target?.offsetLeft ?? (direction === 1 ? track.scrollWidth : 0),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section aria-labelledby="trip-showcase-title" className="bg-navy py-14 text-off-white sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[100rem] gap-8 pl-4 sm:pl-6 lg:grid-cols-[minmax(14rem,1fr)_3fr] lg:items-center lg:gap-10 lg:pl-10 xl:pl-16">
        <div className="pr-4 sm:pr-6 lg:pr-0">
          <h2 id="trip-showcase-title" className="max-w-[12ch] text-4xl leading-[1.06] font-bold tracking-tight text-off-white sm:text-5xl lg:text-[clamp(2.5rem,4vw,4rem)]">
            {copy.title}
          </h2>
          <p className="mt-4 max-w-[31ch] text-base leading-relaxed text-sand sm:text-lg">{copy.description}</p>
          <div className="mt-6 flex gap-3 lg:mt-8">
            <button type="button" className={arrowButton} disabled={edges.start} onClick={() => move(-1)} aria-controls="trip-showcase-track" aria-label={copy.previous}>
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" className={arrowButton} disabled={edges.end} onClick={() => move(1)} aria-controls="trip-showcase-track" aria-label={copy.next}>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <ul
          ref={trackRef}
          id="trip-showcase-track"
          aria-labelledby="trip-showcase-title"
          className="relative flex min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pr-4 [scrollbar-width:none] sm:gap-5 sm:pr-6 lg:gap-6 lg:pr-10"
        >
          {trips.map((trip) => (
            <li key={trip.href} className="flex min-w-0 shrink-0 basis-[82%] snap-start sm:basis-[45%] lg:basis-[41%] xl:basis-[30%]">
              <Link href={trip.href} className="group flex w-full flex-col border border-off-white/25 bg-navy focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-off-white">
                <div className="relative aspect-[3/4] overflow-hidden bg-sand">
                  <Image
                    src={trip.image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 23vw, (min-width: 640px) 45vw, 82vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
                  />
                </div>
                <div className="flex flex-1 flex-col items-start px-4 py-5 sm:px-5">
                  <p className="text-xs font-semibold tracking-widest text-sand uppercase">{trip.destination}</p>
                  <h3 className="mt-2 mb-5 text-xl leading-snug font-semibold text-off-white sm:text-2xl">{trip.title}</h3>
                  <span className="mt-auto inline-flex min-h-11 items-center gap-3 border border-off-white/65 px-3 text-sm font-semibold group-hover:bg-off-white group-hover:text-navy">
                    {copy.view} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
