import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { JoinSection } from "@/components/layout/JoinSection";
import { Navbar } from "@/components/layout/Navbar";
import { SpaceBackground } from "@/components/layout/SpaceBackground";
import { ScrollToHash } from "@/components/ui/ScrollToHash";

export interface RedesignShellProps {
  children: ReactNode;
}

export function RedesignShell({ children }: RedesignShellProps) {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#03050B] text-[#F4F7FB]">
      <SpaceBackground />
      <ScrollToHash />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <JoinSection />
      <Footer />
    </div>
  );
}

