"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function PageMotion({ children }: { children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const main = content.current?.querySelector(":scope > main");
    if (!main || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const revealTop = window.innerHeight * 0.9;
    const sections = main.querySelectorAll(":scope > :is(section, article, div, ul)");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        entry.target.setAttribute("data-page-reveal", "visible");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: `0px 0px -${window.innerHeight - revealTop}px 0px` });

    for (const section of sections) {
      if (section.getBoundingClientRect().top < revealTop) continue;

      section.setAttribute("data-page-reveal", "pending");
      observer.observe(section);
    }

    return () => {
      observer.disconnect();
      for (const section of sections) section.removeAttribute("data-page-reveal");
    };
  }, [children]);

  return <div ref={content} className="page-motion contents">{children}</div>;
}
