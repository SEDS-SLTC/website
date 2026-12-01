"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  ExternalLink,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { STARGAZE_EVENT } from "@/data/events";
import { Reveal } from "./Reveal";

export function StargazeSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedOutsideRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isModalOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [isModalOpen]);

  const handleClose = () => {
    setIsModalOpen(false);
  };

  const isPointerOutside = (
    e: React.PointerEvent<HTMLDialogElement>,
    dialog: HTMLDialogElement
  ) => {
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const event = STARGAZE_EVENT;

  return (
    <section
      id="events"
      className="relative z-10 border-t border-white/5 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0A1020] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
            {/* Immersive Background Image */}
            <div className="relative min-h-[440px] sm:min-h-[500px] lg:min-h-[540px]">
              <Image
                src={event.image}
                alt={event.imageAlt}
                fill
                className="object-cover"
              />
              {/* Dark Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050711] via-[#050711]/70 to-[#050711]/30" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#050711]/90 via-[#050711]/55 to-transparent" />

              {/* Subtle animated accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-500/20 blur-[90px]"
              />

              {/* Content */}
              <div className="relative z-10 flex min-h-[440px] flex-col justify-end p-6 sm:min-h-[500px] sm:p-10 lg:min-h-[540px] lg:p-14">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-md border border-blue-400/35 bg-blue-500/15 px-3 py-1 font-mono text-xs tracking-[0.2em] text-blue-300 uppercase backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5" />
                    {event.label}
                  </span>

                  <h2 className="mt-5 font-heading text-4xl font-bold tracking-[0.04em] text-white sm:text-6xl lg:text-7xl">
                    {event.name}
                  </h2>

                  <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                    {event.description}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href={event.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(59,130,246,0.35)] transition-all hover:bg-blue-500 hover:shadow-[0_0_36px_rgba(59,130,246,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                    >
                      <span>{event.ctaLabel}</span>
                      <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      className="group inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-blue-400/50 hover:bg-blue-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                    >
                      <span>Learn More</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* STARGAZE Detail Modal */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="stargaze-modal-title"
        onCancel={(e) => {
          e.preventDefault();
          handleClose();
        }}
        onPointerDown={(e) => {
          if (dialogRef.current) {
            pressedOutsideRef.current = isPointerOutside(e, dialogRef.current);
          }
        }}
        onPointerUp={(e) => {
          if (
            pressedOutsideRef.current &&
            dialogRef.current &&
            isPointerOutside(e, dialogRef.current)
          ) {
            handleClose();
          }
          pressedOutsideRef.current = false;
        }}
        className="m-auto max-h-[90vh] w-[min(94vw,60rem)] overflow-y-auto rounded-2xl border border-white/15 bg-[#0A1020] p-0 text-slate-100 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
      >
        <AnimatePresence
          onExitComplete={() => {
            if (dialogRef.current?.open) {
              dialogRef.current.close();
            }
          }}
        >
          {isModalOpen && (
            <motion.div
              key="stargaze-detail"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 0.98, y: 10 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.98, y: 8 }
              }
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col"
            >
              {/* Cover Banner */}
              <div className="relative h-56 w-full overflow-hidden border-b border-white/10 bg-[#050814] sm:h-72">
                <Image
                  src={event.image}
                  alt={event.imageAlt}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1020] via-[#0A1020]/45 to-[#050711]/35" />

                <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-md border border-blue-400/35 bg-blue-500/15 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-blue-300 uppercase backdrop-blur-md">
                  <Sparkles className="h-3 w-3" />
                  {event.label}
                </span>

                <button
                  type="button"
                  onClick={handleClose}
                  autoFocus
                  aria-label="Close STARGAZE details modal"
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-[#050711]/80 text-slate-200 backdrop-blur-md transition-colors hover:border-white/40 hover:bg-[#050711]"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="absolute right-6 bottom-5 left-6">
                  <h2
                    id="stargaze-modal-title"
                    className="font-heading text-3xl font-bold tracking-[0.04em] text-white sm:text-4xl"
                  >
                    {event.name}
                  </h2>
                  <p className="mt-1 font-mono text-xs tracking-wider text-blue-400 uppercase">
                    {event.subtitle}
                  </p>
                </div>
              </div>

              {/* Modal Body */}
              <div className="space-y-8 p-6 sm:p-8">
                {/* 1. Event Introduction */}
                <div>
                  <h3 className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-blue-400 uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    Event Introduction
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {event.description}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {event.purpose}
                  </p>
                </div>

                {/* 2. About the Event */}
                <div className="border-t border-white/10 pt-6">
                  <h3 className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-blue-400 uppercase">
                    <Star className="h-3.5 w-3.5" />
                    {event.aboutTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {event.aboutDescription}
                  </p>

                  {event.highlights.length > 0 && (
                    <ul className="mt-5 space-y-2.5">
                      {event.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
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
                        className="inline-flex items-center gap-2 rounded-xl border border-blue-400/40 bg-blue-600/20 px-4 py-2.5 font-mono text-xs font-medium tracking-wider text-blue-200 uppercase transition-colors hover:border-blue-400 hover:bg-blue-600/30 hover:text-white"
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
                    <h3 className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-blue-400 uppercase">
                      <Award className="h-3.5 w-3.5" />
                      Awards & Achievements
                    </h3>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                      {event.awards.map((award) => (
                        <div
                          key={award.id}
                          className="overflow-hidden rounded-xl border border-white/10 bg-[#050711]/80 transition-colors hover:border-blue-400/35"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0F172A]">
                            <Image
                              src={award.image}
                              alt={award.imageAlt}
                              fill
                              className="object-cover"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050711]/70 via-transparent to-transparent" />
                          </div>
                          <div className="p-4 text-center">
                            <p className="text-sm font-semibold text-white sm:text-base">
                              {award.title}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-slate-400">
                              {award.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </section>
  );
}
