"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { GALLERY_COLLECTIONS, type GalleryCollection } from "@/data/events";
import { Reveal } from "./Reveal";

export function GallerySection() {
  const [activeCollection, setActiveCollection] =
    useState<GalleryCollection | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedOutsideRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeCollection) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeCollection]);

  useEffect(() => {
    if (!activeCollection) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveImageIdx((prev) =>
          (prev + 1) % activeCollection.images.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveImageIdx((prev) =>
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

  const handleClose = () => {
    setActiveCollection(null);
  };

  const isPointerOutside = (
    e: React.PointerEvent<HTMLDialogElement>,
    dialog: HTMLDialogElement
  ) => {
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const currentImage = activeCollection?.images[activeImageIdx];

  return (
    <section
      id="gallery"
      className="relative z-10 border-t border-white/5 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.22em] text-blue-400 uppercase">
              06 / EVENT GALLERY
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Moments &amp; Milestones
            </h2>
            <p className="mt-4 text-base text-slate-400 sm:text-lg">
              Browse curated collections from our observations, workshops, and
              community gatherings.
            </p>
          </div>
        </Reveal>

        {/* Continuous right-to-left looping event gallery */}
        <div
          className="relative mt-12 overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          {/* Soft edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#050711] to-transparent sm:w-16" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#050711] to-transparent sm:w-16" />

          <motion.div
            className="flex w-max gap-6 py-2"
            animate={
              prefersReducedMotion || isPaused
                ? undefined
                : { x: ["0%", "-50%"] }
            }
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 28,
                ease: "linear",
              },
            }}
          >
            {[...GALLERY_COLLECTIONS, ...GALLERY_COLLECTIONS].map(
              (collection, idx) => {
                const displayIndex = idx % GALLERY_COLLECTIONS.length;
                const isDuplicate = idx >= GALLERY_COLLECTIONS.length;
                return (
                  <button
                    key={`${collection.id}-${idx}`}
                    type="button"
                    tabIndex={isDuplicate ? -1 : 0}
                    aria-hidden={isDuplicate ? true : undefined}
                    onClick={() => openCollection(collection)}
                    className="group flex w-[82vw] shrink-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0A1020]/85 text-left transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-[0_12px_40px_rgba(37,99,235,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:w-[380px] lg:w-[420px]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#050814]">
                      <Image
                        src={collection.coverImage}
                        alt={collection.coverAlt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1020] via-transparent to-transparent" />
                      <span className="absolute top-4 left-4 rounded-md border border-white/15 bg-[#050711]/75 px-2.5 py-1 font-mono text-[11px] tracking-wider text-slate-300 backdrop-blur-md">
                        {String(displayIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="absolute right-4 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#050711]/80 px-2.5 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
                        <Images className="h-3.5 w-3.5 text-blue-400" />
                        {collection.images.length}{" "}
                        {collection.images.length === 1 ? "photo" : "photos"}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        {collection.dateOrYear && (
                          <span className="font-mono text-xs tracking-wider text-blue-400 uppercase">
                            {collection.dateOrYear}
                          </span>
                        )}
                        <h3 className="mt-1.5 font-heading text-xl font-semibold text-white">
                          {collection.eventName}
                        </h3>
                        {collection.description && (
                          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                            {collection.description}
                          </p>
                        )}
                      </div>

                      <div className="mt-5 flex items-center gap-1.5 font-mono text-xs font-medium tracking-wider text-blue-400 uppercase">
                        <span>Open collection</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </button>
                );
              }
            )}
          </motion.div>
        </div>
      </div>

      {/* Gallery Viewer Native <dialog> */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="gallery-modal-title"
        onClose={handleClose}
        onPointerDown={(e) => {
          if (dialogRef.current) {
            pressedOutsideRef.current = isPointerOutside(e, dialogRef.current);
          }
        }}
        onPointerUp={(e) => {
          if (
            pressedOutsideRef.current &&
            dialogRef.current &&
            isPointerOutside(e, dialogRef.current)
          ) {
            handleClose();
          }
          pressedOutsideRef.current = false;
        }}
        className="m-auto max-h-[92vh] w-[min(95vw,64rem)] overflow-y-auto rounded-2xl border border-white/15 bg-[#0A1020] p-0 text-slate-100 shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
      >
        {activeCollection && (
          <motion.div
            key={activeCollection.id}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col p-4 sm:p-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                {activeCollection.dateOrYear && (
                  <span className="font-mono text-xs tracking-wider text-blue-400 uppercase">
                    {activeCollection.dateOrYear}
                  </span>
                )}
                <h1
                  id="gallery-modal-title"
                  className="mt-0.5 font-heading text-xl font-bold text-white sm:text-2xl"
                >
                  {activeCollection.eventName}
                </h1>
              </div>

              <button
                type="button"
                onClick={handleClose}
                autoFocus
                aria-label="Close gallery viewer"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#050711] text-slate-200 transition-colors hover:border-white/35"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Active Enlarged Image */}
            {currentImage && (
              <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#050711]">
                <Image
                  src={currentImage.src}
                  alt={currentImage.alt}
                  fill
                  className="object-contain"
                />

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
                      className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#050711]/80 text-white backdrop-blur-md transition-colors hover:bg-[#050711]"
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
                      className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#050711]/80 text-white backdrop-blur-md transition-colors hover:bg-[#050711]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Caption & Counter */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>{currentImage?.caption ?? currentImage?.alt}</span>
              <span className="font-mono">
                {activeImageIdx + 1} / {activeCollection.images.length}
              </span>
            </div>

            {/* Thumbnail Strip */}
            {activeCollection.images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-2.5 sm:grid-cols-6">
                {activeCollection.images.map((img, idx) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`relative aspect-[16/10] overflow-hidden rounded-lg border transition-all ${
                      idx === activeImageIdx
                        ? "border-blue-400 ring-2 ring-blue-400/40"
                        : "border-white/10 opacity-60 hover:opacity-100"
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
          </motion.div>
        )}
      </dialog>
    </section>
  );
}
