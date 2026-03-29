import Image from "next/image";
import { WaitlistButton } from "@/components/WaitlistButton";

const LEAF_BG =
  "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1920&q=80";

const heroTags = ["Vegan Capsule", "Non-Toxic", "Non-GMO"];

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden" aria-label="Introduction">
      <Image
        src={LEAF_BG}
        alt=""
        fill
        priority
        className="scale-105 object-cover blur-[2px]"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-[#0f2418]/75 mix-blend-multiply"
        aria-hidden
      />
      <div className="absolute inset-0 bg-[#1a2e22]/55" aria-hidden />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[min(1480px,calc(100vw-1rem))] flex-col justify-center px-2 py-20 sm:px-3 sm:py-24 md:max-w-[min(1480px,calc(100vw-2rem))] lg:px-4">
        <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-white/50 bg-white shadow-[0_28px_90px_-24px_rgba(8,35,22,0.45),0_12px_40px_-16px_rgba(8,35,22,0.18)] lg:min-h-[min(420px,52svh)] lg:flex-row lg:items-stretch lg:rounded-3xl">
          {/* Left: headline, body, CTA in document order (reference layout) */}
          <div className="flex min-w-0 flex-col bg-white px-7 py-9 sm:px-10 sm:py-10 lg:w-1/2 lg:justify-center lg:px-12 lg:py-10 xl:px-14 xl:py-11">
            <h1 className="text-balance text-[2rem] font-bold leading-[1.08] tracking-[-0.025em] text-black sm:text-[2.35rem] sm:leading-[1.06] md:text-5xl md:leading-[1.05] lg:text-[2.65rem] xl:text-[3.05rem] xl:leading-[1.04]">
              Targeting the Root of Cancer Relapse
            </h1>
            <p className="mt-7 max-w-xl text-[1.0625rem] font-normal leading-[1.65] text-black sm:mt-8 sm:text-lg sm:leading-[1.68] lg:mt-9 lg:text-[1.25rem] lg:leading-[1.72]">
              A plant-based nutraceutical designed to support chemotherapy by targeting cancer stem
              cells - the hidden drivers of relapse.
            </p>
            <WaitlistButton className="group mt-10 inline-flex w-fit shrink-0 items-center gap-2.5 self-start rounded-full bg-[#004d40] px-9 py-3.5 text-[0.9375rem] font-semibold text-white shadow-sm transition hover:bg-[#003d33] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004d40] sm:mt-11 sm:px-10 sm:py-4 sm:text-base lg:mt-12">
              Join Waitlist
              <span className="text-lg transition group-hover:translate-x-0.5 sm:text-xl" aria-hidden>
                →
              </span>
            </WaitlistButton>
          </div>

          {/* Right: product + tags */}
          <div className="relative flex min-w-0 flex-col bg-[#F5FFF9] lg:w-1/2">
            <div className="relative flex min-h-[260px] flex-1 flex-col justify-center px-4 pb-3 pt-6 sm:min-h-[300px] sm:px-7 sm:pb-4 sm:pt-8 lg:min-h-0 lg:px-8 lg:pb-4 lg:pt-6">
              <div className="relative z-[1] mx-auto w-full max-w-[min(100%,560px)]">
                <div className="relative aspect-[5/6] w-full sm:aspect-[5/6] lg:aspect-[5/6]">
                  <Image
                    src="/images/hero-product.png"
                    alt="Supplement bottle with tea leaves and L-Theanine hero ingredient card"
                    fill
                    priority
                    className="object-contain object-center"
                    sizes="(max-width: 1024px) 90vw, 560px"
                  />
                </div>
              </div>
            </div>

            <ul
              className="relative z-[1] flex flex-wrap items-center justify-center gap-2 px-5 pb-5 pt-1 sm:gap-3 sm:px-8 sm:pb-6 lg:px-8 lg:pb-5"
              aria-label="Product attributes"
            >
              {heroTags.map((label) => (
                <li key={label}>
                  <span className="inline-flex rounded-full bg-[#C6F6D5] px-3.5 py-1.5 text-xs font-semibold text-[#004d40] sm:px-4 sm:py-2 sm:text-sm">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex justify-center pt-3 sm:pt-4">
          <a
            href="#problem"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white/95 backdrop-blur-sm transition hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Scroll to content"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
