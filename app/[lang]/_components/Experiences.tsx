"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import type { Tour } from "@/data/tours/catalog";

type Experience = {
  id: string;
  kind: Tour["kind"];
  title: string;
  summary: string;
  destination: string;
  image: string;
  href: string;
};

type CatalogProps = {
  experiences: Experience[];
  allHref: string;
  copy: {
    title: string;
    description: string;
    all: string;
    tours: string;
    activities: string;
    tour: string;
    activity: string;
    view: string;
    viewAll: string;
  };
};

const sectionButton =
  "btn border-off-white/50 text-off-white hover:bg-off-white/10 focus-visible:outline-off-white";

export function Experiences({ experiences, allHref, copy }: CatalogProps) {
  const [filter, setFilter] = useState<"all" | Tour["kind"]>("all");
  const filters = [
    { value: "all", label: copy.all },
    { value: "tour", label: copy.tours },
    { value: "activity", label: copy.activities },
  ] as const;
  const visible = experiences.filter(({ kind }) => filter === "all" || kind === filter);

  return (
    <section aria-labelledby="experience-catalog" className="bg-navy px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 id="experience-catalog" className="text-3xl leading-tight font-bold tracking-tight text-off-white sm:text-5xl">
              {copy.title}
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-sand sm:text-lg">{copy.description}</p>
          </div>
          <Link href={allHref} className={`${sectionButton} gap-2`}>
            {copy.viewAll}<FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 flex flex-wrap gap-2 border-b border-off-white/25 pb-4 sm:mt-9" role="group" aria-labelledby="experience-catalog">
          {filters.map(({ value, label }) => (
            <button key={value} type="button" aria-pressed={filter === value} aria-controls="experience-results"
              onClick={() => setFilter(value)}
              className={`${sectionButton} cursor-pointer aria-pressed:border-apricot aria-pressed:bg-apricot aria-pressed:text-navy aria-pressed:hover:bg-apricot`}>
              {label}
            </button>
          ))}
        </div>

        <ul
          key={filter}
          id="experience-results"
          className="mt-6 grid gap-5 [--reveal-offset:0.5rem] motion-safe:animate-[scroll-reveal-rise_350ms_ease-out_both] sm:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((experience) => (
            <li key={experience.id} className="min-w-0">
              <article className="group flex h-full flex-col border border-sand bg-white">
                <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                  <Image src={experience.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" />
                  <span className="absolute top-3 left-3 bg-off-white px-3 py-1 text-xs font-semibold text-navy">
                    {experience.kind === "activity" ? copy.activity : copy.tour}
                  </span>
                </div>
                <div className="flex flex-1 flex-col items-start p-5 sm:p-6">
                  <p className="flex items-center gap-2 text-sm font-medium text-navy">
                    <FiMapPin aria-hidden="true" />{experience.destination}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-navy sm:text-2xl">{experience.title}</h3>
                  <p className="mt-2 mb-5 leading-relaxed text-ink">{experience.summary}</p>
                  <Link href={experience.href} className="btn btn-primary mt-auto gap-2" aria-label={`${copy.view}: ${experience.title}`}>
                    {copy.view}<FiArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
