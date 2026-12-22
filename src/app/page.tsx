import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";
import { ComingSoonView } from "@/features/coming-soon";

export const metadata: Metadata = {
  title: {
    absolute: "SEDS SLTC — Coming Soon",
  },
  description: SITE_CONFIG.seo.description,
};

export default function HomePage() {
  return <ComingSoonView />;
}
