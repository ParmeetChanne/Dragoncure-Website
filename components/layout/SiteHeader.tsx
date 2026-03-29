"use client";

import { useCallback, useLayoutEffect, useState } from "react";
import { WaitlistButton } from "@/components/WaitlistButton";

const NAV_OVERLAP_PX = 72;

function isScrollInHeroRange(hero: HTMLElement) {
  const y = window.scrollY;
  const top = hero.offsetTop;
  const bottom = top + hero.offsetHeight;
  return y + NAV_OVERLAP_PX > top && y < bottom;
}

const nav = [
  { href: "#", label: "Home" },
  { href: "#waitlist", label: "Support" },
  { href: "#problem", label: "About us" },
  { href: "mailto:hello@dragoncure.com", label: "Contact us", external: true },
];

function IconBag(props: { className?: string }) {
  return (
    <svg className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z"
      />
    </svg>
  );
}

function IconSearch(props: { className?: string }) {
  return (
    <svg className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
      />
    </svg>
  );
}

const barHero =
  "border border-white/90 bg-white/[0.94] shadow-[0_4px_28px_rgba(8,35,22,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] ring-1 ring-black/[0.04] backdrop-blur-xl backdrop-saturate-150";
const barGlass =
  "border border-white/30 bg-gradient-to-b from-white/20 via-white/12 to-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),inset_0_0_0_1px_rgba(255,255,255,0.06)] ring-1 ring-white/15 backdrop-blur-[48px] backdrop-saturate-[1.85]";
const barBase =
  "pointer-events-auto flex w-full max-w-5xl items-center gap-2 rounded-full py-2 pl-4 pr-2 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300 ease-out sm:gap-3 sm:pl-5 sm:pr-3";

const iconsHero =
  "border border-black/[0.08] bg-black/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] ring-0 backdrop-blur-md";
const iconsGlass =
  "border border-white/25 bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] ring-1 ring-white/10 backdrop-blur-2xl";

export function SiteHeader() {
  const [inHero, setInHero] = useState(true);

  const syncHero = useCallback(() => {
    const hero = document.getElementById("hero");
    if (!hero) {
      setInHero(false);
      return;
    }
    setInHero(isScrollInHeroRange(hero));
  }, []);

  useLayoutEffect(() => {
    syncHero();
    window.addEventListener("scroll", syncHero, { passive: true });
    window.addEventListener("resize", syncHero);
    return () => {
      window.removeEventListener("scroll", syncHero);
      window.removeEventListener("resize", syncHero);
    };
  }, [syncHero]);

  return (
    <header
      className="pointer-events-none fixed left-0 right-0 top-0 z-40 flex justify-center px-4 pt-5 sm:px-6"
      role="banner"
    >
      <div
        className={`${barBase} ${inHero ? barHero : barGlass}`}
        style={
          inHero
            ? { WebkitBackdropFilter: "blur(20px) saturate(150%)" }
            : { WebkitBackdropFilter: "blur(48px) saturate(185%)" }
        }
      >
        <a
          href="#"
          className="shrink-0 text-base font-semibold tracking-tight text-[var(--color-forest)] sm:text-lg"
        >
          DragonCure
        </a>

        <nav
          className="hidden min-w-0 flex-1 justify-center gap-0.5 overflow-x-auto py-0.5 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex sm:gap-1 [&::-webkit-scrollbar]:hidden"
          aria-label="Primary"
        >
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="shrink-0 rounded-full px-2.5 py-1.5 text-xs font-medium text-[var(--color-forest)]/80 transition hover:bg-[var(--color-forest)]/8 hover:text-[var(--color-forest)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)] sm:px-3 sm:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center sm:ml-0">
          <WaitlistButton className="rounded-full bg-[#004d40] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#003d33] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004d40] sm:hidden">
            Join waitlist
          </WaitlistButton>
          <div
            className={`hidden shrink-0 items-center rounded-full p-0.5 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300 ease-out sm:flex ${inHero ? iconsHero : iconsGlass}`}
          >
            <a
              href="#waitlist"
              className="rounded-full p-2 text-[var(--color-forest)] transition hover:bg-[var(--color-forest)]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)]"
              aria-label="Support and waitlist"
            >
              <IconBag className="h-5 w-5" />
            </a>
            <a
              href="#research"
              className="rounded-full p-2 text-[var(--color-forest)] transition hover:bg-[var(--color-forest)]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)]"
              aria-label="Research"
            >
              <IconSearch className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
