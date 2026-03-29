const pillars = [
  {
    title: "Targets Cancer Stem Cell Pathways",
    body: "Disrupts key biological mechanisms that allow CSCs to survive and regenerate",
  },
  {
    title: "Enhances Chemotherapy Sensitivity",
    body: "Helps make resistant cancer cells more responsive to treatment",
  },
  {
    title: "Maintains a Non-Toxic Profile",
    body: "Designed to avoid damage to healthy cells in tested models",
  },
] as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 border-b border-[var(--color-border)] bg-[var(--color-surface-elevated)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl">How It Works</h2>
        <p className="mt-3 max-w-2xl text-lg text-[var(--color-ink-muted)] sm:text-xl">
          DragonCure is built on a multi-target approach:
        </p>

        <ol className="mt-10 flex list-none flex-col gap-8 sm:mt-12 lg:mt-14 lg:flex-row lg:items-stretch lg:gap-8">
          {pillars.map((pillar, index) => (
            <li
              key={pillar.title}
              className="flex flex-1 flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8"
            >
              <h3 className="text-lg font-bold text-[var(--color-ink)] sm:text-xl">
                <span className="mr-2 text-[var(--color-forest)]" aria-hidden>
                  {index + 1}.
                </span>
                {pillar.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
                {pillar.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
