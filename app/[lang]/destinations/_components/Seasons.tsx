"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";

type Season = {
  label: string;
  title: string;
  description: string;
  image: string;
  href: string;
  destination: string;
};

export function Seasons({ title, seasons }: { title: string; seasons: Season[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [selected, setSelected] = useState(0);

  function goToSeason(index: number) {
    const list = track.current;
    if (list) list.scrollTo({ left: index * list.clientWidth });
  }

  return (
    <section aria-labelledby="seasons-title" className="border-t border-sand bg-white px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 id="seasons-title" className="text-3xl font-bold tracking-tight text-navy sm:text-5xl">{title}</h2>
        <div role="group" aria-labelledby="seasons-title" className="mt-6 grid grid-cols-2 gap-2 border-b border-sand pb-4 sm:flex sm:flex-wrap">
          {seasons.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              aria-controls="seasons-track"
              aria-pressed={selected === index}
              onClick={() => goToSeason(index)}
              className="min-h-11 cursor-pointer border border-sand px-4 py-2 font-semibold text-navy hover:bg-off-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-off-white"
            >
              {label}
            </button>
          ))}
        </div>

        <ul
          ref={track}
          id="seasons-track"
          tabIndex={0}
          aria-labelledby="seasons-title"
          onScroll={({ currentTarget }) => setSelected(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth))}
          className="mt-5 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border border-sand bg-off-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy motion-safe:scroll-smooth"
        >
          {seasons.map((season) => (
            <li key={season.label} className="w-full shrink-0 snap-start">
              <div className="relative aspect-[4/3] overflow-hidden bg-sand sm:aspect-[2.4/1]">
                <Image src={season.image} alt="" fill sizes="(min-width: 1200px) 1152px, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4 p-5 sm:px-8 sm:py-7">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">{season.title}</h3>
                  <p className="mt-2 max-w-prose leading-relaxed text-ink sm:text-lg">{season.description}</p>
                </div>
                <Link href={season.href} className="btn btn-secondary gap-2">
                  {season.destination}<FiArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
