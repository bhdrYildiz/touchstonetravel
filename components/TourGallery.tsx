"use client";

import Image from "next/image";
import { FiArrowLeft, FiArrowRight, FiCamera } from "react-icons/fi";
import { useCarouselEdges } from "./Home/useCarouselEdges";

type TourGalleryProps = {
  title: string;
  previous: string;
  next: string;
  photos: { src: string; alt: string }[];
};

const arrowClass = "inline-flex size-11 items-center justify-center border border-sand text-lg text-navy enabled:cursor-pointer enabled:hover:border-apricot focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-35 motion-safe:transition-colors";

export function TourGallery({ title, previous, next, photos }: TourGalleryProps) {
  const { trackRef, edges } = useCarouselEdges(photos.length);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    const images = Array.from(track.children) as HTMLElement[];
    const target = direction === 1
      ? images.find((image) => image.offsetLeft > track.scrollLeft + 2)
      : images.findLast((image) => image.offsetLeft < track.scrollLeft - 2);

    track.scrollTo({
      left: target?.offsetLeft ?? (direction === 1 ? track.scrollWidth : 0),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section aria-labelledby="tour-gallery-title" className="border-t border-sand bg-white px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 id="tour-gallery-title" className="flex items-center gap-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            <FiCamera aria-hidden="true" className="size-6 shrink-0 text-apricot" />{title}
          </h2>
          <div className="flex gap-2">
            <button type="button" className={arrowClass} aria-label={previous} aria-controls="tour-gallery-track" disabled={edges.start} onClick={() => move(-1)}>
              <FiArrowLeft aria-hidden="true" />
            </button>
            <button type="button" className={arrowClass} aria-label={next} aria-controls="tour-gallery-track" disabled={edges.end} onClick={() => move(1)}>
              <FiArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
        <ul ref={trackRef} id="tour-gallery-track" aria-labelledby="tour-gallery-title" tabIndex={0} className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-5 [&::-webkit-scrollbar]:hidden">
          {photos.map(({ src, alt }) => (
            <li key={src} className="relative aspect-[4/3] shrink-0 basis-[84%] snap-start overflow-hidden bg-sand sm:basis-[47%] lg:basis-[31.5%]">
              <Image src={src} alt={alt} fill sizes="(min-width: 1344px) 404px, (min-width: 1024px) 33vw, (min-width: 640px) 47vw, 84vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
