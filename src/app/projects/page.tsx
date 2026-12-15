import type { Metadata } from "next";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Discover ongoing and upcoming student-led aerospace, engineering, telemetry, and space science missions at SEDS SLTC.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        label="Projects"
        title="Projects & Missions"
        description="Explore the ongoing engineering builds, research initiatives, and upcoming space science missions led by SEDS SLTC divisions."
      />

      <ProjectsShowcase />
    </>
  );
}
