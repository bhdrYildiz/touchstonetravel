"use client";

import { useSyncExternalStore } from "react";

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getHash() {
  return window.location.hash;
}

function getServerHash() {
  return "";
}

export function SectionNav({ label, sections }: {
  label: string;
  sections: { id: string; label: string }[];
}) {
  const hash = useSyncExternalStore(subscribeToHash, getHash, getServerHash);

  return (
    <nav aria-label={label} className="border-b border-off-white/20 bg-navy px-4 sm:px-6">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 sm:flex sm:flex-wrap sm:gap-x-8">
        {sections.map(({ id, label: sectionLabel }, index) => {
          const active = hash ? hash === `#${id}` : index === 0;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active ? "location" : undefined}
                className="section-nav-link inline-flex min-h-13 items-center px-1 text-sm font-semibold text-off-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-off-white sm:min-h-16 sm:px-2 sm:text-base"
              >
                {sectionLabel}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
