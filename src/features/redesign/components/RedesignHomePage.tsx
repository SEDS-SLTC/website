import { AboutSection } from "@/components/home/AboutSection";
import { DivisionsOverviewSection } from "@/components/home/DivisionsOverviewSection";
import { HeroSection } from "@/components/home/HeroSection";
import { LatestNewsSection } from "@/components/home/LatestNewsSection";
import { StargazeSection } from "@/components/home/StargazeSection";

export function RedesignHomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <LatestNewsSection />
      <DivisionsOverviewSection />
      <StargazeSection />
    </>
  );
}

