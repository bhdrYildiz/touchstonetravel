"use client";

import * as Popover from "@radix-ui/react-popover";
import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import { de, enUS, es, fr, ru, tr } from "react-day-picker/locale";
import { SiteSelect } from "@/components/site/SiteSelect";
import { todayForTravelSearch } from "@/data/tours/dates";
import type { Locale, messages } from "@/i18n/locales";
import { sitePath } from "@/i18n/routes";

export function Hero({ lang, poster, copy, destinationOptions }: {
  lang: Locale;
  poster: string;
  copy: Pick<(typeof messages)[Locale], "title" | "description" | "playVideo" | "pauseVideo" | "search">;
  destinationOptions: { value: string; label: string }[];
}) {
  return (
    <section
      className="relative isolate grid min-h-svh items-center overflow-hidden bg-navy"
    >
      <Image data-page-cover="" src={poster} alt="" fill preload unoptimized className="pointer-events-none object-cover object-center" />
      <HeroVideo poster={poster} playLabel={copy.playVideo} pauseLabel={copy.pauseVideo} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gray-800 opacity-70" />
      <div className="relative mx-auto w-full max-w-6xl px-4 pt-28 pb-20 text-center sm:px-6 md:pt-32 md:pb-24">
        <h1 className="mx-auto max-w-4xl text-4xl leading-[1.05] font-bold tracking-tight text-off-white sm:text-5xl lg:text-7xl">
          {copy.title}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-off-white sm:text-lg">
          {copy.description}
        </p>
        <TourSearch lang={lang} copy={copy.search} destinationOptions={destinationOptions} />
      </div>
    </section>
  );
}

const playbackQuery = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

