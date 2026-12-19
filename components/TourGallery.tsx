"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiCamera, FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { useCarouselEdges } from "@/hooks/useCarouselEdges";

type TourGalleryProps = {
  title: string;
  previous: string;
  next: string;
  photos: { src: string; alt: string }[];
  embedded?: boolean;
  preview?: { open: string; close: string };
};

const arrowClass = "inline-flex size-11 items-center justify-center border border-sand text-lg text-navy enabled:cursor-pointer enabled:hover:border-apricot focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-35 motion-safe:transition-colors";
const previewControl = "absolute z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-off-white/20 bg-black/60 text-off-white hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-off-white motion-safe:transition-colors sm:size-14";

export function TourGallery({ title, previous, next, photos, embedded = false, preview }: TourGalleryProps) {
  const { trackRef, edges } = useCarouselEdges(photos.length);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [closing, setClosing] = useState(false);
  const selected = selectedIndex === null ? undefined : photos[selectedIndex];

  function movePreview(direction: -1 | 1) {
    if (closing || photos.length < 2) return;
    setSelectedIndex((index) => index === null ? index : (index + direction + photos.length) % photos.length);
  }

  function closePreview() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.current?.close();
    } else {
      setClosing(true);
    }
  }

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
    <section aria-labelledby="tour-gallery-title" className={embedded ? "border-t border-sand pt-8" : "border-t border-sand bg-white px-5 py-12 sm:px-8 lg:py-16"}>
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
          {photos.map((photo, index) => (
            <li key={photo.src} className="relative aspect-[4/3] shrink-0 basis-[84%] snap-start overflow-hidden bg-sand sm:basis-[47%] lg:basis-[31.5%]">
              <Image src={photo.src} alt={photo.alt} fill sizes={embedded ? "(min-width: 1344px) 270px, (min-width: 1024px) 22vw, (min-width: 640px) 47vw, 84vw" : "(min-width: 1344px) 404px, (min-width: 1024px) 33vw, (min-width: 640px) 47vw, 84vw"} className="object-cover" />
              {preview && (
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`${preview.open} ${index + 1} / ${photos.length}`}
                  onClick={() => {
                    setSelectedIndex(index);
                    dialog.current?.showModal();
                  }}
                  className="absolute inset-0 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-off-white"
                />
              )}
            </li>
          ))}
        </ul>
        {preview && (
          <dialog
            ref={dialog}
            aria-label={title}
            data-closing={closing}
            onCancel={(event) => {
              event.preventDefault();
              closePreview();
            }}
            onKeyDown={(event) => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
              event.preventDefault();
              movePreview(event.key === "ArrowLeft" ? -1 : 1);
            }}
            onAnimationEnd={(event) => {
              if (closing && event.target === event.currentTarget) event.currentTarget.close();
            }}
            onClose={() => {
              setSelectedIndex(null);
              setClosing(false);
            }}
            className="gallery-preview fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-black/65 p-0 backdrop:bg-transparent"
          >
            <button
              type="button"
              aria-label={preview.close}
              onClick={closePreview}
              className={`${previewControl} top-4 right-4 sm:top-8 sm:right-8`}
            >
              <FiX aria-hidden="true" className="size-5" />
            </button>
            {selectedIndex !== null && (
              <p aria-live="polite" aria-atomic="true" className="absolute top-4 left-4 z-10 flex min-h-11 items-center rounded-full border border-off-white/20 bg-black/60 px-4 text-sm font-semibold tabular-nums text-off-white sm:top-8 sm:left-8">
                {selectedIndex + 1} / {photos.length}
              </p>
            )}
            {photos.length > 1 && (
              <>
                <button type="button" aria-label={previous} onClick={() => movePreview(-1)} className={`${previewControl} top-1/2 left-3 -translate-y-1/2 sm:left-8`}>
                  <FiChevronLeft aria-hidden="true" className="size-6" />
                </button>
                <button type="button" aria-label={next} onClick={() => movePreview(1)} className={`${previewControl} top-1/2 right-3 -translate-y-1/2 sm:right-8`}>
                  <FiChevronRight aria-hidden="true" className="size-6" />
                </button>
              </>
            )}
            <div className="grid h-full place-items-center">
              <div className="gallery-preview-photo relative size-[min(86vw,76dvh,46rem)] overflow-hidden">
                {selected && <Image src={selected.src} alt={selected.alt} fill sizes="(min-width: 860px) 736px, 86vw" loading="eager" className="object-cover" />}
              </div>
            </div>
          </dialog>
        )}
      </div>
    </section>
  );
}
