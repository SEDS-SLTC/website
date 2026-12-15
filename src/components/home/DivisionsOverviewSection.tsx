"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { DIVISIONS } from "@/data/divisions";
import { DIVISION_ICONS } from "@/components/divisions/divisionIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function DivisionsOverviewSection() {
  const [selectedSlug, setSelectedSlug] = useState<string>(DIVISIONS[0].slug);
  const prefersReducedMotion = useReducedMotion();

  const selectedDivision =
    DIVISIONS.find((division) => division.slug === selectedSlug) ??
    DIVISIONS[0];
  const SelectedIcon = DIVISION_ICONS[selectedDivision.icon];

  return (
    <section
      id="divisions"
      className="relative z-10 border-t border-white/[0.08] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          label="DIVISIONS"
          title="Explore Our Divisions"
          description="SEDS SLTC consists of eight specialized divisions working across space engineering, robotics, flight, astronomy, life sciences, propulsion, operations, and creative media."
        />

        {/* Open Two-Column Interactive Selector */}
        <Reveal delay={0.08} className="mt-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* LEFT SIDE — Minimal Vertical Division Selector (No Outer Box) */}
            <div
              role="tablist"
              aria-label="SEDS SLTC Divisions"
              aria-orientation="vertical"
              className="flex flex-col divide-y divide-white/[0.08] lg:col-span-5"
            >
              {DIVISIONS.map((division) => {
                const isSelected = division.slug === selectedDivision.slug;
                const Icon = DIVISION_ICONS[division.icon];

                return (
                  <button
                    key={division.id}
                    type="button"
                    role="tab"
                    id={`division-tab-${division.slug}`}
                    aria-selected={isSelected}
                    aria-controls="division-preview-panel"
                    onClick={() => setSelectedSlug(division.slug)}
                    className={`group relative flex w-full items-center justify-between gap-4 py-4 pr-2 pl-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#7DD3FC] ${
                      isSelected
                        ? "text-[#F4F7FB]"
                        : "text-[#9FB0C8] hover:text-[#F4F7FB]"
                    }`}
                  >
                    {/* Active Indicator Bar */}
                    {isSelected && (
                      <motion.span
                        layoutId="division-selector-bar"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 34 }
                        }
                        className="absolute top-2 bottom-2 left-0 w-[2px] rounded-full bg-[#7DD3FC]"
                      />
                    )}

                    <span className="flex items-center gap-3.5">
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors ${
                          isSelected
                            ? "text-[#7DD3FC]"
                            : "text-[#9FB0C8]/70 group-hover:text-[#7DD3FC]/80"
                        }`}
                      >
                        {division.number}
                      </span>

                      <Icon
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 transition-colors ${
                          isSelected
                            ? "text-[#7DD3FC]"
                            : "text-[#9FB0C8]/70 group-hover:text-[#CBD5E1]"
                        }`}
                      />

                      <span
                        className={`font-heading text-base tracking-[-0.01em] sm:text-lg ${
                          isSelected ? "font-semibold" : "font-medium"
                        }`}
                      >
                        {division.name}
                      </span>
                    </span>

                    <ChevronRight
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 transition-all duration-200 ${
                        isSelected
                          ? "translate-x-0 text-[#7DD3FC] opacity-100"
                          : "-translate-x-1 text-[#9FB0C8] opacity-0 group-hover:translate-x-0 group-hover:opacity-70"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* RIGHT SIDE — Open Selected Division Preview (No Outer Card Box) */}
            <div
              id="division-preview-panel"
              role="tabpanel"
              aria-labelledby={`division-tab-${selectedDivision.slug}`}
              className="lg:col-span-7"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedDivision.slug}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 12, scale: 0.99 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8, scale: 0.99 }
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Framed Division Visual */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#080D1A] shadow-[0_24px_70px_rgba(0,0,0,0.5)] lg:aspect-[16/9] lg:max-h-[340px]">
                    <Image
                      src={selectedDivision.image}
                      alt={selectedDivision.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="object-cover object-center"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050B]/80 via-transparent to-[#4F9CF9]/[0.06]" />

                    {/* Subtle Corner Ticks */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3.5 left-3.5 h-3.5 w-3.5 border-t border-l border-white/30"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3.5 right-3.5 h-3.5 w-3.5 border-t border-r border-white/30"
                    />

                    {/* Division Emblem Badge */}
                    <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#03050B]/75 px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] text-[#CBD5E1] uppercase backdrop-blur-md">
                        <SelectedIcon
                          className="h-3.5 w-3.5 text-[#7DD3FC]"
                          aria-hidden="true"
                        />
                        <span>{selectedDivision.name}</span>
                      </span>

                      <span className="rounded-lg border border-white/12 bg-[#03050B]/75 px-2.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#9FB0C8] uppercase tabular-nums backdrop-blur-md">
                        {selectedDivision.members.length} Members
                      </span>
                    </div>
                  </div>

                  {/* Open Editorial Details */}
                  <div className="mt-6">
                    <h3 className="font-heading text-2xl font-bold tracking-[-0.02em] text-[#F4F7FB] sm:text-3xl">
                      {selectedDivision.name}
                    </h3>

                    <p className="mt-3 min-h-[3.5rem] max-w-2xl text-[15px] leading-[1.75] text-[#CBD5E1] sm:text-base">
                      {selectedDivision.shortIntro}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <Link
                        href={`/divisions#${selectedDivision.slug}`}
                        aria-label={`Explore ${selectedDivision.name} division`}
                        className="group inline-flex items-center gap-2.5 rounded-lg bg-[#F4F7FB] px-6 py-3 text-sm font-semibold text-[#03050B] transition-all duration-200 hover:bg-[#DBEAFE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                      >
                        <span>Explore</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </Link>

                      <Link
                        href="/divisions"
                        className="font-mono text-xs tracking-[0.16em] text-[#9FB0C8] uppercase transition-colors hover:text-[#7DD3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                      >
                        View all eight divisions
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
