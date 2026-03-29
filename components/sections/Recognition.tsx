import Image from "next/image";

const items = [
  {
    src: "/images/recognition-research-poster.png",
    alt: "Researcher presenting a scientific poster on dragon fruit (Hylocereus) peel extract and therapeutic potential for drug-resistant breast cancer stem cells.",
    caption: "Conference research on dragon fruit extract and CSC pathways",
    objectFit: "cover" as const,
  },
  {
    src: "/images/recognition-enactus-award.png",
    alt: "Team with Enactus and Desjardins Community Empowerment Challenge award and certificate at a regional competition.",
    caption: "Enactus and Desjardins Community Empowerment Challenge",
    objectFit: "cover" as const,
  },
  {
    src: "/images/recognition-yfile-press.png",
    alt: "YFile article: Student entrepreneurs build ventures to create real-world change, featuring Enactus York and Lassonde School of Engineering.",
    caption: "Featured in York University’s YFile",
    objectFit: "contain" as const,
  },
];

export function Recognition() {
  return (
    <section id="recognition" className="scroll-mt-24 border-b border-[var(--color-border)] bg-[var(--color-surface)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl">
          Trusted &amp; recognized
        </h2>
        <p className="mt-3 max-w-prose text-[var(--color-ink-muted)]">
          DragonCure has been supported and recognized by leading innovation platforms:
        </p>
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {items.map((item) => (
            <li key={item.src}>
              <div
                className={`relative aspect-square overflow-hidden rounded-2xl border border-[var(--color-border)] ${
                  item.objectFit === "contain" ? "bg-[var(--color-surface-elevated)]" : "bg-[var(--color-surface)]"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className={
                    item.objectFit === "contain"
                      ? "object-contain object-center p-2 sm:p-3"
                      : "object-cover"
                  }
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <p className="mt-3 text-center text-sm font-medium leading-snug text-[var(--color-ink)]">
                {item.caption}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
