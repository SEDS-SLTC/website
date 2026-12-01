"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-10"
    >
      {/* Background Earth Horizon Imagery */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <motion.div
          initial={prefersReducedMotion ? false : { scale: 1.04, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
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
        {/* Readability Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050711]/85 via-[#050711]/45 to-[#050711]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050711]/80 via-[#050711]/35 to-transparent" />
      </div>

      {/* Top Metadata Bar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <motion.div
          {...fadeUp(0.05)}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-[11px] tracking-[0.2em] text-slate-300 uppercase"
        >
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_#60A5FA]" />
            {SITE_CONFIG.brand.locationIdentifier}
          </span>
          <span className="text-slate-400">{SITE_CONFIG.brand.coordinates}</span>
        </motion.div>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div {...fadeUp(0.12)} className="mb-5">
            <span className="inline-flex items-center gap-2 rounded-md border border-blue-400/25 bg-blue-500/10 px-3 py-1 font-mono text-xs tracking-[0.18em] text-blue-300 uppercase">
              {SITE_CONFIG.brand.shortTop} {SITE_CONFIG.brand.shortBottom}
            </span>
            <p className="mt-3 text-sm font-medium tracking-wide text-slate-300 sm:text-base">
              {SITE_CONFIG.brand.fullName}
            </p>
          </motion.div>

          <motion.h1
            {...fadeUp(0.2)}
            className="font-heading text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Beyond Earth.
            <br />
            <span className="bg-gradient-to-r from-white via-blue-100 to-blue-400 bg-clip-text text-transparent">
              Beyond Limits.
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.28)}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {SITE_CONFIG.brand.heroSubtitle}
          </motion.p>

          <motion.div
            {...fadeUp(0.36)}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={SITE_CONFIG.hero.primaryCta.href}
              className="group inline-flex items-center gap-2.5 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(59,130,246,0.32)] transition-all hover:bg-blue-500 hover:shadow-[0_0_36px_rgba(59,130,246,0.48)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              {SITE_CONFIG.hero.primaryCta.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={SITE_CONFIG.hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/35 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              {SITE_CONFIG.hero.secondaryCta.label}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.a
          href="#about"
          {...fadeUp(0.45)}
          className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.2em] text-slate-400 uppercase transition-colors hover:text-blue-300"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </span>
          Scroll to explore
        </motion.a>
      </div>
    </section>
  );
}
