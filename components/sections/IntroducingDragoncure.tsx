export function IntroducingDragoncure() {
  return (
    <section
      id="introducing-dragoncure"
      className="scroll-mt-24 border-b border-[var(--color-border)] bg-[var(--color-mint)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl">
          Introducing DragonCure
        </h2>
        <div className="mt-6 max-w-prose space-y-5 text-lg leading-relaxed text-[var(--color-ink-muted)] sm:text-xl sm:leading-relaxed">
          <p className="text-[var(--color-ink)]">
            A dragon fruit–derived nutraceutical designed to complement chemotherapy by targeting cancer stem
            cells and improving treatment response.
          </p>
          <p>
            Think of it as a{" "}
            <strong className="font-semibold text-[var(--color-ink)]">second line of defense</strong>, working
            alongside existing therapies, not replacing them.
          </p>
          <p className="border-l-4 border-[var(--color-forest)] pl-5 text-[var(--color-ink)]">
            Chemotherapy removes the tumor. DragonCure targets what&apos;s left behind
          </p>
        </div>
      </div>
    </section>
  );
}
