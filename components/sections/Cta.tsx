import { WaitlistButton } from "@/components/WaitlistButton";

export function Cta() {
  return (
    <section id="waitlist" className="scroll-mt-24 bg-white pb-0 pt-16 sm:pt-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--color-ink)] sm:text-4xl">
          Join our healthy journey - stay informed as we advance science, boost transparency, and build the future of cancer care.
        </h2>
        <WaitlistButton className="group mt-10 inline-flex items-center gap-2.5 rounded-full bg-[#004d40] px-9 py-3.5 text-[0.9375rem] font-semibold text-white shadow-sm transition hover:bg-[#003d33] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004d40] sm:mt-11 sm:px-10 sm:py-4 sm:text-base">
          Join Waitlist
          <span className="text-lg transition group-hover:translate-x-0.5 sm:text-xl" aria-hidden>
            →
          </span>
        </WaitlistButton>
      </div>

      <div className="relative mt-16 h-14 w-full sm:mt-20 sm:h-16" aria-hidden>
        <svg
          className="absolute bottom-0 left-0 h-full w-full text-[#161616]"
          preserveAspectRatio="none"
          viewBox="0 0 1440 56"
        >
          <path
            fill="currentColor"
            d="M0 56V28c180 22 360 6 540-8s360-18 540-6 360 28 540 10 180-26 360-14v46H0z"
          />
        </svg>
      </div>
    </section>
  );
}
