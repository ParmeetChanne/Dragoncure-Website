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

export function SiteHeader() {
  return (
    <header
      className="pointer-events-none fixed left-0 right-0 top-0 z-40 flex justify-center px-4 pt-5 sm:px-6"
      role="banner"
    >
      <div
        className="pointer-events-auto flex w-full max-w-5xl items-center gap-2 rounded-full border border-white/95 bg-white/95 py-2 pl-4 pr-2 shadow-[0_12px_40px_rgba(0,0,0,0.2),0_4px_12px_rgba(0,0,0,0.1)] backdrop-blur-xl backdrop-saturate-150 ring-1 ring-black/[0.06] sm:gap-3 sm:pl-5 sm:pr-3"
        style={{ WebkitBackdropFilter: "blur(24px)" }}
      >
        <a
          href="#"
          className="shrink-0 text-base font-semibold tracking-tight text-[var(--color-forest)] sm:text-lg"
        >
          DragonCure
        </a>

        <nav
          className="flex min-w-0 flex-1 justify-center gap-0.5 overflow-x-auto py-0.5 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-1 [&::-webkit-scrollbar]:hidden"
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

        <div className="flex shrink-0 items-center rounded-full bg-[var(--color-forest)]/6 p-0.5">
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
    </header>
  );
}
