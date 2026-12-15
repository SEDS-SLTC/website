import Image from "next/image";
import { DIVISIONS } from "@/data/divisions";
import { DIVISION_ICONS } from "@/components/divisions/divisionIcons";
import { MemberGrid } from "@/components/team/MemberCard";
import { Reveal } from "@/components/ui/Reveal";

function formatDivisionHeading(name: string): string {
  const trimmed = name.trim();
  return /\bdivision$/i.test(trimmed) ? trimmed : `${trimmed} Division`;
}

export function DivisionsDirectory() {
  return (
    <div className="relative z-10">
      {DIVISIONS.map((division, idx) => {
        const Icon = DIVISION_ICONS[division.icon];
        const isReversed = idx % 2 === 1;
        const isMagnetar = division.slug === "magnetar";
        const memberRows =
          division.memberRows ??
          (division.members.length === 5 ? [3, 2] : undefined);

        return (
          <section
            key={division.id}
            id={division.slug}
            className="scroll-mt-24 border-t border-white/[0.08] py-16 first:border-t-0 sm:py-20 lg:py-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              {/* Division Overview — Alternating Split Layout */}
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Visual */}
                <Reveal
                  className={`lg:col-span-5 ${isReversed ? "lg:order-2" : ""}`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#080D1A] shadow-[0_22px_64px_rgba(0,0,0,0.48)]">
                    <Image
                      src={division.image}
                      alt={division.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050B]/80 via-transparent to-[#4F9CF9]/[0.06]" />

                    {/* Subtle Corner Registration Marks */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3.5 left-3.5 h-3.5 w-3.5 border-t border-l border-white/30"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 bottom-3.5 h-3.5 w-3.5 border-r border-b border-white/30"
                    />
                  </div>
                </Reveal>

                {/* Division Copy */}
                <Reveal
                  delay={0.06}
                  className={`lg:col-span-7 ${isReversed ? "lg:order-1" : ""}`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                        isMagnetar
                          ? "border-[#E6B86A]/35 bg-[#E6B86A]/10 text-[#E6B86A]"
                          : "border-[#7DD3FC]/30 bg-[#4F9CF9]/10 text-[#7DD3FC]"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <span className="font-mono text-xs tracking-[0.2em] text-[#9FB0C8] uppercase tabular-nums">
                      {division.number}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`h-px w-8 bg-gradient-to-r ${
                        isMagnetar
                          ? "from-[#E6B86A]/70 to-transparent"
                          : "from-[#7DD3FC]/70 to-transparent"
                      }`}
                    />
                  </div>

                  <h2 className="mt-4 font-heading text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-[#F4F7FB] sm:text-4xl">
                    {formatDivisionHeading(division.name)}
                  </h2>

                  <p className="mt-4 max-w-xl text-base leading-[1.7] font-medium text-[#F4F7FB]/95 sm:text-[17px]">
                    {division.shortIntro}
                  </p>

                  <p className="mt-3.5 max-w-xl text-[15px] leading-[1.76] text-[#9FB0C8] sm:text-base">
                    {division.description}
                  </p>
                </Reveal>
              </div>

              {/* Division Staff / Member Cards */}
              <Reveal delay={0.1} className="mt-12">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                  <h3 className="font-mono text-xs tracking-[0.2em] text-[#7DD3FC] uppercase">
                    {division.name} Team
                  </h3>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#9FB0C8] uppercase tabular-nums">
                    {String(division.members.length).padStart(2, "0")} Members
                  </span>
                </div>

                <MemberGrid
                  members={division.members}
                  rows={memberRows}
                  headingLevel="h4"
                  keyPrefix={division.slug}
                />
              </Reveal>
            </div>
          </section>
        );
      })}
    </div>
  );
}
