import Image from "next/image";

export function Problem() {
  return (
    <section id="problem" className="scroll-mt-24 border-b border-[var(--color-border)] bg-[var(--color-mint)] py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-forest-mid)]">
          About the challenge
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl">
          The problem
        </h2>
        <p className="mt-2 text-lg font-medium text-[var(--color-ink)]">Cancer treatment has a hidden gap.</p>
        <div className="mt-8 max-w-prose space-y-4 text-[var(--color-ink-muted)]">
          <p>
            Chemotherapy is designed to destroy rapidly dividing tumor cells. But a small population of cells
            often survives.
          </p>
          <p>
            These are <strong className="font-semibold text-[var(--color-ink)]">cancer stem cells (CSCs)</strong>
            .
          </p>
          <p>
            They are resistant, adaptive, and capable of regenerating tumors—even after successful treatment.
          </p>
          <p className="font-medium text-[var(--color-ink)]">This is why cancer relapses.</p>
        </div>

        <figure
          className="mt-10 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] shadow-sm"
          aria-label="Why relapse happens: chemotherapy reduces bulk tumor while cancer stem cells can drive relapse"
        >
          <Image
            src="/images/csc-relapse-diagram.png"
            alt="Infographic titled Why relapse happens: chemotherapy targets rapidly dividing cells and shrinks the bulk tumor, while a small resistant population of cancer stem cells can survive and lead to tumor relapse."
            width={1600}
            height={900}
            className="h-auto w-full"
            sizes="(max-width: 1024px) 100vw, 1024px"
            priority={false}
          />
          <figcaption className="sr-only">
            Chemotherapy reduces the bulk tumor while cancer stem cells may survive and lead to tumor relapse.
            CSCs survive, adapt, and can regenerate the tumor after treatment.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
