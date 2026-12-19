"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function CallToActionPhoto({ src, alt }: { src: string; alt: string }) {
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
