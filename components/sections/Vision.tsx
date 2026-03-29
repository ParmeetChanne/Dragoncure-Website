export function Vision() {
  return (
    <section id="vision" className="scroll-mt-24 border-b border-[var(--color-border)] bg-[var(--color-mint)] py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl">
          Our vision
        </h2>
        <div className="mt-10 max-w-prose mx-auto space-y-6 text-lg text-[var(--color-ink-muted)]">
          <p>
            We believe the future of cancer care is not just about removing tumors, it&apos;s about preventing
            them from coming back.
          </p>
          <p>
            DragonCure is built to become a <strong className="font-semibold text-[var(--color-ink)]">critical layer</strong>{" "}
            in that future.
          </p>
          <p className="font-medium text-[var(--color-ink)]">Because no cancer survivor should have to fight the same battle twice.</p>
        </div>
      </div>
    </section>
  );
}
