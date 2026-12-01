import { AboutSection } from "@/components/AboutSection";
import { DivisionsSection } from "@/components/DivisionsSection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { HeroSection } from "@/components/HeroSection";
import { JoinSection } from "@/components/JoinSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { StargazeSection } from "@/components/StargazeSection";
import { SpaceBackground } from "@/components/SpaceBackground";
import { TeamSection } from "@/components/TeamSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#050711] text-[#F8FAFC]">
      <SpaceBackground />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <DivisionsSection />
        <ProjectsSection />
        <StargazeSection />
        <TeamSection />
        <GallerySection />
        <JoinSection />
      </main>
      <Footer />
    </div>
  );
}
