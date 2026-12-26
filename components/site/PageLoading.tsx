"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FiFileText, FiHelpCircle, FiMap, FiRotateCcw, FiShield } from "react-icons/fi";
import { brandName } from "@/data/brand";
import type { Locale } from "@/i18n/locales";

const loadingStatus = {
  en: "Preparing the page",
  tr: "Sayfa hazırlanıyor",
  de: "Die Seite wird geladen",
  es: "Preparando la página",
  fr: "Préparation de la page",
  ru: "Страница загружается",
} satisfies Record<Locale, string>;

const openPage = {
  en: "Open page",
  tr: "Sayfayı aç",
  de: "Seite öffnen",
  es: "Abrir página",
  fr: "Ouvrir la page",
  ru: "Открыть страницу",
} satisfies Record<Locale, string>;

const illustrations = {
  faq: FiHelpCircle,
  planner: FiMap,
  "privacy-policy": FiShield,
  "cancellations-and-refunds": FiRotateCcw,
  "terms-of-use": FiFileText,
};

const sessionKey = "touchstone-detail-loader-seen";

function getFirstVisitStorage() {
  try {
    const storage = window.sessionStorage;
    return storage.getItem(sessionKey) === null ? storage : null;
  } catch {
    return null;
  }
}

export type LoadingContent = {
  title: string;
  description: string;
  previewAction?: string;
} & ({ photo: string; icon?: never } | { photo?: never; icon: keyof typeof illustrations });

type PageLoadingProps = LoadingContent & {
  lang: Locale;
  children: ReactNode;
};

export function PageLoading({ lang, title, description, photo, icon, previewAction, children }: PageLoadingProps) {
  const content = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"initial" | "preview" | "opening" | "ready">("initial");
  const pending = phase !== "ready";
  const Illustration = icon ? illustrations[icon] : null;

  useEffect(() => {
    if (phase === "ready" || phase === "preview") return;

    if (process.env.NODE_ENV === "development" && phase === "initial" &&
      new URLSearchParams(window.location.search).get("loading-preview") === "1") {
      const frame = window.requestAnimationFrame(() => setPhase("preview"));
      return () => window.cancelAnimationFrame(frame);
    }

    const cover = content.current?.querySelector<HTMLImageElement>("[data-page-cover]");
    const firstVisitStorage = phase === "initial" ? getFirstVisitStorage() : null;
    let active = true;
    let minimumTimer: number | undefined;

    function reveal() {
      window.clearTimeout(timeout);
      if (!active) return;

      try {
        firstVisitStorage?.setItem(sessionKey, "1");
      } catch {
        // The page can still open when browser storage is unavailable.
      }
      setPhase("ready");
    }

    const timeout = window.setTimeout(reveal, 8000);
    const minimum = firstVisitStorage
      ? new Promise<void>((resolve) => { minimumTimer = window.setTimeout(resolve, 1800); })
      : undefined;
    void Promise.allSettled([cover?.decode(), minimum]).then(reveal);

    return () => {
      active = false;
      window.clearTimeout(timeout);
      window.clearTimeout(minimumTimer);
    };
  }, [phase]);

  return (
    <>
      <div ref={content} className="contents" data-page-loading-content="" data-pending={pending ? "" : undefined}>
        {children}
      </div>
      <div aria-hidden={!pending} data-pending={pending ? "" : undefined}
        className="page-loading-screen fixed inset-0 z-50 overflow-auto bg-navy text-off-white">
        <div className="mx-auto grid min-h-full w-full max-w-[100rem] grid-rows-[auto_1fr_auto] gap-y-6 px-5 py-6 sm:px-9 sm:py-8 lg:px-14">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-off-white/25 pb-4">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 shrink-0 bg-apricot sm:w-10" />
              <p className="text-sm font-semibold tracking-tight sm:text-base">{brandName}</p>
            </div>
            {phase === "preview" && (
              <button type="button" onClick={() => setPhase("opening")}
                className="inline-flex min-h-11 cursor-pointer items-center border border-off-white/35 px-3 text-sm font-semibold hover:border-apricot hover:text-apricot focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-apricot">
                {previewAction ?? openPage[lang]}
              </button>
            )}
          </div>

          <div className="grid content-center items-center gap-7 py-2 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
            <div className="min-w-0">
              <p className="max-w-[13ch] text-[clamp(2.75rem,7.3vw,7.5rem)] leading-[0.89] font-bold tracking-[-0.065em] wrap-break-word text-balance">{title}</p>
              <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-off-white/75 sm:text-base lg:mt-7">{description}</p>
            </div>
            <div className="relative aspect-[7/5] w-full max-w-[27rem] border border-off-white/25 p-1.5 sm:p-2 lg:aspect-[5/4] lg:justify-self-end">
              <div className="relative h-full overflow-hidden bg-off-white/10">
                {photo ? (
                  <Image src={photo} alt="" fill loading="eager" fetchPriority="low"
                    sizes="(min-width: 640px) 416px, calc(100vw - 3.25rem)"
                    className="page-loading-art object-cover" />
                ) : Illustration && (
                  <div aria-hidden="true" data-loading-illustration={icon} className="page-loading-art relative grid h-full place-items-center overflow-hidden bg-navy">
                    <span className="absolute inset-0 bg-[radial-gradient(circle,var(--color-off-white)_1px,transparent_1px)] bg-size-[20px_20px] opacity-10" />
                    <div className="relative grid aspect-square w-2/5 max-w-40 place-items-center border border-off-white/25 bg-navy">
                      <span className="absolute -top-px -left-px size-3 border-t border-l border-apricot" />
                      <span className="absolute -right-px -bottom-px size-3 border-r border-b border-apricot" />
                      <Illustration className="size-1/2 text-apricot" strokeWidth={1.25} />
                    </div>
                  </div>
                )}
              </div>
              <span aria-hidden="true" className="absolute bottom-[-1px] left-[-1px] h-px w-12 bg-apricot" />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-off-white/25 pt-4">
            <p role="status" className="text-sm font-semibold text-off-white/85">{loadingStatus[lang]}</p>
            <div aria-hidden="true" className="relative h-px w-24 overflow-hidden bg-off-white/25 sm:w-40">
              <span className="page-loading-indicator absolute inset-y-0 left-0 w-2/5 bg-apricot" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
