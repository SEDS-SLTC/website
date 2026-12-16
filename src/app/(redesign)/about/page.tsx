import type { Metadata } from "next";
import { ABOUT_PAGE_SECTIONS } from "@/data/about";
import { AboutSections } from "@/components/about/AboutSections";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about SEDS, the SEDS SLTC chapter at Sri Lanka Technology Campus, the Padukka Ground Station, and the Radio Telescope initiative.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        title="About SEDS SLTC"
        description="Students for the Exploration and Development of Space at Sri Lanka Technology Campus — our background, mission, Ground Station, and observational infrastructure."
      >
        <nav
          aria-label="Jump to section"
          className="flex flex-wrap items-center gap-2"
        >
          {ABOUT_PAGE_SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#080D1A]/75 px-3.5 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#7DD3FC]/45 hover:bg-[#0B1224] hover:text-[#F4F7FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
            >
              <span className="font-mono text-[11px] tabular-nums text-[#7DD3FC]">
                {section.number}
              </span>
              <span>{section.title}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      <AboutSections />
    </>
  );
}
