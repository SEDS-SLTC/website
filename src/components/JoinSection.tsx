import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "./Reveal";

export function JoinSection() {
  return (
    <section
      id="join"
      className="relative z-10 border-t border-white/5 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-b from-[#0A1020] to-[#060916] px-6 py-14 text-center shadow-[0_20px_70px_rgba(0,0,0,0.55)] sm:px-12 sm:py-20">
            {/* Subtle radial glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-[100px]"
            />

            <p className="relative font-mono text-xs tracking-[0.22em] text-blue-400 uppercase">
              {SITE_CONFIG.join.identifier}
            </p>
            <h2 className="relative mx-auto mt-4 max-w-2xl font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {SITE_CONFIG.join.heading}
            </h2>
            <p className="relative mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {SITE_CONFIG.join.description}
            </p>
            <div className="relative mt-9">
              <a
                href={SITE_CONFIG.join.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-lg bg-blue-600 px-7 py-4 text-sm font-semibold text-white shadow-[0_0_32px_rgba(59,130,246,0.35)] transition-all hover:bg-blue-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <span>{SITE_CONFIG.join.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
