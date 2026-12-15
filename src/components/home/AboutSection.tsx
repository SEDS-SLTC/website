import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutSection() {
  const about = SITE_CONFIG.about;

  return (
    <section
      id="about"
      className="relative z-10 border-t border-white/[0.08] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          label="ABOUT SEDS"
          title={about.heading}
        />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Framed Engineering Laboratory Visual */}
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#080D1A] shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={about.image}
                  alt={about.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050B]/88 via-transparent to-[#4F9CF9]/[0.06]" />

                {/* Subtle Architectural Corner Registration Marks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 left-3.5 h-3.5 w-3.5 border-t border-l border-white/30"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 right-3.5 h-3.5 w-3.5 border-t border-r border-white/30"
                />
              </div>

              {/* Telemetry Caption Strip */}
              <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#050914]/90 px-4 py-3 font-mono text-[11px] tracking-[0.16em] text-[#9FB0C8] uppercase">
                <span>SEDS SLTC</span>
                <span className="tabular-nums text-[#7DD3FC]">
                  EST. {about.founded}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Concise Introductory Copy + Learn More */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="space-y-4 text-[15px] leading-[1.78] text-[#CBD5E1] sm:text-base">
              <p className="text-base text-[#F4F7FB] sm:text-lg">
                {about.shortIntro}
              </p>
              <p>{about.shortMission}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2.5 rounded-lg bg-[#F4F7FB] px-6 py-3 text-sm font-semibold text-[#03050B] transition-all duration-200 hover:bg-[#DBEAFE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
              >
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <span className="font-mono text-xs tracking-[0.16em] text-[#9FB0C8] uppercase">
                {SITE_CONFIG.brand.campus}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
