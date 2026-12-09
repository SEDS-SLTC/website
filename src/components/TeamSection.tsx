"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CURRENT_EXCOM,
  PAST_EXCOM,
  type ExComGroup,
  type TeamMember,
} from "@/data/team";
import { SectionHeader } from "@/components/ui/SectionHeader";

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="group flex w-[calc(50%-0.5rem)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#080D1A]/85 transition-all duration-300 hover:border-[#7DD3FC]/35 hover:bg-[#0B1224] sm:w-[calc(33.333%-0.75rem)] md:w-[calc(25%-0.95rem)] lg:w-[calc(25%-1.125rem)]">
      <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-white/10 bg-[#050914]">
        <Image
          src={member.image}
          alt={`${member.name} — ${member.position}`}
          fill
          sizes="(max-width: 640px) 46vw, (max-width: 768px) 30vw, 22vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D1A]/85 via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col justify-start p-4 text-center">
        <h3 className="font-heading text-sm leading-snug font-semibold text-[#F4F7FB] sm:text-[15px]">
          {member.name}
        </h3>
        <p className="mt-1.5 font-mono text-[11px] leading-snug tracking-wider text-[#7DD3FC] uppercase">
          {member.position}
        </p>
      </div>
    </article>
  );
}

function MemberGrid({ members }: { members: TeamMember[] }) {
  return (
    <div className="flex flex-wrap justify-center gap-4 lg:gap-5">
      {members.map((member) => (
        <MemberCard key={member.id} member={member} />
      ))}
    </div>
  );
}

const panelSlideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 40 : -40,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction > 0 ? -40 : 40,
    opacity: 0,
  }),
};

function ExComPanels({
  members,
  termKey,
}: {
  members: TeamMember[];
  termKey: "current" | "past";
}) {
  const [activePanel, setActivePanel] =
    useState<ExComGroup>("director-board");
  const prefersReducedMotion = useReducedMotion();

  const directorBoard = members.filter((m) => m.group === "director-board");
  const staff = members.filter((m) => m.group === "staff");
  const direction = activePanel === "staff" ? 1 : -1;

  const groups: { id: ExComGroup; label: string; count: number }[] = [
    { id: "director-board", label: "Director Board", count: directorBoard.length },
    { id: "staff", label: "Staff", count: staff.length },
  ];

  return (
    <div>
      {/* Stable Secondary Group Switcher */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
        <div
          role="tablist"
          aria-label="Executive Committee groups"
          className="flex items-center gap-6 sm:gap-8"
        >
          {groups.map((group) => {
            const isSelected = activePanel === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActivePanel(group.id)}
                className={`relative pb-4 font-heading text-base font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC] sm:text-lg ${
                  isSelected
                    ? "text-[#F4F7FB]"
                    : "text-[#9FB0C8] hover:text-[#F4F7FB]"
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <span>{group.label}</span>
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-[11px] tabular-nums ${
                      isSelected
                        ? "border-[#7DD3FC]/40 bg-[#4F9CF9]/15 text-[#7DD3FC]"
                        : "border-white/10 bg-white/[0.03] text-[#9FB0C8]"
                    }`}
                  >
                    {String(group.count).padStart(2, "0")}
                  </span>
                </span>

                {isSelected && (
                  <motion.span
                    layoutId={`excom-group-underline-${termKey}`}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 34 }
                    }
                    className="absolute right-0 -bottom-px left-0 h-[2px] bg-[#7DD3FC]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <p className="hidden pb-4 font-mono text-[11px] tracking-[0.18em] text-[#9FB0C8] uppercase tabular-nums sm:block">
          {members.length} Total Members
        </p>
      </div>

      {/* Sliding Panel Container */}
      <div className="overflow-hidden py-1">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          {activePanel === "director-board" ? (
            <motion.div
              key="director-board"
              custom={direction}
              variants={prefersReducedMotion ? undefined : panelSlideVariants}
              initial={prefersReducedMotion ? { opacity: 0 } : "enter"}
              animate={prefersReducedMotion ? { opacity: 1 } : "center"}
              exit={prefersReducedMotion ? { opacity: 0 } : "exit"}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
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
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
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

  const terms: { id: "current" | "past"; label: string }[] = [
    { id: "current", label: "Current ExCom" },
    { id: "past", label: "Past ExCom" },
  ];

  return (
    <section
      id="team"
      className="relative z-10 border-t border-white/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          label="EXECUTIVE COMMITTEE"
          title="Meet Our Crew"
          action={
            <div
              role="tablist"
              aria-label="Executive Committee term"
              className="inline-flex rounded-xl border border-white/12 bg-[#080D1A] p-1"
            >
              {terms.map((term) => {
                const isSelected = view === term.id;
                return (
                  <button
                    key={term.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setView(term.id)}
                    className={`relative rounded-lg px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] sm:text-sm ${
                      isSelected
                        ? "text-[#03050B]"
                        : "text-[#9FB0C8] hover:text-[#F4F7FB]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="team-term-tab"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 400, damping: 34 }
                        }
                        className="absolute inset-0 rounded-lg bg-[#F4F7FB]"
                      />
                    )}
                    <span className="relative z-10">{term.label}</span>
                  </button>
                );
              })}
            </div>
          }
        />

        {/* ExCom Panels */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            {view === "current" ? (
              <motion.div
                key="current-excom"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                }
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <ExComPanels members={CURRENT_EXCOM} termKey="current" />
              </motion.div>
            ) : (
              <motion.div
                key="past-excom"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                }
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <ExComPanels members={PAST_EXCOM} termKey="past" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
