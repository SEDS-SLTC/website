import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function JoinSection() {
  return (
    <section
      id="join"
      className="relative z-10 overflow-hidden border-t border-white/[0.08] py-28 sm:py-36"
    >
      {/* Subtle Concentric Orbital Launchpad Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(56% 62% at 50% 50%, rgba(79, 156, 249, 0.1) 0%, rgba(3, 5, 11, 0) 72%)",
          }}
        />
        <svg
          viewBox="0 0 1200 560"
          fill="none"
          className="absolute h-full w-full max-w-6xl opacity-25"
        >
          <circle
            cx="600"
            cy="280"
            r="220"
            stroke="#93C5FD"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <circle
            cx="600"
            cy="280"
            r="340"
            stroke="#7DD3FC"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
          <ellipse
            cx="600"
            cy="280"
            rx="520"
            ry="150"
            stroke="#93C5FD"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <div className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.22em] uppercase">
            <span className="tabular-nums text-[#7DD3FC]">07</span>
            <span className="h-px w-6 bg-white/25" aria-hidden="true" />
            <span className="text-[#9FB0C8]">JOIN THE MISSION</span>
          </div>

          <h2 className="mx-auto mt-5 max-w-3xl font-heading text-3xl leading-[1.08] font-bold tracking-[-0.028em] text-[#F4F7FB] sm:text-5xl lg:text-[3.5rem]">
            {SITE_CONFIG.join.heading}
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-[1.75] text-[#CBD5E1] sm:text-lg">
            {SITE_CONFIG.join.description}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-5">
            <a
              href={SITE_CONFIG.join.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[#F4F7FB] px-8 py-4 text-sm font-semibold text-[#03050B] transition-all duration-200 hover:bg-[#DBEAFE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
            >
              <span>{SITE_CONFIG.join.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <p className="font-mono text-[11px] tracking-[0.2em] text-[#9FB0C8] uppercase tabular-nums">
              {SITE_CONFIG.brand.locationIdentifier} ·{" "}
              {SITE_CONFIG.brand.coordinates}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
