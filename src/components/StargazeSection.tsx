"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  ExternalLink,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { STARGAZE_EVENT } from "@/data/events";
import { Reveal } from "@/components/Reveal";
import { ModalDialog } from "@/components/ui/ModalDialog";

export function StargazeSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const event = STARGAZE_EVENT;

  return (
    <section
      id="events"
      className="relative z-10 border-t border-white/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Unbroken Section Index (04 / SIGNATURE EVENT) */}
        <Reveal>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.22em] uppercase">
              <span className="tabular-nums text-[#E6B86A]">04</span>
              <span
                className="h-px w-7 bg-gradient-to-r from-[#E6B86A]/75 to-transparent"
                aria-hidden="true"
              />
              <span className="text-[#9FB0C8]">SIGNATURE EVENT</span>
            </div>

            <span className="font-mono text-[11px] tracking-[0.18em] text-[#9FB0C8] uppercase">
              {event.subtitle}
            </span>
          </div>
        </Reveal>

        {/* Widescreen Astronomical Centerpiece */}
        <Reveal delay={0.06}>
          <div className="relative overflow-hidden rounded-3xl border border-white/14 bg-[#070B18] shadow-[0_28px_90px_rgba(0,0,0,0.68)]">
            {/* Background Night-Sky Artwork */}
            <div className="pointer-events-none absolute inset-0">
              <Image
                src={event.image}
                alt={event.imageAlt}
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
              {/* Atmospheric Overlays: Deep Night Sky + Restrained Solar Amber Horizon Glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#03050B] via-[#050914]/72 to-[#03050B]/35" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#03050B]/92 via-[#050914]/65 to-[#03050B]/50" />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(48% 58% at 88% 12%, rgba(230, 184, 106, 0.14) 0%, rgba(3, 5, 11, 0) 70%)",
                }}
              />
            </div>

            {/* Subtle Corner Registration Ticks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-5 left-5 z-10 h-4 w-4 border-t border-l border-white/25"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-5 bottom-5 z-10 h-4 w-4 border-r border-b border-white/25"
            />

            {/* 2-Zone Editorial Stage */}
            <div className="relative z-10 grid min-h-[480px] items-end gap-10 p-6 sm:p-10 lg:min-h-[540px] lg:grid-cols-12 lg:p-14">
              {/* Left: Event Identity & Actions */}
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-md border border-[#E6B86A]/35 bg-[#E6B86A]/10 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-[#F6D8A4] uppercase backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 text-[#E6B86A]" aria-hidden="true" />
                  {event.label}
                </span>

                <h2 className="mt-5 font-heading text-4xl font-bold tracking-[0.06em] text-[#F4F7FB] sm:text-6xl lg:text-[4.25rem]">
                  {event.name}
                </h2>

                <p className="mt-2 font-mono text-xs tracking-[0.18em] text-[#E6B86A] uppercase">
                  {event.subtitle}
                </p>

                <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-[#CBD5E1] sm:text-base">
                  {event.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={event.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-lg bg-[#F4F7FB] px-6 py-3.5 text-sm font-semibold text-[#03050B] transition-all duration-200 hover:bg-[#FDEBC8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B86A]"
                  >
                    <span>{event.ctaLabel}</span>
                    <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="group inline-flex items-center gap-2 rounded-lg border border-white/20 bg-[#080D1A]/65 px-5 py-3.5 text-sm font-semibold text-[#F4F7FB] backdrop-blur-md transition-all duration-200 hover:border-[#E6B86A]/50 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B86A]"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>

              {/* Right: Translucent Highlights Telemetry Panel */}
              {event.highlights.length > 0 && (
                <div className="rounded-2xl border border-white/12 bg-[#03050B]/68 p-5 backdrop-blur-md sm:p-6 lg:col-span-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#E6B86A] uppercase">
                      <Star className="h-3.5 w-3.5" aria-hidden="true" />
                      Event Highlights
                    </span>
                    <span className="font-mono text-[11px] tracking-wider text-[#9FB0C8] tabular-nums">
                      01–{String(event.highlights.length).padStart(2, "0")}
                    </span>
                  </div>

                  <ul className="mt-4 divide-y divide-white/[0.07]">
                    {event.highlights.map((highlight, idx) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 py-3 first:pt-1 last:pb-0"
                      >
                        <span className="mt-0.5 font-mono text-[11px] tabular-nums text-[#E6B86A]/90">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm leading-relaxed text-[#CBD5E1]">
                          {highlight}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Unified STARGAZE Detail Modal */}
      <ModalDialog
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        ariaLabelledBy="stargaze-modal-title"
        contentKey="stargaze-detail"
        maxWidthClass="w-[min(94vw,60rem)]"
      >
        <div className="flex flex-col">
          {/* Cover Banner */}
          <div className="relative h-56 w-full overflow-hidden border-b border-white/10 bg-[#050814] sm:h-72">
            <Image
              src={event.image}
              alt={event.imageAlt}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/50 to-[#03050B]/35" />

            <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-md border border-[#E6B86A]/35 bg-[#E6B86A]/12 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-[#F6D8A4] uppercase backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-[#E6B86A]" aria-hidden="true" />
              {event.label}
            </span>

            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              autoFocus
              aria-label="Close STARGAZE details modal"
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-[#03050B]/80 text-[#F4F7FB] backdrop-blur-md transition-colors hover:border-white/40 hover:bg-[#03050B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B86A]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="absolute right-6 bottom-5 left-6">
              <h2
                id="stargaze-modal-title"
                className="font-heading text-3xl font-bold tracking-[0.05em] text-[#F4F7FB] sm:text-4xl"
              >
                {event.name}
              </h2>
              <p className="mt-1 font-mono text-xs tracking-[0.18em] text-[#E6B86A] uppercase">
                {event.subtitle}
              </p>
            </div>
          </div>

          {/* Modal Body */}
          <div className="space-y-8 p-6 sm:p-8">
            {/* 1. Event Introduction */}
            <div>
              <h3 className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#E6B86A] uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Event Introduction
              </h3>
              <p className="mt-3 text-[15px] leading-[1.75] text-[#CBD5E1] sm:text-base">
                {event.description}
              </p>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#CBD5E1] sm:text-base">
                {event.purpose}
              </p>
            </div>

            {/* 2. About the Event */}
            <div className="border-t border-white/10 pt-6">
              <h3 className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#E6B86A] uppercase">
                <Star className="h-3.5 w-3.5" aria-hidden="true" />
                {event.aboutTitle}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.75] text-[#CBD5E1] sm:text-base">
                {event.aboutDescription}
              </p>

              {event.highlights.length > 0 && (
                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {event.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-[#050914]/80 px-4 py-3 text-sm text-[#CBD5E1]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E6B86A]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}

              {event.externalUrl && (
                <div className="mt-6">
                  <a
                    href={event.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#F4F7FB] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#03050B] uppercase transition-colors hover:bg-[#FDEBC8]"
                  >
                    <span>{event.ctaLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>

            {/* 3. Awards & Achievements */}
            {event.awards.length > 0 && (
              <div className="border-t border-white/10 pt-6">
                <h3 className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#E6B86A] uppercase">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  Awards &amp; Achievements
                </h3>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {event.awards.map((award) => (
                    <div
                      key={award.id}
                      className="overflow-hidden rounded-xl border border-white/10 bg-[#050914] transition-colors hover:border-[#E6B86A]/40"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0A1122]">
                        <Image
                          src={award.image}
                          alt={award.imageAlt}
                          fill
                          className="object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914]/75 via-transparent to-transparent" />
                      </div>
                      <div className="p-4 text-center">
                        <p className="text-sm font-semibold text-[#F4F7FB] sm:text-[15px]">
                          {award.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#9FB0C8]">
                          {award.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </ModalDialog>
    </section>
  );
}
