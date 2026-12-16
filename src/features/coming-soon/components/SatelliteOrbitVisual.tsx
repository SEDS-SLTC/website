"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { COMING_SOON_CONTENT } from "@/features/coming-soon/data/comingSoon";

export function SatelliteOrbitVisual() {
  const prefersReducedMotion = useReducedMotion();
  const { assets, orbitPanel } = COMING_SOON_CONTENT;

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#080D1A]/70 p-4 shadow-[0_24px_80px_rgba(3,5,11,0.75)] backdrop-blur-md sm:p-6">
        {/* Top telemetry strip */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] tracking-[0.18em] text-[#9FB0C8] uppercase">
          <span className="flex items-center gap-2 text-[#7DD3FC]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7DD3FC]" aria-hidden="true" />
            {orbitPanel.tag}
          </span>
          <span className="tabular-nums text-[#CBD5E1]">LEO // NOMINAL</span>
        </div>

        {/* Orbital satellite stage */}
        <div className="relative mt-3 aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#03050B]">
          {/* Ambient orbital glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(65% 65% at 52% 48%, rgba(79, 156, 249, 0.2) 0%, rgba(3, 5, 11, 0) 72%)",
            }}
          />

          {/* Concentric orbital reference rings */}
          <svg
            aria-hidden="true"
            viewBox="0 0 640 400"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          >
            <ellipse
              cx="320"
              cy="200"
              rx="255"
              ry="112"
              transform="rotate(-14 320 200)"
              stroke="#93C5FD"
              strokeOpacity="0.26"
              strokeWidth="1"
              strokeDasharray="5 9"
            />
            <circle
              cx="320"
              cy="200"
              r="165"
              stroke="#7DD3FC"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
          </svg>

          {/* Satellite render with feathered edge mask so it blends seamlessly */}
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -7, 0] }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
            className="relative h-full w-full"
            style={{
              maskImage:
                "radial-gradient(ellipse 84% 82% at 50% 50%, #000 58%, transparent 98%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 84% 82% at 50% 50%, #000 58%, transparent 98%)",
            }}
          >
            <Image
              src={assets.satelliteSrc}
              alt={assets.satelliteAlt}
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 480px"
              className="object-contain p-2 sm:p-3"
            />
          </motion.div>
        </div>

        {/* Bottom orbital caption */}
        <div className="mt-3 flex items-center justify-between pt-1 font-mono text-[11px] tracking-[0.16em] text-[#9FB0C8] uppercase">
          <span>{orbitPanel.caption}</span>
          <span className="text-[#E6B86A]">PHASE 01</span>
        </div>
      </div>
    </div>
  );
}

