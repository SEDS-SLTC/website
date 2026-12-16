import type { Metadata } from "next";
import { TeamShowcase } from "@/components/team/TeamShowcase";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the Advisory Panel, Current Executive Committee, and Past Executive Committee leading SEDS SLTC.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        label="Our Team"
        title="Meet Our Crew"
        description="The Advisory Panel and Executive Committee guiding SEDS SLTC's missions, divisions, research, and student community."
      />

      <TeamShowcase />
    </>
  );
}
