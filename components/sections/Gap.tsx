import type { ReactNode } from "react";

const points: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: "Highly toxic",
    body: "Aggressive regimens can burden quality of life while targeting disease.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.008v.008H12v-.008z"
      />
    ),
  },
  {
    title: "Extremely expensive",
    body: "Cost and access barriers leave many patients without optimal options.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 6v12m-3-2.818c.148-.074.31-.114.495-.114.405 0 .75.26.75.548v.037c0 .296-.15.532-.375.649m-2.25-2.916V9.25m0 5.5v.037c0 .296-.15.532-.375.649m12-2.916V9.25M12 21a9 9 0 100-18 9 9 0 000 18z"
      />
    ),
  },
  {
    title: "Symptoms, not CSCs",
    body: "Many approaches focus on bulk tumor burden—not the cells that drive recurrence.",
    icon: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 6a6 6 0 100 12 6 6 0 000-12z"
        />
      </>
    ),
  },
  {
    title: "Not accessible globally",
    body: "Innovation does not reach every community equally.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.006-7.843-2.582m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
      />
    ),
  },
];

export function Gap() {
  return (
    <section id="gap" className="scroll-mt-24 border-b border-[var(--color-border)] bg-[var(--color-surface-elevated)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl">
          Why current treatments fall short
        </h2>
        <p className="mt-3 max-w-prose text-[var(--color-ink-muted)]">
          Today&apos;s tools save lives—but they leave a structural gap where resistant stem-like populations
          can persist.
        </p>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p) => (
            <li
              key={p.title}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
            >
              <div
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--color-forest)] text-[var(--color-forest)]"
                aria-hidden
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {p.icon}
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[var(--color-ink)]">{p.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-ink-muted)]">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
