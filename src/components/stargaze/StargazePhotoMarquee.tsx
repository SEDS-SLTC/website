"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import type { StargazePhoto } from "@/data/events";
import { Reveal } from "@/components/ui/Reveal";

export interface StargazePhotoMarqueeProps {
  photos: StargazePhoto[];
}

function PhotoFrame({
  photo,
  isDuplicate = false,
}: {
  photo: StargazePhoto;
  isDuplicate?: boolean;
}) {
  return (
    <figure
      aria-hidden={isDuplicate || undefined}
      className="group relative w-[280px] shrink-0 overflow-hidden rounded-2xl bg-[#080D1A] sm:w-[340px] lg:w-[400px]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={photo.src}
          alt={isDuplicate ? "" : photo.alt}
          fill
          sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 400px"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050B]/80 via-transparent to-transparent" />
      </div>

      {photo.caption && (
        <figcaption className="pointer-events-none absolute right-4 bottom-3.5 left-4 font-mono text-[11px] tracking-[0.14em] text-[#CBD5E1] uppercase">
          {photo.caption}
        </figcaption>
      )}
    </figure>
  );
}

export function StargazePhotoMarquee({ photos }: StargazePhotoMarqueeProps) {
  const [isTouchPaused, setIsTouchPaused] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);

  if (photos.length === 0) return null;

  const isPaused = isTouchPaused || isManuallyPaused;

  return (
    <section
      aria-label="Past STARGAZE Events Photo Showcase"
      className="relative z-10 border-t border-white/[0.08] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.22em] uppercase">
                <span className="tabular-nums text-[#E6B86A]">03</span>
                <span
                  aria-hidden="true"
                  className="h-px w-7 bg-gradient-to-r from-[#E6B86A]/75 to-transparent"
                />
                <span className="text-[#9FB0C8]">PAST EVENTS</span>
              </div>

              <h2 className="mt-3.5 font-heading text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-[#F4F7FB] sm:text-4xl">
                Past STARGAZE Moments
              </h2>

              <p className="mt-3.5 text-[15px] leading-[1.7] text-[#9FB0C8] sm:text-base">
                Highlights and memories captured across previous STARGAZE
                nights. Hover or tap to pause.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsManuallyPaused((prev) => !prev)}
              aria-label={
                isManuallyPaused
                  ? "Resume photo showcase motion"
                  : "Pause photo showcase motion"
              }
              aria-pressed={isManuallyPaused}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#080D1A] px-3.5 py-2 font-mono text-[11px] tracking-[0.16em] text-[#CBD5E1] uppercase transition-colors hover:border-[#E6B86A]/50 hover:text-[#F4F7FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B86A]"
            >
              {isManuallyPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#E6B86A]" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#E6B86A]" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </Reveal>
      </div>

      {/* Continuous Seamless Right-to-Left Photo Marquee */}
      <div
        className="stargaze-marquee-viewport relative mt-12 overflow-hidden motion-reduce:overflow-x-auto"
        onTouchStart={() => setIsTouchPaused(true)}
        onTouchEnd={() => setIsTouchPaused(false)}
        onTouchCancel={() => setIsTouchPaused(false)}
      >
        {/* Subtle Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#03050B] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#03050B] to-transparent sm:w-20"
        />

        <div
          data-paused={isPaused ? "true" : "false"}
          className="stargaze-marquee-track flex w-max"
        >
          {/* Primary Photo Group */}
          <div className="flex shrink-0 gap-5 pr-5">
            {photos.map((photo) => (
              <PhotoFrame key={photo.id} photo={photo} />
            ))}
          </div>

          {/* Seamless Cloned Loop Group (hidden under reduced motion) */}
          <div
            aria-hidden="true"
            className="flex shrink-0 gap-5 pr-5 motion-reduce:hidden"
          >
            {photos.map((photo) => (
              <PhotoFrame
                key={`${photo.id}-loop`}
                photo={photo}
                isDuplicate
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
