
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  Cpu,
  Orbit,
  Radio,
  Rocket,
  Satellite,
  Sparkles,
  Telescope,
  X,
} from "lucide-react";
import {
  DIVISIONS,
  type Division,
  type DivisionIconName,
} from "@/data/divisions";
import { Reveal } from "./Reveal";

const ICON_MAP: Record<DivisionIconName, typeof Rocket> = {
  Rocket,
  Satellite,
  Telescope,
  Cpu,
  Compass,
  Radio,
  Orbit,
  Sparkles,
};

export function DivisionsSection() {
  const [selectedDivision, setSelectedDivision] =
    useState<Division | null>(null);

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedOutsideRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedDivision) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedDivision]);

  const handleClose = () => {
    setSelectedDivision(null);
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

  return (
    <section
      id="divisions"
      className="relative z-10 border-t border-white/5 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.22em] text-blue-400 uppercase">
              02 / DIVISIONS
            </p>

            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Our Eight Divisions
            </h2>

            <p className="mt-4 text-base text-slate-400 sm:text-lg">
              Explore the specialized divisions driving research, engineering,
              outreach, and student collaboration across SEDS SLTC.
            </p>
          </div>
        </Reveal>

        {/* Division Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DIVISIONS.map((division, idx) => {
            const Icon = ICON_MAP[division.icon];

            return (
              <Reveal key={division.id} delay={idx * 0.04}>
                <button
                  type="button"
                  onClick={() => setSelectedDivision(division)}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0A1020]/80 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-[0_12px_40px_rgba(37,99,235,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  {/* Visual Header */}
                  <div className="relative h-36 w-full overflow-hidden border-b border-white/10 bg-[#050814]">
                    <Image
                      src={division.image}
                      alt={division.imageAlt}
                      fill
                      className="object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1020] via-[#0A1020]/30 to-transparent" />

                    <div className="absolute top-3 right-3 left-3 flex items-center justify-between">
                      <span className="rounded-md border border-white/15 bg-[#050711]/75 px-2.5 py-1 font-mono text-[11px] tracking-wider text-slate-300 backdrop-blur-sm">
                        DIV {division.number}
                      </span>

                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-400/25 bg-blue-500/10 text-blue-300">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-lg font-semibold text-white">
                      {division.name}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                      {division.shortIntro}
                    </p>

                    <div className="mt-5 flex items-center gap-1.5 font-mono text-xs font-medium tracking-wider text-blue-400 uppercase">
                      <span>Explore division</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Accessible Native Dialog Modal */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="division-modal-title"
        onClose={handleClose}
        onPointerDown={(e) => {
          if (dialogRef.current) {
            pressedOutsideRef.current = isPointerOutside(
              e,
              dialogRef.current
            );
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
        {selectedDivision && (
          <motion.div
            key={selectedDivision.id}
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 10 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col"
          >
            {/* Modal Banner */}
            <div className="relative h-48 w-full overflow-hidden border-b border-white/10 sm:h-56">
              <Image
                src={selectedDivision.image}
                alt={selectedDivision.imageAlt}
                fill
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1020] via-[#0A1020]/50 to-[#050711]/40" />

              <button
                type="button"
                onClick={handleClose}
                autoFocus
                aria-label="Close division modal"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-[#050711]/80 text-slate-200 backdrop-blur-md transition-colors hover:border-white/40 hover:bg-[#050711]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute right-6 bottom-5 left-6">
                <span className="font-mono text-xs tracking-[0.2em] text-blue-400 uppercase">
                  Division {selectedDivision.number}
                </span>

                <h1
                  id="division-modal-title"
                  className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl"
                >
                  {selectedDivision.name}
                </h1>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8">
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedDivision.description}
              </p>

              {/* Divisional Leadership */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <h2 className="font-mono text-xs tracking-[0.2em] text-blue-400 uppercase">
                  Divisional Leadership
                </h2>

                {selectedDivision.id === "division-08" ? (
                  /* MAGNETAR: 4 - 4 - 3 */
                  <div className="mt-5 space-y-4 sm:space-y-5">

                    {/* First 8 Members: 4 + 4 */}
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
                      {selectedDivision.members.slice(0, 8).map((member, index) => (
                        <div
                          key={`${member.position}-${index}`}
                          className="flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#050711]/80 transition-colors hover:border-blue-400/35"
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#0F172A]">
                            <Image
                              src={member.image}
                              alt={`${member.name} — ${member.position}`}
                              fill
                              className="object-cover"
                            />

                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050711]/70 via-transparent to-transparent" />
                          </div>

                          <div className="flex flex-1 flex-col justify-center p-3 text-center sm:p-4">
                            <p className="text-sm font-semibold text-white sm:text-base">
                              {member.name}
                            </p>

                            <p className="mt-1 font-mono text-[10px] leading-relaxed tracking-wider text-blue-400 uppercase sm:text-[11px]">
                              {member.position}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Last 3 Members: Centered, same size */}
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-8 sm:gap-5">
                      {selectedDivision.members.slice(8, 11).map((member, index) => (
                        <div
                          key={`${member.position}-${index + 8}`}
                          className={`col-span-1 flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#050711]/80 transition-colors hover:border-blue-400/35 sm:col-span-2 ${
                            index === 0 ? "sm:col-start-2" : ""
                          }`}
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#0F172A]">
                            <Image
                              src={member.image}
                              alt={`${member.name} — ${member.position}`}
                              fill
                              className="object-cover"
                            />

                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050711]/70 via-transparent to-transparent" />
                          </div>

                          <div className="flex flex-1 flex-col justify-center p-3 text-center sm:p-4">
                            <p className="text-sm font-semibold text-white sm:text-base">
                              {member.name}
                            </p>

                            <p className="mt-1 font-mono text-[10px] leading-relaxed tracking-wider text-blue-400 uppercase sm:text-[11px]">
                              {member.position}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* OTHER DIVISIONS: Original 3 - 2 */
                  <div className="mt-5 grid grid-cols-4 auto-rows-fr gap-4 sm:grid-cols-6 sm:gap-5">
                    {selectedDivision.members.map((member, index) => {
                      const placementClass =
                        index === 3
                          ? "col-span-2 sm:col-start-2"
                          : index === 4
                            ? "col-span-2 col-start-2 sm:col-start-4"
                            : "col-span-2";

                      return (
                        <div
                          key={member.position}
                          className={`${placementClass} flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#050711]/80 transition-colors hover:border-blue-400/35`}
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#0F172A]">
                            <Image
                              src={member.image}
                              alt={`${member.name} — ${member.position}`}
                              fill
                              className="object-cover"
                            />

                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050711]/70 via-transparent to-transparent" />
                          </div>

                          <div className="flex flex-1 flex-col justify-center p-4 text-center">
                            <p className="text-sm font-semibold text-white sm:text-base">
                              {member.name}
                            </p>

                            <p className="mt-1 font-mono text-[11px] tracking-wider text-blue-400 uppercase">
                              {member.position}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </dialog>
    </section>
  );
}
