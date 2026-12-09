"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Images,
  X,
} from "lucide-react";
import { GALLERY_COLLECTIONS, type GalleryCollection } from "@/data/events";
import { Reveal } from "@/components/Reveal";
import { ModalDialog } from "@/components/ui/ModalDialog";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface CollectionTileProps {
  collection: GalleryCollection;
  index: number;
  featured?: boolean;
  onOpen: (collection: GalleryCollection) => void;
}

function CollectionTile({
  collection,
  index,
  featured = false,
  onOpen,
}: CollectionTileProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(collection)}
      className={`group relative flex w-full flex-col justify-end overflow-hidden rounded-2xl border border-white/12 bg-[#080D1A] text-left transition-all duration-300 hover:border-[#7DD3FC]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] ${
        featured
          ? "min-h-[340px] sm:min-h-[400px] lg:h-full lg:min-h-[480px]"
          : "min-h-[240px] sm:min-h-[250px] lg:min-h-[230px]"
      }`}
    >
      {/* Full-bleed Cover Photography */}
      <Image
        src={collection.coverImage}
        alt={collection.coverAlt}
        fill
        sizes={
          featured
            ? "(max-width: 1024px) 100vw, 58vw"
            : "(max-width: 1024px) 100vw, 40vw"
        }
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />

      {/* Atmospheric Readability Scrims */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050B]/95 via-[#03050B]/50 to-[#03050B]/15 transition-opacity duration-300 group-hover:opacity-90" />

      {/* Top Metadata Badges */}
      <div className="absolute top-4 right-4 left-4 z-10 flex items-center justify-between gap-2">
        <span className="rounded-md border border-white/15 bg-[#03050B]/75 px-2.5 py-1 font-mono text-[11px] tracking-[0.16em] text-[#CBD5E1] tabular-nums backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#03050B]/75 px-2.5 py-1 font-mono text-[11px] text-[#F4F7FB] tabular-nums backdrop-blur-md">
          <Images className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
          {collection.images.length}{" "}
          {collection.images.length === 1 ? "photo" : "photos"}
        </span>
      </div>

      {/* Bottom Integrated Caption */}
      <div className="relative z-10 p-5 sm:p-6">
        {collection.dateOrYear && (
          <span className="font-mono text-[11px] tracking-[0.18em] text-[#7DD3FC] uppercase">
            {collection.dateOrYear}
          </span>
        )}

        <h3
          className={`mt-1.5 font-heading font-semibold text-[#F4F7FB] ${
            featured ? "text-xl sm:text-2xl lg:text-[1.65rem]" : "text-lg sm:text-xl"
          }`}
        >
          {collection.eventName}
        </h3>

        {collection.description && (
          <p
            className={`mt-2 text-sm leading-relaxed text-[#CBD5E1] ${
              featured ? "max-w-lg" : "line-clamp-2"
            }`}
          >
            {collection.description}
          </p>
        )}

        <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.15em] text-[#7DD3FC] uppercase transition-colors group-hover:text-white">
          <span>Open collection</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </button>
  );
}

export function GallerySection() {
  const [activeCollection, setActiveCollection] =
    useState<GalleryCollection | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!activeCollection) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveImageIdx(
          (prev) => (prev + 1) % activeCollection.images.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveImageIdx(
          (prev) =>
            (prev - 1 + activeCollection.images.length) %
            activeCollection.images.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCollection]);

  const openCollection = (collection: GalleryCollection) => {
    setActiveCollection(collection);
    setActiveImageIdx(0);
  };

  const currentImage = activeCollection?.images[activeImageIdx];
  const isCuratedTrio = GALLERY_COLLECTIONS.length === 3;

  return (
    <section
      id="gallery"
      className="relative z-10 border-t border-white/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          label="EVENT GALLERY"
          title="Moments & Milestones"
          description="Browse curated collections from our observations, workshops, and community gatherings."
        />

        {/* Editorial Visual Archive */}
        <Reveal delay={0.08} className="mt-12">
          {isCuratedTrio ? (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <CollectionTile
                  collection={GALLERY_COLLECTIONS[0]}
                  index={0}
                  featured
                  onOpen={openCollection}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                {GALLERY_COLLECTIONS.slice(1).map((collection, idx) => (
                  <CollectionTile
                    key={collection.id}
                    collection={collection}
                    index={idx + 1}
                    onOpen={openCollection}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {GALLERY_COLLECTIONS.map((collection, idx) => (
                <CollectionTile
                  key={collection.id}
                  collection={collection}
                  index={idx}
                  onOpen={openCollection}
                />
              ))}
            </div>
          )}
        </Reveal>
      </div>

      {/* Unified Darkroom Lightbox Modal */}
      <ModalDialog
        isOpen={activeCollection !== null}
        onClose={() => setActiveCollection(null)}
        ariaLabelledBy="gallery-modal-title"
        contentKey={activeCollection?.id ?? "gallery-modal"}
        maxWidthClass="w-[min(95vw,64rem)]"
      >
        {activeCollection && (
          <div className="flex flex-col p-5 sm:p-7">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                {activeCollection.dateOrYear && (
                  <span className="font-mono text-xs tracking-[0.18em] text-[#7DD3FC] uppercase">
                    {activeCollection.dateOrYear}
                  </span>
                )}
                <h2
                  id="gallery-modal-title"
                  className="mt-0.5 font-heading text-xl font-bold text-[#F4F7FB] sm:text-2xl"
                >
                  {activeCollection.eventName}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveCollection(null)}
                autoFocus
                aria-label="Close gallery viewer"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#03050B] text-[#F4F7FB] transition-colors hover:border-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Active Enlarged Image Stage */}
            {currentImage && (
              <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#03050B]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentImage.id}
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={currentImage.src}
                      alt={currentImage.alt}
                      fill
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>

                {activeCollection.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx(
                          (prev) =>
                            (prev - 1 + activeCollection.images.length) %
                            activeCollection.images.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute top-1/2 left-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#03050B]/80 text-[#F4F7FB] backdrop-blur-md transition-colors hover:border-[#7DD3FC]/60 hover:bg-[#03050B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx(
                          (prev) => (prev + 1) % activeCollection.images.length
                        )
                      }
                      aria-label="Next image"
                      className="absolute top-1/2 right-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#03050B]/80 text-[#F4F7FB] backdrop-blur-md transition-colors hover:border-[#7DD3FC]/60 hover:bg-[#03050B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Caption & Counter */}
            <div
              aria-live="polite"
              className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#CBD5E1] sm:text-sm"
            >
              <span>{currentImage?.caption ?? currentImage?.alt}</span>
              <span className="font-mono text-xs tabular-nums text-[#9FB0C8]">
                {String(activeImageIdx + 1).padStart(2, "0")} /{" "}
                {String(activeCollection.images.length).padStart(2, "0")}
              </span>
            </div>

            {/* Scrollable Thumbnail Filmstrip */}
            {activeCollection.images.length > 1 && (
              <div className="no-scrollbar mt-4 flex gap-2.5 overflow-x-auto pb-1">
                {activeCollection.images.map((img, idx) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    aria-current={idx === activeImageIdx ? "true" : undefined}
                    className={`relative aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-lg border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] sm:w-28 ${
                      idx === activeImageIdx
                        ? "border-[#7DD3FC] ring-1 ring-[#7DD3FC]/50"
                        : "border-white/10 opacity-55 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </ModalDialog>
    </section>
  );
}
