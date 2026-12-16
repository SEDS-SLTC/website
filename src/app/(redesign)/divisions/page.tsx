import type { Metadata } from "next";
import { DIVISIONS } from "@/data/divisions";
import { DivisionsDirectory } from "@/components/divisions/DivisionsDirectory";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Divisions",
  description:
    "Explore the eight specialized divisions of SEDS SLTC — Satellite and IT, Rover and Robotics, Aeronautical, Observation, Biomedical and Earth Science, Rocketry, Financial and Management, and Magnetar.",
};

export default function DivisionsPage() {
  return (
    <>
      <PageHero
        label="Divisions"
        title="Our Eight Divisions"
        description="SEDS SLTC operates through eight specialized divisions uniting students across engineering, astronomy, space science, management, and creative storytelling."
      >
        <nav
          aria-label="Jump to division"
          className="flex flex-wrap items-center gap-2"
        >
          {DIVISIONS.map((division) => (
            <a
              key={division.id}
              href={`#${division.slug}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#080D1A]/75 px-3.5 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#7DD3FC]/45 hover:bg-[#0B1224] hover:text-[#F4F7FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
            >
              <span className="font-mono text-[11px] tabular-nums text-[#7DD3FC]">
                {division.number}
              </span>
              <span>{division.name}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      <DivisionsDirectory />
    </>
  );
}
