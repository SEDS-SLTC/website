import { AboutSection } from "@/components/AboutSection";
import { DivisionsSection } from "@/components/DivisionsSection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { HeroSection } from "@/components/HeroSection";
import { JoinSection } from "@/components/JoinSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SpaceBackground } from "@/components/SpaceBackground";
import { StargazeSection } from "@/components/StargazeSection";
import { TeamSection } from "@/components/TeamSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#03050B] text-[#F4F7FB]">
      <SpaceBackground />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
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
