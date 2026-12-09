"use client";

import { useState } from "react";
import Image from "next/image";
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
  type DivisionMember,
} from "@/data/divisions";
import { Reveal } from "@/components/Reveal";
import { ModalDialog } from "@/components/ui/ModalDialog";
import { SectionHeader } from "@/components/ui/SectionHeader";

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

function DivisionMemberCard({
  member,
  className = "",
}: {
  member: DivisionMember;
  className?: string;
}) {
  return (
    <div
      className={`flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#050914] transition-colors hover:border-[#7DD3FC]/35 ${className}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#0A1122]">
        <Image
          src={member.image}
          alt={`${member.name} — ${member.position}`}
          fill
          className="object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914]/75 via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col justify-center p-3.5 text-center sm:p-4">
        <p className="text-sm font-semibold text-[#F4F7FB] sm:text-[15px]">
          {member.name}
        </p>
        <p className="mt-1 font-mono text-[11px] leading-snug tracking-wider text-[#7DD3FC] uppercase">
          {member.position}
        </p>
      </div>
    </div>
  );
}

export function DivisionsSection() {
  const [selectedDivision, setSelectedDivision] = useState<Division | null>(
    null
  );

  return (
    <section
      id="divisions"
      className="relative z-10 border-t border-white/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          label="DIVISIONS"
          title="Our Eight Divisions"
          description="Explore the specialized divisions driving research, engineering, outreach, and student collaboration across SEDS SLTC."
        />

        {/* Architectural 8-Cell Technical Matrix */}
        <Reveal delay={0.08} className="mt-12">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/[0.09] sm:grid-cols-2 lg:grid-cols-4">
            {DIVISIONS.map((division) => {
              const Icon = ICON_MAP[division.icon];
              const isMagnetar = division.id === "division-08";

              return (
                <button
                  key={division.id}
                  type="button"
                  onClick={() => setSelectedDivision(division)}
                  className="group relative flex min-h-[268px] w-full flex-col justify-between overflow-hidden bg-[#060A15] p-6 text-left transition-colors duration-300 hover:bg-[#0A1123] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#7DD3FC]"
                >
                  {/* Top Illumination Bar */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 right-0 left-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                      isMagnetar
                        ? "bg-gradient-to-r from-[#E6B86A] via-[#7DD3FC] to-transparent"
                        : "bg-gradient-to-r from-[#4F9CF9] via-[#7DD3FC] to-transparent"
                    }`}
                  />

                  {/* Subtle Division Artwork Wash on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.06] transition-opacity duration-500 group-hover:opacity-[0.16]"
                  >
                    <Image
                      src={division.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Tile Header: Index + Orbital Icon Ring */}
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs tracking-[0.18em] text-[#9FB0C8] uppercase tabular-nums transition-colors group-hover:text-[#F4F7FB]">
                      DIV {division.number}
                    </span>

                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                        isMagnetar
                          ? "border-[#E6B86A]/30 bg-[#E6B86A]/10 text-[#E6B86A] group-hover:border-[#E6B86A]/60"
                          : "border-white/15 bg-white/[0.03] text-[#7DD3FC] group-hover:border-[#7DD3FC]/50 group-hover:bg-[#4F9CF9]/12"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Tile Body */}
                  <div className="relative z-10 mt-7 flex-1">
                    <h3 className="font-heading text-lg leading-snug font-semibold text-[#F4F7FB] transition-colors group-hover:text-white">
                      {division.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.65] text-[#9FB0C8]">
                      {division.shortIntro}
                    </p>
                  </div>

                  {/* Tile Footer */}
                  <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#9FB0C8] uppercase tabular-nums">
                      {division.members.length} Roles
                    </span>

                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.14em] text-[#7DD3FC] uppercase transition-colors group-hover:text-white">
                      <span>Explore</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* Unified Accessible Division Dossier Modal */}
      <ModalDialog
        isOpen={selectedDivision !== null}
        onClose={() => setSelectedDivision(null)}
        ariaLabelledBy="division-modal-title"
        contentKey={selectedDivision?.id ?? "division-modal"}
        maxWidthClass="w-[min(94vw,60rem)]"
      >
        {selectedDivision && (
          <div className="flex flex-col">
            {/* Modal Banner */}
            <div className="relative h-48 w-full overflow-hidden border-b border-white/10 bg-[#050814] sm:h-56">
              <Image
                src={selectedDivision.image}
                alt={selectedDivision.imageAlt}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/55 to-[#03050B]/40" />

              <button
                type="button"
                onClick={() => setSelectedDivision(null)}
                autoFocus
                aria-label="Close division modal"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-[#03050B]/80 text-[#F4F7FB] backdrop-blur-md transition-colors hover:border-white/40 hover:bg-[#03050B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute right-6 bottom-5 left-6">
                <span className="font-mono text-xs tracking-[0.2em] text-[#7DD3FC] uppercase tabular-nums">
                  Division {selectedDivision.number}
                </span>

                <h2
                  id="division-modal-title"
                  className="mt-1 font-heading text-2xl font-bold text-[#F4F7FB] sm:text-3xl"
                >
                  {selectedDivision.name}
                </h2>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8">
              <p className="max-w-3xl text-[15px] leading-[1.75] text-[#CBD5E1] sm:text-base">
                {selectedDivision.description}
              </p>

              {/* Divisional Leadership */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-mono text-xs tracking-[0.2em] text-[#7DD3FC] uppercase">
                    Divisional Leadership
                  </h3>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#9FB0C8] uppercase tabular-nums">
                    {selectedDivision.members.length} Positions
                  </span>
                </div>

                {selectedDivision.id === "division-08" ? (
                  /* MAGNETAR: Preserved 4 - 4 - 3 structure */
                  <div className="mt-5 space-y-4 sm:space-y-5">
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
                      {selectedDivision.members
                        .slice(0, 8)
                        .map((member, index) => (
                          <DivisionMemberCard
                            key={`${member.position}-${index}`}
                            member={member}
                          />
                        ))}
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-8 sm:gap-5">
                      {selectedDivision.members
                        .slice(8, 11)
                        .map((member, index) => (
                          <DivisionMemberCard
                            key={`${member.position}-${index + 8}`}
                            member={member}
                            className={`col-span-1 sm:col-span-2 ${
                              index === 0 ? "sm:col-start-2" : ""
                            }`}
                          />
                        ))}
                    </div>
                  </div>
                ) : (
                  /* OTHER DIVISIONS: Preserved 3 - 2 structure */
                  <div className="mt-5 grid auto-rows-fr grid-cols-4 gap-4 sm:grid-cols-6 sm:gap-5">
                    {selectedDivision.members.map((member, index) => {
                      const placementClass =
                        index === 3
                          ? "col-span-2 sm:col-start-2"
                          : index === 4
                            ? "col-span-2 col-start-2 sm:col-start-4"
                            : "col-span-2";

                      return (
                        <DivisionMemberCard
                          key={member.position}
                          member={member}
                          className={placementClass}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </ModalDialog>
    </section>
  );
}
