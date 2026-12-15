import type { Metadata } from "next";
import { GalleryShowcase } from "@/components/gallery/GalleryShowcase";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse curated photography collections from SEDS SLTC observations, engineering workshops, outreach sessions, and community gatherings.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        label="Gallery"
        title="Moments & Milestones"
        description="Curated collections capturing SEDS SLTC observation nights, engineering workshops, and community gatherings."
      />

      <GalleryShowcase />
    </>
  );
}
