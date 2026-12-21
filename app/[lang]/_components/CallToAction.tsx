"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";

export function CallToAction({ title, description, action, image }: {
  title: string;
  description: string;
  action: { href: string; label: string };
  image: { src: string; alt: string };
}) {

  return (
    <section aria-labelledby="plan-trip" className="border-t border-sand bg-white px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl bg-navy text-off-white md:grid-cols-[1fr_1.05fr]">
        <div className="flex flex-col items-start justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
          <span aria-hidden="true" className="mb-6 h-0.5 w-10 bg-apricot sm:mb-7" />
          <h2 id="plan-trip" className="max-w-[13ch] text-4xl leading-[1.05] font-bold tracking-tight text-off-white sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-sand sm:mt-5 sm:text-lg">
            {description}
          </p>
          <Link
            href={action.href}
            className="btn btn-primary mt-7 gap-3 hover:border-off-white hover:bg-off-white hover:text-navy focus-visible:outline-off-white sm:mt-8"
          >
            {action.label}
            <FiArrowUpRight aria-hidden="true" className="size-5" />
          </Link>
        </div>
        <CallToActionPhoto {...image} />
      </div>
    </section>
  );
}

function CallToActionPhoto({ src, alt }: { src: string; alt: string }) {
  const photo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = photo.current;
    if (!frame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animationFrame = 0;

    const update = () => {
      animationFrame = 0;
      const { top, height } = frame.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (viewport - top) / (viewport + height)));
      frame.style.setProperty("--cta-photo-offset", `${progress * 18 - 9}%`);
    };

    function scheduleUpdate() {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(update);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <div ref={photo} className="relative aspect-[4/3] overflow-hidden bg-navy sm:aspect-[16/9] md:aspect-auto md:min-h-96">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1200px) 590px, (min-width: 768px) 52vw, 100vw"
        className="object-cover motion-safe:translate-y-[var(--cta-photo-offset,0%)] motion-safe:scale-120"
      />
    </div>
  );
}
