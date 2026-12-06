"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function StorySections({ children }: { children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = list.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const threshold = 0.16;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio < threshold) continue;

        entry.target.removeAttribute("data-story-pending");
        observer.unobserve(entry.target);
      }
    }, { threshold });

    for (const chapter of root.children) {
      if (chapter.getBoundingClientRect().top < window.innerHeight * 0.84) continue;

      chapter.setAttribute("data-story-pending", "");
      observer.observe(chapter);
    }

    return () => {
      observer.disconnect();
      for (const chapter of root.children) chapter.removeAttribute("data-story-pending");
    };
  }, []);

  return <ol ref={list} className="grid list-none gap-12">{children}</ol>;
}
