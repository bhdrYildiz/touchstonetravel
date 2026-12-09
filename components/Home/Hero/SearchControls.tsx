"use client";

import * as Popover from "@radix-ui/react-popover";
import * as Select from "@radix-ui/react-select";
import { useId, useState } from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import { de, enUS, es, fr, ru, tr } from "react-day-picker/locale";
import type { Locale } from "@/i18n/locales";

const control =
  "flex min-h-11 w-full min-w-0 cursor-pointer items-center justify-between gap-2 bg-transparent text-left text-base font-medium text-ink outline-offset-2 focus-visible:outline focus-visible:outline-neutral-700";
const panel =
  "z-40 border border-neutral-200 bg-white text-ink shadow-[0_12px_35px_rgb(0_0_0/0.12)]";
const labelStyle = "block text-xs font-bold tracking-[0.025em] text-ink";
const calendarButton =
  "grid cursor-pointer enabled:hover:bg-neutral-100 disabled:cursor-default size-[clamp(2rem,10vw,2.5rem)] place-items-center outline-offset-[-2px] focus-visible:outline focus-visible:outline-neutral-700";

const fieldIconPaths = {
  destination: "M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
  guests: "M15 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2 M21 20v-2a4 4 0 0 0-3-3.87 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M16 3.2a4 4 0 0 1 0 7.6",
  date: "M8 3v4m8-4v4M4 10h16M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
  chevron: "m6 9 6 6 6-6",
};

function FieldIcon({ name }: { name: keyof typeof fieldIconPaths }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4 shrink-0 text-neutral-600">
      <path d={fieldIconPaths[name]} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SearchSelect({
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
  const labelId = useId();
  const [value, setValue] = useState("none");

  return (
    <>
      <span id={labelId} className={labelStyle}>{label}</span>
      <input type="hidden" name={name} value={value === "none" ? "" : value} />
      <Select.Root value={value} onValueChange={setValue}>
        <Select.Trigger aria-labelledby={labelId} className={control}>
          <span className="flex min-w-0 items-center gap-2">
            <FieldIcon name={name} />
            <span className="truncate"><Select.Value /></span>
          </span>
          <Select.Icon asChild><FieldIcon name="chevron" /></Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content
            position="popper"
            sideOffset={6}
            collisionPadding={10}
            className={`${panel} max-h-[var(--radix-select-content-available-height)] min-w-[var(--radix-select-trigger-width)] overflow-hidden`}
          >
            <Select.Viewport className="p-1">
              {[{ value: "none", label: placeholder }, ...options].map((option) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  className="flex min-h-11 cursor-pointer items-center justify-between gap-6 px-3 text-sm outline-none hover:bg-neutral-100 data-highlighted:bg-neutral-100 data-highlighted:outline data-highlighted:outline-offset-[-2px] data-highlighted:outline-neutral-500 data-[state=checked]:font-semibold"
                >
                  <Select.ItemText>{option.label}</Select.ItemText>
                  <Select.ItemIndicator aria-hidden>✓</Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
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

export function SearchDates({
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
  const formatter = new Intl.DateTimeFormat(lang, { day: "numeric", month: "short" });

  return (
    <>
      <input type="hidden" name="start" value={dateValue(range?.from)} />
      <input type="hidden" name="end" value={dateValue(range?.to)} />
      <Popover.Root>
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
            className={`${panel} max-h-[var(--radix-popover-content-available-height)] max-w-[calc(100vw-1rem)] overflow-auto p-2.5 sm:p-3`}
          >
            <DayPicker
              mode="range"
              selected={range}
              onSelect={setRange}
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
                day_button: `${calendarButton} text-sm`,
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
