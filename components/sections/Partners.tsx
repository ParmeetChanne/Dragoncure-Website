const partners = [
  "YSpace",
  "League of Innovators",
  "Health Innovation Lab",
  "Science Discovery Zone",
  "Canurta Therapeutics",
];

export function Partners() {
  return (
    <section id="partners" className="scroll-mt-24 border-b border-[var(--color-border)] bg-[var(--color-surface-elevated)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl">
          Our partners &amp; support
        </h2>
        <ul className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-4">
          {partners.map((name) => (
            <li
              key={name}
              className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--color-ink)]"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
