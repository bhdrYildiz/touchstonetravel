"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { brandLogo, brandName } from "@/data/brand";

type NavLink = { href: string; label: string };

type NavbarProps = {
  overlay: boolean;
  lang: string;
  home: string;
  planHref: string;
  destinationsHref: string;
  copy: {
    navigation: string;
    language: string;
    menu: string;
    close: string;
    plan: string;
    destinations: string;
    allDestinations: string;
  };
  primaryLinks: NavLink[];
  quickLinks: NavLink[];
  languages: (NavLink & { code: string; abbreviation: string })[];
  destinationCards: (NavLink & { image: string })[];
};

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

export function Navbar({
  overlay,
  lang,
  home,
  planHref,
  destinationsHref,
  copy,
  primaryLinks,
  quickLinks,
  languages,
  destinationCards,
}: NavbarProps) {
  const [open, setOpen] = useState<"menu" | "language" | null>(null);
  const [menuVisited, setMenuVisited] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const languageButton = useRef<HTMLButtonElement>(null);
  const menuOpen = open === "menu";
  const overPhoto = overlay && !menuOpen;
  const currentLanguage = languages.find(({ code }) => code === lang);
  const close = () => setOpen(null);

  useEffect(() => {
    if (!open) return;

    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(null);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(null);
      (open === "menu" ? menuButton : languageButton).current?.focus();
    }

    const overflow = document.body.style.overflow;
    const background = open === "menu"
      ? Array.from(document.querySelectorAll<HTMLElement>("main:not([inert]), footer:not([inert])"))
      : [];
    if (open === "menu") document.body.style.overflow = "hidden";
    background.forEach((element) => { element.inert = true; });
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);

    return () => {
      document.body.style.overflow = overflow;
      background.forEach((element) => { element.inert = false; });
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      data-sticky-navbar={overlay ? undefined : ""}
      className={`top-0 z-30 border-b motion-safe:transition-colors motion-safe:duration-300 ${overlay ? "absolute inset-x-0" : "sticky"} ${overPhoto ? "border-off-white/35 text-off-white" : "border-navy/10 bg-white text-navy"}`}
    >
      <div className="mx-auto grid h-[var(--site-navbar-bar-height)] max-w-[100rem] grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-2 px-4 sm:gap-x-4 sm:px-6 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:px-8">
        <Link href={home} onClick={close} className={`relative block h-12 w-28 max-w-full overflow-hidden sm:h-13 sm:w-33 ${focus}`}>
          <Image src={brandLogo} alt={brandName} fill sizes="(min-width: 640px) 132px, 112px"
            className={`object-cover object-[center_47%] ${overPhoto ? "drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]" : "brightness-0 opacity-90"}`} />
        </Link>

        <nav aria-label={copy.navigation} className="flex items-center gap-3 lg:justify-center xl:gap-7">
          {primaryLinks.map(({ href, label }) => (
            <Link key={href} href={href} onClick={close} className={`relative hidden min-h-11 items-center whitespace-nowrap text-xs font-bold tracking-[0.09em] uppercase after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-apricot hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-safe:after:transition-transform motion-safe:after:duration-300 motion-safe:after:ease-out lg:inline-flex xl:text-sm ${focus}`}>
              {label}
            </Link>
          ))}
          <button
            ref={menuButton}
            type="button"
            aria-controls="site-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? copy.close : copy.menu}
            onClick={() => {
              if (!menuOpen) setMenuVisited(true);
              setOpen(menuOpen ? null : "menu");
            }}
            className={`inline-grid size-11 cursor-pointer place-items-center transition-colors hover:text-apricot ${focus}`}
          >
            {menuOpen ? <FiX aria-hidden="true" className="size-6" /> : <FiMenu aria-hidden="true" className="size-6" />}
          </button>
        </nav>

        <div className="flex items-center justify-self-end gap-2 sm:gap-3">
          <div className="relative">
            <button
              ref={languageButton}
              type="button"
              aria-label={`${copy.language}: ${currentLanguage?.label ?? lang}`}
              aria-expanded={open === "language"}
              aria-controls="site-language-menu"
              onClick={() => setOpen(open === "language" ? null : "language")}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-1 px-1.5 text-sm font-semibold uppercase ${focus}`}
            >
              {currentLanguage?.abbreviation ?? lang}<FiChevronDown aria-hidden="true" className="size-3.5" />
            </button>
            <div id="site-language-menu" hidden={open !== "language"} className="site-dropdown-panel absolute right-0 z-10 min-w-40 p-1">
              {languages.map(({ code, href, label, abbreviation }) => (
                <Link key={code} href={href} lang={code} hrefLang={code} onClick={close}
                  aria-current={code === lang ? "page" : undefined}
                  className="site-dropdown-option focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy">
                  <span>{label}</span>
                  <span aria-hidden="true" className="text-xs font-bold tracking-wide text-navy/70">{abbreviation}</span>
                </Link>
              ))}
            </div>
          </div>
          <Link href={planHref} onClick={close} className="btn btn-primary hidden whitespace-nowrap sm:inline-flex">
            {copy.plan}
          </Link>
        </div>
      </div>

      <div
        id="site-menu"
        inert={!menuOpen}
        className={`absolute inset-x-0 top-full h-[calc(100dvh-var(--site-navbar-height))] overflow-y-auto overscroll-y-contain border-t border-sand bg-white text-navy shadow-lg motion-safe:transition-[opacity,translate,visibility] motion-safe:duration-300 motion-safe:ease-out ${menuOpen ? "visible translate-y-0 opacity-100" : "invisible pointer-events-none -translate-y-3 opacity-0"}`}
      >
        <div className="mx-auto grid max-w-[100rem] gap-7 px-4 py-6 sm:px-6 sm:py-9 lg:grid-cols-[minmax(11rem,0.8fr)_3fr] lg:gap-10 lg:px-8 lg:py-11">
          <nav aria-label={copy.menu} className="lg:border-r lg:border-sand lg:pr-7">
            <ul className="grid grid-cols-2 gap-x-4 lg:grid-cols-1">
              {[...primaryLinks, ...quickLinks].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} onClick={close}
                    className={`flex min-h-11 items-center border-b border-sand py-2 text-sm font-bold tracking-wide uppercase hover:underline lg:text-base ${focus}`}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={planHref} onClick={close} className="btn btn-primary mt-4 w-full sm:hidden">
              {copy.plan}
            </Link>
          </nav>

          <div>
            <h2 className="mb-4 text-xl font-bold tracking-tight text-navy sm:text-2xl">{copy.destinations}</h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4 xl:gap-5">
              {destinationCards.map(({ href, label, image }) => (
                <li key={href} className="min-w-0">
                  <Link href={href} onClick={close} className={`group block border border-sand bg-white ${focus}`}>
                    <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                      {menuVisited && (
                        <Image src={image} alt="" fill sizes="(min-width: 1280px) 20vw, (min-width: 640px) 30vw, 50vw"
                          className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />
                      )}
                    </div>
                    <span className="flex min-h-11 items-center justify-between gap-2 px-3 py-2 text-sm font-bold tracking-wide group-hover:bg-sand sm:px-4">
                      {label}<FiArrowUpRight aria-hidden="true" className="shrink-0" />
                    </span>
                  </Link>
                </li>
              ))}
              <li className="min-w-0">
                <Link href={destinationsHref} onClick={close}
                  className={`flex h-full min-h-28 items-center justify-center gap-2 bg-navy p-3 text-center text-sm font-bold text-off-white hover:bg-ink sm:text-base ${focus}`}>
                  {copy.allDestinations}<FiArrowUpRight aria-hidden="true" className="shrink-0" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
