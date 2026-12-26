"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

const defaultPhoto = "/images/yarimada.jpg";

function scrollToTopic(event: MouseEvent<HTMLDivElement>) {
  const container = event.currentTarget;
  const topic = event.target instanceof Element ? event.target.closest("summary")?.parentElement : null;
  if (!(topic instanceof HTMLDetailsElement) || topic.open) return;

  requestAnimationFrame(async () => {
    // The previous panel may be collapsing above the selected heading.
    const transitions = container.getAnimations({ subtree: true });
    await Promise.allSettled(transitions.map(animation => animation.finished));
    if (topic.isConnected && topic.open) topic.scrollIntoView({ block: "start" });
  });
}

export function TopicGallery({ children, initialPhoto }: { children: ReactNode; initialPhoto: string }) {
  const [photo, setPhoto] = useState(initialPhoto);
  const topics = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = topics.current;
    if (!container) return;

    function syncPhoto() {
      const active = container?.querySelector<HTMLDetailsElement>("details[open]");
      setPhoto(active?.dataset.photo ?? defaultPhoto);
    }

    syncPhoto();
    // Native toggle events do not bubble, so listen during capture.
    container.addEventListener("toggle", syncPhoto, true);
    return () => container.removeEventListener("toggle", syncPhoto, true);
  }, []);

  return (
    <div className="mx-auto grid max-w-7xl items-start lg:grid-cols-[2fr_3fr] lg:gap-16">
      <div className="sticky top-[calc(var(--site-navbar-offset)+2.5rem)] hidden lg:block">
        <div className="relative aspect-[4/5] overflow-hidden bg-sand">
          <Image key={photo} src={photo} alt="" fill sizes="(min-width: 1280px) 486px, 40vw" className="photo-fade-in object-cover" />
        </div>
      </div>
      <div ref={topics} onClick={scrollToTopic} className="divide-y divide-sand border-y border-sand bg-white [&>details]:scroll-mt-10">
        {children}
      </div>
    </div>
  );
}
