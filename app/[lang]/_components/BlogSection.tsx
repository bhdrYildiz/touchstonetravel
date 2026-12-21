"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";

type BlogProps = {
  posts: { href: string; title: string; image: string }[];
  copy: { title: string; description: string; read: string; previous: string; next: string; all: string };
  allHref: string;
};

const arrow =
  "absolute top-1/2 z-10 inline-grid size-11 -translate-y-1/2 cursor-pointer place-items-center border border-navy/25 bg-off-white text-navy shadow-md transition-colors hover:bg-navy hover:text-off-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-default disabled:opacity-45 disabled:hover:bg-off-white disabled:hover:text-navy sm:size-13";

function centreCard(list: HTMLUListElement, index: number, behavior: ScrollBehavior) {
  const card = list.children[index];
  if (!(card instanceof HTMLElement)) return;

  list.scrollTo({
    left: card.offsetLeft - (list.clientWidth - card.offsetWidth) / 2,
    behavior,
  });
}

export function BlogSection({ posts, copy, allHref }: BlogProps) {
  const track = useRef<HTMLUListElement>(null);
  const firstActive = Math.min(1, posts.length - 1);
  const [active, setActive] = useState(firstActive);

  useEffect(() => {
    const list = track.current;
    if (list) centreCard(list, firstActive, "instant");
  }, [firstActive]);

  function move(direction: -1 | 1) {
    const list = track.current;
    if (!list) return;

    centreCard(
      list,
      active + direction,
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    );
  }

  function updateActive(list: HTMLUListElement) {
    const center = list.scrollLeft + list.clientWidth / 2;
    const closest = Array.from(list.children).reduce(
      (best, item, index) => {
        if (!(item instanceof HTMLElement)) return best;
        const distance = Math.abs(center - item.offsetLeft - item.offsetWidth / 2);
        return distance < best.distance ? { index, distance } : best;
      },
      { index: 0, distance: Infinity },
    );
    setActive(closest.index);
  }

  return (
    <section aria-labelledby="blog" className="border-t border-sand bg-off-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 id="blog" className="blog-title-underline text-4xl leading-tight font-bold tracking-tight text-navy sm:text-5xl lg:text-6xl">
          {copy.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-ink sm:mt-7 sm:text-lg lg:text-xl">
          {copy.description}
        </p>
        <Link href={allHref} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline decoration-apricot underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">
          {copy.all} <FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>

      <div className="relative mx-auto mt-9 max-w-[112rem] sm:mt-12 lg:mt-16">
        <ul
          id="blog-track"
          ref={track}
          tabIndex={0}
          onScroll={({ currentTarget }) => updateActive(currentTarget)}
          aria-labelledby="blog"
          className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-[calc((100%-var(--card-width))/2)] pb-2 [--card-width:80vw] [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy sm:gap-5 sm:[--card-width:54vw] lg:gap-6 lg:[--card-width:28vw] 2xl:[--card-width:28rem]"
        >
          {posts.map((post, index) => (
            <li
              key={post.href}
              data-active={index === active}
              className="group/slide flex min-w-0 shrink-0 basis-(--card-width) snap-center pt-7 sm:pt-11 lg:pt-18"
            >
              <Link
                href={post.href}
                aria-label={`${copy.read}: ${post.title}`}
                className="group relative isolate flex aspect-[5/6] w-full self-start flex-col items-start justify-end overflow-hidden bg-navy p-4 text-off-white focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-off-white motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[active=true]/slide:-translate-y-7 sm:p-5 sm:group-data-[active=true]/slide:-translate-y-11 lg:p-6 lg:group-data-[active=true]/slide:-translate-y-18"
              >
                <Image
                  src={post.image}
                  alt=""
                  fill
                  sizes="(min-width: 1536px) 448px, (min-width: 1024px) 28vw, (min-width: 640px) 54vw, 80vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black opacity-0 group-hover:opacity-30 group-focus-visible:opacity-30 motion-safe:transition-opacity motion-safe:duration-300" />
                <h3 className="relative max-w-full bg-off-white px-3 py-2 text-base leading-snug font-semibold text-navy sm:text-lg lg:text-xl">
                  <span className="relative block after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-apricot group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100 motion-safe:after:transition-transform motion-safe:after:duration-300">
                    {post.title}
                  </span>
                </h3>
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-controls="blog-track"
          aria-label={copy.previous}
          disabled={active <= 0}
          onClick={() => move(-1)}
          className={`${arrow} left-2 sm:left-4`}
        >
          <FiChevronLeft aria-hidden="true" className="size-6" />
        </button>
        <button
          type="button"
          aria-controls="blog-track"
          aria-label={copy.next}
          disabled={active >= posts.length - 1}
          onClick={() => move(1)}
          className={`${arrow} right-2 sm:right-4`}
        >
          <FiChevronRight aria-hidden="true" className="size-6" />
        </button>
      </div>
    </section>
  );
}
