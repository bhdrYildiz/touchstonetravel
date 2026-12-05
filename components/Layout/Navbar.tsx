"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type NavbarProps = {
  overlay: boolean;
  lang: string;
  currentPath: string;
  home: string;
  tourList: string;
  copy: Record<"home" | "tours" | "menu" | "navigation" | "language" | "plan" | "explore", string>;
  languages: { code: string; label: string; href: string }[];
  featured: { title: string; href: string }[];
};

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";
const menuLink = `flex min-h-12 items-center justify-between border-b border-sand py-2 text-base font-semibold hover:underline underline-offset-4 ${focus}`;

export function Navbar({ overlay, lang, currentPath, home, tourList, copy, languages, featured }: NavbarProps) {
  const [open, setOpen] = useState<"navigation" | "language" | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const navigationTrigger = useRef<HTMLButtonElement>(null);
  const languageTrigger = useRef<HTMLButtonElement>(null);
  const planHref = `${home}#tour-search`;
  const onVideo = overlay && open === null;
  const activeLanguage = languages.find(({ code }) => code === lang);
  const close = () => setOpen(null);

  useEffect(() => {
    if (!open) return;

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(null);
    }

    function dismissWithEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;

      setOpen(null);
      (open === "navigation" ? navigationTrigger : languageTrigger).current?.focus();
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissWithEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissWithEscape);
    };
  }, [open]);

  function languageMenu(mobile: boolean) {
    const id = mobile ? "site-mobile-language-menu" : "site-desktop-language-menu";

    return (
    <div className={mobile ? "relative md:hidden" : "relative"}>
      <button
        type="button"
        aria-label={`${copy.language}: ${activeLanguage?.label}`}
        aria-expanded={open === "language"}
        aria-controls={id}
        onClick={(event) => {
          languageTrigger.current = event.currentTarget;
          setOpen(open === "language" ? null : "language");
        }}
        className={`min-h-11 min-w-11 cursor-pointer text-sm font-semibold uppercase ${focus}`}
      >
        {lang}
      </button>
      <div hidden={open !== "language"} id={id} className="absolute right-0 z-20 mt-1 min-w-36 border border-sand bg-off-white p-1 text-navy shadow-lg">
        {languages.map(({ code, href, label }) => (
          <Link key={code} href={href} lang={code} hrefLang={code} onClick={close} aria-current={code === lang ? "page" : undefined}
            className={`flex min-h-11 items-center px-3 text-sm hover:bg-sand aria-current:font-semibold ${focus}`}>{label}</Link>
        ))}
      </div>
    </div>
    );
  }

  return (
    <header
      ref={headerRef}
      className={`z-30 border-b ${overlay ? "absolute inset-x-0 top-0" : "relative"} ${onVideo ? "border-off-white/35 text-off-white" : "border-sand bg-off-white text-navy"}`}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-4 py-2.5 sm:px-6 md:grid-cols-[1fr_auto_1fr] md:gap-x-7 md:py-3">
        <Link href={home} onClick={close} className={`flex min-h-11 w-fit items-center text-base leading-tight font-bold tracking-tight sm:text-xl ${focus}`}>
          Explore Türkiye
        </Link>

        <nav aria-label={copy.navigation} className="flex items-center gap-2 md:gap-6">
          <Link href={home} onClick={close} aria-current={currentPath === home ? "page" : undefined}
            className={`hidden min-h-12 items-center text-sm font-semibold hover:underline underline-offset-4 md:flex ${focus}`}>
            {copy.home}
          </Link>
          <button
            type="button"
            ref={navigationTrigger}
            aria-expanded={open === "navigation"}
            aria-controls="site-tour-menu"
            onClick={() => setOpen(open === "navigation" ? null : "navigation")}
            className={`order-2 flex min-h-11 cursor-pointer items-center gap-2 border-b-2 border-transparent px-2 text-sm font-semibold aria-expanded:border-current md:order-none md:min-h-12 ${focus}`}
          >
            <span className="md:hidden">{copy.menu}</span>
            <span className="hidden md:inline">{copy.tours}</span>
            <span aria-hidden="true" className={open === "navigation" ? "rotate-180" : ""}>⌄</span>
          </button>
          {languageMenu(true)}
        </nav>

        <div className="hidden items-center gap-3 justify-self-end md:flex">
          {languageMenu(false)}
          <Link href={planHref} onClick={close} className="btn btn-primary whitespace-nowrap">{copy.plan}</Link>
        </div>
      </div>

      <div
        hidden={open !== "navigation"}
        id="site-tour-menu"
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-auto border-y border-sand bg-off-white text-navy shadow-lg"
      >
        <div className="mx-auto grid max-w-6xl gap-5 px-4 py-4 sm:px-6 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] md:gap-10 md:py-7">
          <div>
            <Link href={home} onClick={close} className={`${menuLink} md:hidden`}>{copy.home}</Link>
            <Link href={tourList} onClick={close} className={menuLink}>{copy.explore}<span aria-hidden>→</span></Link>
            {featured.map(({ href, title }) => (
              <Link key={href} href={href} onClick={close} className={menuLink}>{title}<span aria-hidden>→</span></Link>
            ))}
          </div>

          <Link href={tourList} onClick={close} className={`group relative hidden min-h-56 overflow-hidden bg-sand md:flex md:flex-col md:justify-end ${focus}`}>
            <Image src="/images/videoPoster.jpg" alt="" fill sizes="(min-width: 1200px) 650px, 60vw" className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105" />
            <span className="relative m-4 self-start bg-off-white px-5 py-3 text-base font-bold">{copy.explore} <span aria-hidden>→</span></span>
          </Link>
          <Link href={planHref} onClick={close} className="btn btn-primary w-full md:hidden">{copy.plan}</Link>
        </div>
      </div>
    </header>
  );
}
