"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const horizonY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: false as const,
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.5,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[min(100svh,860px)] flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-28 lg:min-h-[min(100svh,920px)]"
    >
      {/* Background Earth Horizon Imagery */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <motion.div
          style={prefersReducedMotion ? undefined : { y: horizonY }}
          initial={prefersReducedMotion ? false : { scale: 1.05, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full w-full"
        >
          <Image
            src={SITE_CONFIG.hero.image}
            alt={SITE_CONFIG.hero.imageAlt}
            fill
            priority
            className="object-cover object-bottom"
          />
        </motion.div>

        {/* Balanced atmospheric readability vignettes — letting the Earth limb glow cleanly */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#03050B]/82 via-[#03050B]/28 to-[#03050B]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#03050B]/78 via-[#03050B]/30 to-transparent" />

        {/* Subtle Orbital Reticle Framing */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
        />
      </div>

      {/* Top Ground-Station Telemetry Strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
        <motion.div
          {...fadeUp(0.04)}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5 font-mono text-[11px] tracking-[0.2em] text-[#9FB0C8] uppercase"
        >
          <span className="flex items-center gap-2.5 text-[#CBD5E1]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#E6B86A]/45" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E6B86A]" />
            </span>
            {SITE_CONFIG.brand.locationIdentifier}
          </span>
          <span className="tabular-nums text-[#9FB0C8]">
            {SITE_CONFIG.brand.coordinates}
          </span>
        </motion.div>
      </div>

      {/* Main Editorial Lockup */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="max-w-3xl">
          <motion.div {...fadeUp(0.1)} className="mb-6">
            <div className="inline-flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase">
              <span className="text-[#7DD3FC]">
                {SITE_CONFIG.brand.shortTop} {SITE_CONFIG.brand.shortBottom}
              </span>
              <span className="h-px w-6 bg-white/25" aria-hidden="true" />
              <span className="text-[#9FB0C8]">
                {SITE_CONFIG.brand.campus}
              </span>
            </div>
            <p className="mt-3 text-sm font-medium tracking-[0.015em] text-[#CBD5E1] sm:text-[15px]">
              {SITE_CONFIG.brand.fullName}
            </p>
          </motion.div>

          <motion.h1
            {...fadeUp(0.18)}
            className="font-heading text-[2.75rem] leading-[1.03] font-bold tracking-[-0.03em] text-[#F4F7FB] sm:text-6xl lg:text-[5rem]"
          >
            Beyond Earth.
            <br />
            <span className="text-[#B8D4FA]">Beyond Limits.</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.26)}
            className="mt-6 max-w-xl text-base leading-[1.7] text-[#CBD5E1] sm:text-lg"
          >
            {SITE_CONFIG.brand.heroSubtitle}
          </motion.p>

          <motion.div
            {...fadeUp(0.34)}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href={SITE_CONFIG.hero.primaryCta.href}
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[#F4F7FB] px-6 py-3.5 text-sm font-semibold text-[#03050B] transition-all duration-200 hover:bg-[#DBEAFE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
            >
              <span>{SITE_CONFIG.hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href={SITE_CONFIG.hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-[#080D1A]/60 px-6 py-3.5 text-sm font-semibold text-[#F4F7FB] backdrop-blur-md transition-all duration-200 hover:border-[#7DD3FC]/50 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
            >
              {SITE_CONFIG.hero.secondaryCta.label}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Telemetry & Hairline Scroll Cue */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          {...fadeUp(0.42)}
          className="flex flex-wrap items-end justify-between gap-4 pt-4"
        >
          <p className="hidden font-mono text-[11px] tracking-[0.2em] text-[#9FB0C8] uppercase sm:block">
            EST. {SITE_CONFIG.about.founded} · {SITE_CONFIG.brand.addressLine2}
          </p>

          <a
            href="#about"
            className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#9FB0C8] uppercase transition-colors hover:text-[#F4F7FB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
          >
            <span>Scroll to explore</span>
            <span
              aria-hidden="true"
              className="relative h-9 w-px overflow-hidden bg-white/15"
            >
              <span className="orbital-scroll-pulse absolute top-0 left-0 h-4 w-full bg-gradient-to-b from-transparent via-[#7DD3FC] to-transparent" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
