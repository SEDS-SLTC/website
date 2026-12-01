
"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  CURRENT_EXCOM,
  PAST_EXCOM,
  type ExComGroup,
  type TeamMember,
} from "@/data/team";
import { Reveal } from "./Reveal";

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0A1020]/85 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/35 hover:shadow-[0_12px_36px_rgba(37,99,235,0.14)]">
      <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-white/10 bg-[#070B18]">
        <Image
          src={member.image}
          alt={`${member.name} — ${member.position}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1020]/75 via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col justify-start p-3.5 text-center sm:p-4">
        <h3 className="font-heading text-sm font-semibold text-white sm:text-base">
          {member.name}
        </h3>
        <p className="mt-1 font-mono text-[11px] leading-snug tracking-wider text-blue-400 uppercase">
          {member.position}
        </p>
      </div>
    </article>
  );
}

function MemberGrid({ members }: { members: TeamMember[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-5">
      {members.map((member) => (
        <MemberCard key={member.id} member={member} />
      ))}
    </div>
  );
}

const panelSlideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 56 : -56,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction > 0 ? -56 : 56,
    opacity: 0,
  }),
};

function ExComPanels({ members }: { members: TeamMember[] }) {
  const [activePanel, setActivePanel] =
    useState<ExComGroup>("director-board");
  const prefersReducedMotion = useReducedMotion();

  const directorBoard = members.filter(
    (m) => m.group === "director-board"
  );
  const staff = members.filter((m) => m.group === "staff");
  const direction = activePanel === "staff" ? 1 : -1;

  return (
    <div>
      {/* Panel Header & Navigation */}
      <div className="mb-8 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
        {activePanel === "staff" ? (
          <button
            type="button"
            onClick={() => setActivePanel("director-board")}
            aria-label="Switch to Director Board"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0A1020] px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white sm:text-sm"
          >
            <ChevronLeft className="h-4 w-4 text-blue-400" />
            <span>Director Board</span>
          </button>
        ) : (
          <div>
            <h3 className="font-heading text-xl font-semibold tracking-wide text-white uppercase sm:text-2xl">
              Director Board
            </h3>
            <p className="mt-0.5 font-mono text-[11px] tracking-wider text-slate-400 uppercase">
              {directorBoard.length} Members
            </p>
          </div>
        )}

        {activePanel === "director-board" ? (
          <button
            type="button"
            onClick={() => setActivePanel("staff")}
            aria-label="Switch to Staff"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0A1020] px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white sm:text-sm"
          >
            <span>Staff</span>
            <ChevronRight className="h-4 w-4 text-blue-400" />
          </button>
        ) : (
          <div className="text-right">
            <h3 className="font-heading text-xl font-semibold tracking-wide text-white uppercase sm:text-2xl">
              Staff
            </h3>
            <p className="mt-0.5 font-mono text-[11px] tracking-wider text-slate-400 uppercase">
              {staff.length} Members
            </p>
          </div>
        )}
      </div>

      {/* Sliding Panel Container */}
      <div className="overflow-hidden py-3">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          {activePanel === "director-board" ? (
            <motion.div
              key="director-board"
              custom={direction}
              variants={prefersReducedMotion ? undefined : panelSlideVariants}
              initial={prefersReducedMotion ? { opacity: 0 } : "enter"}
              animate={prefersReducedMotion ? { opacity: 1 } : "center"}
              exit={prefersReducedMotion ? { opacity: 0 } : "exit"}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <MemberGrid members={directorBoard} />
            </motion.div>
          ) : (
            <motion.div
              key="staff"
              custom={direction}
              variants={prefersReducedMotion ? undefined : panelSlideVariants}
              initial={prefersReducedMotion ? { opacity: 0 } : "enter"}
              animate={prefersReducedMotion ? { opacity: 1 } : "center"}
              exit={prefersReducedMotion ? { opacity: 0 } : "exit"}
              transition={{ duration: 0.28, ease: [0.22, 1, 0, 1] }}
            >
              <MemberGrid members={staff} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function TeamSection() {
  const [view, setView] = useState<"current" | "past">("current");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="team"
      className="relative z-10 border-t border-white/5 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] text-blue-400 uppercase">
                05 / EXECUTIVE COMMITTEE
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Meet Our Crew
              </h2>
            </div>

            {/* Current / Past ExCom Switch */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Executive Committee term"
                className="inline-flex rounded-xl border border-white/10 bg-[#0A1020] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === "current"}
                  onClick={() => setView("current")}
                  className={`rounded-lg px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                    view === "current"
                      ? "bg-blue-600 text-white shadow-[0_0_16px_rgba(59,130,246,0.3)]"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Current ExCom
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={view === "past"}
                  onClick={() => setView("past")}
                  className={`rounded-lg px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                    view === "past"
                      ? "bg-blue-600 text-white shadow-[0_0_16px_rgba(59,130,246,0.3)]"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Past ExCom
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ExCom Panels */}
        <div className="mt-14">
          <AnimatePresence mode="wait">
            {view === "current" ? (
              <motion.div
                key="current-excom"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -6 }
                }
                transition={{ duration: 0.25 }}
              >
                <ExComPanels members={CURRENT_EXCOM} />
              </motion.div>
            ) : (
              <motion.div
                key="past-excom"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -6 }
                }
                transition={{ duration: 0.25 }}
              >
                <ExComPanels members={PAST_EXCOM} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
