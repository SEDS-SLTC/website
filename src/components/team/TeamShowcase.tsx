"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ADVISORY_PANEL,
  CURRENT_EXCOM,
  PAST_EXCOM,
  type TeamMember,
  type TeamMemberBase,
} from "@/data/team";
import { MemberGrid } from "@/components/team/MemberCard";
import { Reveal } from "@/components/ui/Reveal";

type ExComTerm = "current" | "past";

function AdvisoryPanelSubsection({ members }: { members: TeamMemberBase[] }) {
  return (
    <Reveal>
      <div className="text-center">
        <div className="inline-flex items-center gap-2.5">
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-[#F4F7FB] sm:text-3xl">
            Advisory Panel
          </h2>
          <span className="rounded-md border border-[#7DD3FC]/35 bg-[#4F9CF9]/12 px-2 py-0.5 font-mono text-[11px] tabular-nums text-[#7DD3FC]">
            {String(members.length).padStart(2, "0")}
          </span>
        </div>
        <div
          aria-hidden="true"
          className="mx-auto mt-3 h-px w-16 bg-gradient-to-r from-transparent via-[#7DD3FC]/55 to-transparent"
        />
      </div>

      <div className="mt-9">
        <MemberGrid
          members={members}
          rows={[2, 3]}
          headingLevel="h3"
          keyPrefix="advisory"
        />
      </div>
    </Reveal>
  );
}

function ExComGroupSection({
  title,
  members,
  keyPrefix,
}: {
  title: string;
  members: TeamMember[];
  keyPrefix: string;
}) {
  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="inline-flex items-center gap-2.5">
          <h3 className="font-heading text-lg font-semibold tracking-wide text-[#F4F7FB] uppercase sm:text-xl">
            {title}
          </h3>
          <span className="rounded-md border border-[#7DD3FC]/35 bg-[#4F9CF9]/12 px-2 py-0.5 font-mono text-[11px] tabular-nums text-[#7DD3FC]">
            {String(members.length).padStart(2, "0")}
          </span>
        </div>

        <span className="font-mono text-[11px] tracking-[0.18em] text-[#9FB0C8] uppercase tabular-nums">
          {members.length} {members.length === 1 ? "Member" : "Members"}
        </span>
      </div>

      <MemberGrid
        members={members}
        headingLevel="h4"
        keyPrefix={keyPrefix}
      />
    </div>
  );
}

function ExComStackedGroups({
  members,
  termKey,
}: {
  members: TeamMember[];
  termKey: ExComTerm;
}) {
  const directorBoard = members.filter((m) => m.group === "director-board");
  const staff = members.filter((m) => m.group === "staff");

  return (
    <div className="space-y-14 sm:space-y-16">
      <ExComGroupSection
        title="Director Board"
        members={directorBoard}
        keyPrefix={`${termKey}-director`}
      />
      <ExComGroupSection
        title="Staff"
        members={staff}
        keyPrefix={`${termKey}-staff`}
      />
    </div>
  );
}

export function TeamShowcase() {
  const [view, setView] = useState<ExComTerm>("current");
  const prefersReducedMotion = useReducedMotion();

  const terms: { id: ExComTerm; label: string }[] = [
    { id: "current", label: "Current ExCom" },
    { id: "past", label: "Past ExCom" },
  ];

  return (
    <section
      aria-label="SEDS SLTC Crew"
      className="relative z-10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Advisory Panel (Always Visible: 2 + 3 Centered Rows) */}
        <AdvisoryPanelSubsection members={ADVISORY_PANEL} />

        {/* Executive Committee Subsection */}
        <div className="mt-16 border-t border-white/[0.08] pt-14 sm:mt-20 sm:pt-16">
          <Reveal>
            <div className="flex flex-col items-center text-center">
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-[#F4F7FB] sm:text-3xl">
                Executive Committee
              </h2>
              <div
                aria-hidden="true"
                className="mx-auto mt-3 h-px w-16 bg-gradient-to-r from-transparent via-[#7DD3FC]/55 to-transparent"
              />

              {/* Current / Past ExCom Switch */}
              <div
                role="tablist"
                aria-label="Executive Committee term"
                className="mt-7 inline-flex rounded-xl border border-white/12 bg-[#080D1A] p-1"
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
                      className={`relative rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] sm:text-sm ${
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
            </div>
          </Reveal>

          {/* Stacked Director Board + Staff Panels */}
          <div className="mt-12">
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
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ExComStackedGroups
                    members={CURRENT_EXCOM}
                    termKey="current"
                  />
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
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ExComStackedGroups members={PAST_EXCOM} termKey="past" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
