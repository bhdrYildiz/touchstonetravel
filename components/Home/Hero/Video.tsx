"use client";

import { useRef, useState, useSyncExternalStore } from "react";

const playbackQuery = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

function subscribe(listener: () => void) {
  const media = window.matchMedia(playbackQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function canPlayBackground() {
  return window.matchMedia(playbackQuery).matches;
}

export function HeroVideo({ playLabel, pauseLabel }: { playLabel: string; pauseLabel: string }) {
  const enabled = useSyncExternalStore(subscribe, canPlayBackground, () => false);

  return enabled ? <VideoPlayer playLabel={playLabel} pauseLabel={pauseLabel} /> : null;
}

function VideoPlayer({ playLabel, pauseLabel }: { playLabel: string; pauseLabel: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  }

  if (failed) return null;

  return (
    <>
      <video
        ref={videoRef}
        src="/images/video.mp4"
        poster="/images/videoPoster.jpg"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
        autoPlay
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button
        type="button"
        onClick={togglePlayback}
        className="absolute right-6 bottom-6 z-10 min-h-11 border border-off-white px-4 text-sm font-semibold text-off-white bg-navy hover:bg-off-white hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-off-white"
      >
        {playing ? pauseLabel : playLabel}
      </button>
    </>
  );
}