function subscribe(listener: () => void) {
  const media = window.matchMedia(playbackQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function canPlayBackground() {
  return window.matchMedia(playbackQuery).matches;
}

type HeroVideoProps = { poster: string; playLabel: string; pauseLabel: string };

function HeroVideo(props: HeroVideoProps) {
  const enabled = useSyncExternalStore(subscribe, canPlayBackground, () => false);

  return enabled ? <VideoPlayer {...props} /> : null;
}

function VideoPlayer({ poster, playLabel, pauseLabel }: HeroVideoProps) {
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
        poster={poster}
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

const field =
  "min-w-0 border border-neutral-200 bg-white/55 px-3 pt-2.5 lg:border-0 lg:border-l lg:bg-transparent";

function TourSearch({ lang, copy, destinationOptions }: {
  lang: Locale;
  copy: (typeof messages)[Locale]["search"];
  destinationOptions: { value: string; label: string }[];
}) {
  return (
    <form
      id="tour-search"
      action={sitePath(lang, "tours")}
      aria-label={copy.submit}
      className="mx-auto mt-8 grid max-w-5xl gap-2.5 border border-neutral-200 bg-off-white p-3 text-left text-ink shadow-xl sm:mt-10 sm:grid-cols-2 sm:gap-3 sm:p-4 lg:grid-cols-[1.15fr_2fr_1.15fr_auto] lg:items-stretch lg:gap-0"
    >
      <div className={`${field} lg:border-l-0`}>
        <SearchSelect
          label={copy.destination}
          name="destination"
          placeholder={copy.allDestinations}
          options={destinationOptions}
        />
      </div>

      <div className={`${field} flex flex-col justify-center py-2.5 sm:col-span-2 sm:row-start-2 lg:col-span-1 lg:row-start-auto`}>
        <SearchDates lang={lang} start={copy.start} end={copy.end} choose={copy.chooseDate}
          clear={copy.clearDates} done={copy.doneDates} />
      </div>

      <div className={field}>
        <SearchSelect
          label={copy.guests}
          name="guests"
          placeholder={copy.selectGuests}
          options={Array.from({ length: 12 }, (_, index) => ({
            value: String(index + 1),
            label: String(index + 1),
          }))}
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary min-h-13 cursor-pointer gap-3 px-5 whitespace-nowrap sm:col-span-2 lg:col-span-1 lg:ml-2 lg:self-center"
      >
        {copy.submit}
        <span aria-hidden="true" className="text-lg leading-none">→</span>
      </button>
    </form>
  );
}

const control =
  "flex min-h-11 w-full min-w-0 cursor-pointer items-center justify-between gap-2 bg-transparent text-left text-base font-medium text-ink outline-offset-2 focus-visible:outline focus-visible:outline-neutral-700";
const labelStyle = "block text-xs font-bold tracking-[0.025em] text-ink";
const calendarButton =
  "grid cursor-pointer enabled:hover:bg-neutral-100 disabled:cursor-default size-[clamp(2rem,10vw,2.5rem)] place-items-center outline-offset-[-2px] focus-visible:outline focus-visible:outline-neutral-700";

const fieldIconPaths = {
  destination: "M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
  guests: "M15 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2 M21 20v-2a4 4 0 0 0-3-3.87 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M16 3.2a4 4 0 0 1 0 7.6",
  date: "M8 3v4m8-4v4M4 10h16M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
};

function FieldIcon({ name }: { name: keyof typeof fieldIconPaths }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4 shrink-0 text-neutral-600">
      <path d={fieldIconPaths[name]} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SearchSelect({
  label,
  name,
  placeholder,
  options,
}: {
  label: string;
  name: "destination" | "guests";
  placeholder: string;
  options: { value: string; label: string }[];
}) {
  return (
    <>
      <span className={labelStyle}>{label}</span>
      <SiteSelect label={label} name={name} variant="inline" icon={<FieldIcon name={name} />}
        options={[{ value: "", label: placeholder }, ...options]} />
    </>
  );
}

function dateValue(date: Date | undefined) {
  if (!date) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function SearchDates({
  lang,
  start,
  end,
  choose,
  clear,
  done,
}: {
  lang: Locale;
  start: string;
  end: string;
  choose: string;
  clear: string;
  done: string;
}) {
  const [range, setRange] = useState<DateRange>();
  const [today, setToday] = useState<Date>();
  const formatter = new Intl.DateTimeFormat(lang, { day: "numeric", month: "short" });
  const earliestSelectable = range?.from && !range.to ? range.from : today;

  function refreshToday(open: boolean) {
    if (!open) return;

    const currentDay = new Date(`${todayForTravelSearch()}T00:00:00`);
    setToday(currentDay);
    setRange((selected) => selected?.from && selected.from < currentDay ? undefined : selected);
  }

  return (
    <>
      <input type="hidden" name="start" value={dateValue(range?.from)} />
      <input type="hidden" name="end" value={dateValue(range?.to)} />
      <Popover.Root onOpenChange={refreshToday}>
        <Popover.Trigger asChild>
          <button type="button" className={`${control} grid grid-cols-2 gap-4 py-1 text-left`}>
            <span className="min-w-0">
              <span className={labelStyle}>{start}</span>
              <span className="mt-1.5 flex min-w-0 items-center gap-2"><FieldIcon name="date" /><span className="truncate">{range?.from ? formatter.format(range.from) : choose}</span></span>
            </span>
            <span className="min-w-0 border-l border-neutral-200 pl-4">
              <span className={labelStyle}>{end}</span>
              <span className="mt-1.5 flex min-w-0 items-center gap-2"><FieldIcon name="date" /><span className="truncate">{range?.to ? formatter.format(range.to) : choose}</span></span>
            </span>
          </button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            aria-label={`${start} – ${end}`}
            align="start"
            sideOffset={10}
            collisionPadding={8}
            className="site-dropdown-panel z-40 max-h-[var(--radix-popover-content-available-height)] max-w-[calc(100vw-1rem)] overflow-auto p-2.5 sm:p-3"
          >
            <DayPicker
              mode="range"
              selected={range}
              onSelect={setRange}
              today={today}
              startMonth={today}
              defaultMonth={range?.from ?? today}
              disabled={earliestSelectable ? { before: earliestSelectable } : undefined}
              resetOnSelect
              locale={{ en: enUS, tr, es, fr, ru, de }[lang]}
              navLayout="around"
              classNames={{
                month: "relative",
                month_caption: "flex h-10 items-center justify-center",
                caption_label: "px-10 text-sm font-semibold",
                month_grid: "w-full border-collapse",
                weekday: "h-8 text-center text-xs font-medium text-neutral-600",
                button_previous: `${calendarButton} absolute inset-s-0 top-0`,
                button_next: `${calendarButton} absolute inset-e-0 top-0`,
                chevron: "size-4 fill-current",
                day: "p-0 text-center",
                day_button: `${calendarButton} text-sm disabled:text-neutral-400`,
                selected: "font-semibold underline underline-offset-4",
                range_middle: "decoration-neutral-400",
                range_start: "[&>button]:outline [&>button]:outline-offset-[-3px] [&>button]:outline-neutral-600",
                range_end: "[&>button]:outline [&>button]:outline-offset-[-3px] [&>button]:outline-neutral-600",
              }}
            />
            <div className="mt-2 flex justify-between border-t border-neutral-200 pt-2">
              <button type="button" onClick={() => setRange(undefined)} className="min-h-11 cursor-pointer px-2 text-sm hover:bg-neutral-100 underline underline-offset-4 focus-visible:outline">
                {clear}
              </button>
              <Popover.Close className="min-h-11 cursor-pointer px-2 text-sm hover:bg-neutral-100 font-bold focus-visible:outline">{done}</Popover.Close>
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </>
  );
}
