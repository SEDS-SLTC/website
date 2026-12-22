"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import type { ComingSoonTheme } from "@/features/coming-soon/data/comingSoon";

const MAX_ACTIVE_RADIUS = 1.6;
const TWO_PI = Math.PI * 2;
const DECAY_RATE = 1.05;

const DARK_BUCKET_STYLES = [
  "rgba(244, 244, 245, 0.14)",
  "rgba(244, 244, 245, 0.18)",
  "rgba(244, 244, 245, 0.22)",
  "rgba(244, 244, 245, 0.26)",
  "rgba(244, 244, 245, 0.30)",
  "rgba(244, 244, 245, 0.34)",
  "rgba(244, 244, 245, 0.38)",
  "rgba(244, 244, 245, 0.42)",
] as const;

const LIGHT_BUCKET_STYLES = [
  "rgba(24, 24, 27, 0.16)",
  "rgba(24, 24, 27, 0.19)",
  "rgba(24, 24, 27, 0.22)",
  "rgba(24, 24, 27, 0.25)",
  "rgba(24, 24, 27, 0.28)",
  "rgba(24, 24, 27, 0.31)",
  "rgba(24, 24, 27, 0.34)",
  "rgba(24, 24, 27, 0.36)",
] as const;

const BUCKET_COUNT = DARK_BUCKET_STYLES.length;

export function HalftoneBackdrop({ theme }: { theme: ComingSoonTheme }) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<ComingSoonTheme>(theme);
  const reducedMotionRef = useRef<boolean>(Boolean(prefersReducedMotion));
  const redrawStaticRef = useRef<(() => void) | null>(null);
  const syncMotionRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    if (reducedMotionRef.current) {
      redrawStaticRef.current?.();
    }
  }, [theme]);

  useEffect(() => {
    reducedMotionRef.current = Boolean(prefersReducedMotion);
    syncMotionRef.current?.();
  }, [prefersReducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let mediaReduced = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let spacing = 17;
    let baseRadius = 1.0;
    let cols = 0;
    let rows = 0;
    let offsetX = 0;
    let offsetY = 0;

    let gridA = new Float32Array(0);
    let gridB = new Float32Array(0);

    let rafId: number | null = null;
    let lastTime = 0;
    let elapsed = 0;
    let isPageHidden = document.hidden;

    let pointerActive = false;
    let targetX = 0;
    let targetY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let hasSmoothPointer = false;

    // Pre-allocated coordinate buckets [x0, y0, r0, ...] to keep frames GC-free
    const buckets: number[][] = Array.from({ length: BUCKET_COUNT }, () => []);

    const isReduced = () => reducedMotionRef.current || mediaReduced;

    const flushBuckets = () => {
      const styles =
        themeRef.current === "dark" ? DARK_BUCKET_STYLES : LIGHT_BUCKET_STYLES;
      for (let b = 0; b < BUCKET_COUNT; b++) {
        const data = buckets[b];
        if (data.length === 0) continue;
        ctx.fillStyle = styles[b];
        ctx.beginPath();
        for (let i = 0; i < data.length; i += 3) {
          const x = data[i];
          const y = data[i + 1];
          const r = data[i + 2];
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, TWO_PI);
        }
        ctx.fill();
      }
    };

    const drawStaticField = () => {
      if (width === 0 || height === 0 || cols === 0 || rows === 0) return;
      ctx.clearRect(0, 0, width, height);

      for (let b = 0; b < BUCKET_COUNT; b++) {
        buckets[b].length = 0;
      }

      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxDist = Math.hypot(cx, cy) || 1;

      for (let row = 0; row < rows; row++) {
        const y = offsetY + row * spacing;
        const dy = y - cy;
        for (let col = 0; col < cols; col++) {
          const x = offsetX + col * spacing;
          const dx = x - cx;
          const distNorm = Math.min(1, Math.hypot(dx, dy) / maxDist);
          // Subtle soft edge-to-center halftone texture for reduced-motion mode
          const energy = Math.max(0, (distNorm - 0.12) * 0.24);
          const radius = baseRadius + energy * (MAX_ACTIVE_RADIUS - baseRadius);
          const bucket = Math.min(
            BUCKET_COUNT - 1,
            Math.floor(energy * BUCKET_COUNT)
          );
          buckets[bucket].push(x, y, radius);
        }
      }

      flushBuckets();
    };

    const stampBrush = (px: number, py: number, radiusPx: number, strength: number) => {
      if (cols === 0 || rows === 0) return;
      const minCol = Math.max(0, Math.floor((px - radiusPx - offsetX) / spacing));
      const maxCol = Math.min(cols - 1, Math.ceil((px + radiusPx - offsetX) / spacing));
      const minRow = Math.max(0, Math.floor((py - radiusPx - offsetY) / spacing));
      const maxRow = Math.min(rows - 1, Math.ceil((py + radiusPx - offsetY) / spacing));

      const sigma = radiusPx * 0.34;
      const invTwoSigmaSq = 1 / (2 * sigma * sigma);
      const rSq = radiusPx * radiusPx;

      for (let row = minRow; row <= maxRow; row++) {
        const y = offsetY + row * spacing;
        const dy = y - py;
        const dySq = dy * dy;
        const rowOffset = row * cols;

        for (let col = minCol; col <= maxCol; col++) {
          const x = offsetX + col * spacing;
          const dx = x - px;
          const distSq = dx * dx + dySq;
          if (distSq > rSq) continue;

          const falloff = Math.exp(-distSq * invTwoSigmaSq) * strength;
          const idx = rowOffset + col;
          const next = gridA[idx] + falloff;
          gridA[idx] = next > 1 ? 1 : next;
        }
      }
    };

    const drawFrame = (now: number) => {
      if (isPageHidden || isReduced()) {
        rafId = null;
        return;
      }

      const dt = lastTime === 0 ? 0.016 : Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;
      elapsed += dt;

      if (width > 0 && height > 0 && cols > 0 && rows > 0) {
        if (pointerActive && hasSmoothPointer) {
          const prevX = smoothX;
          const prevY = smoothY;
          const lerpFactor = 1 - Math.pow(1 - 0.08, dt * 60);
          smoothX += (targetX - smoothX) * lerpFactor;
          smoothY += (targetY - smoothY) * lerpFactor;

          const dx = smoothX - prevX;
          const dy = smoothY - prevY;
          const dist = Math.hypot(dx, dy);
          if (dist >= 0.4) {
            const speed = Math.min(1, dist / 28);
            const radiusPx = 95 + speed * 15;
            const strength = 0.12 + speed * 0.14;
            const steps = Math.min(8, Math.max(1, Math.ceil(dist / 10)));
            for (let s = 1; s <= steps; s++) {
              const t = s / steps;
              stampBrush(prevX + dx * t, prevY + dy * t, radiusPx, strength / Math.sqrt(steps));
            }
          }
        }

        const decay = Math.exp(-dt * DECAY_RATE);

        // Slow, calm 4-neighbor diffusion + exponential decay
        for (let row = 0; row < rows; row++) {
          const rowOffset = row * cols;
          const upOffset = row > 0 ? rowOffset - cols : rowOffset;
          const downOffset = row < rows - 1 ? rowOffset + cols : rowOffset;

          for (let col = 0; col < cols; col++) {
            const idx = rowOffset + col;
            const left = col > 0 ? gridA[idx - 1] : gridA[idx];
            const right = col < cols - 1 ? gridA[idx + 1] : gridA[idx];
            const up = gridA[upOffset + col];
            const down = gridA[downOffset + col];
            const avg = (left + right + up + down) * 0.25;
            let val = (gridA[idx] * 0.88 + avg * 0.12) * decay;
            if (val < 0.004) val = 0;
            else if (val > 1) val = 1;
            gridB[idx] = val;
          }
        }

        const swap = gridA;
        gridA = gridB;
        gridB = swap;

        ctx.clearRect(0, 0, width, height);
        for (let b = 0; b < BUCKET_COUNT; b++) {
          buckets[b].length = 0;
        }

        const t1 = elapsed * 0.24;
        const t2 = elapsed * 0.18;

        for (let row = 0; row < rows; row++) {
          const y = offsetY + row * spacing;
          const rowOffset = row * cols;
          const cosY = Math.cos(y * 0.008 - t2);

          for (let col = 0; col < cols; col++) {
            const x = offsetX + col * spacing;
            const wake = gridA[rowOffset + col];
            // Calm ambient breathing shimmer for idle/touch screens
            const wave = (Math.sin(x * 0.007 + t1) * cosY * 0.5 + 0.5) * 0.09;
            const energy = wake > wave ? wake : wave + wake * 0.2;
            const clamped = energy > 1 ? 1 : energy;

            const radius =
              baseRadius + clamped * (MAX_ACTIVE_RADIUS - baseRadius);
            const bucket = Math.min(
              BUCKET_COUNT - 1,
              clamped < 0.08 ? 0 : Math.floor(clamped * BUCKET_COUNT)
            );
            buckets[bucket].push(x, y, radius);
          }
        }

        flushBuckets();
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = 0;
    };

    const startLoop = () => {
      if (isReduced() || isPageHidden || rafId !== null) return;
      rafId = window.requestAnimationFrame(drawFrame);
    };

    const syncMotion = () => {
      if (isReduced()) {
        stopLoop();
        pointerActive = false;
        hasSmoothPointer = false;
        gridA.fill(0);
        gridB.fill(0);
        drawStaticField();
      } else {
        startLoop();
      }
    };

    redrawStaticRef.current = drawStaticField;
    syncMotionRef.current = syncMotion;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      spacing = 17;
      baseRadius = width >= 1024 ? 1.0 : width >= 640 ? 0.9 : 0.85;

      cols = Math.ceil(width / spacing) + 1;
      rows = Math.ceil(height / spacing) + 1;
      offsetX = (width - (cols - 1) * spacing) * 0.5;
      offsetY = (height - (rows - 1) * spacing) * 0.5;

      gridA = new Float32Array(cols * rows);
      gridB = new Float32Array(cols * rows);
      pointerActive = false;
      hasSmoothPointer = false;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (isReduced()) {
        drawStaticField();
      }
    };

    const isInteractiveTarget = (target: EventTarget | null) =>
      target instanceof Element &&
      Boolean(target.closest("input, textarea, select, button, a, label"));

    const handlePointerMove = (event: PointerEvent) => {
      if (isReduced() || event.pointerType === "touch") return;
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      targetX = x;
      targetY = y;
      pointerActive = true;

      if (!hasSmoothPointer) {
        smoothX = x;
        smoothY = y;
        hasSmoothPointer = true;
        stampBrush(x, y, 98, 0.18);
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (isReduced() || event.touches.length === 0 || isInteractiveTarget(event.target)) {
        return;
      }
      const touch = event.touches[0];
      const rect = container.getBoundingClientRect();
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;

      targetX = x;
      targetY = y;
      smoothX = x;
      smoothY = y;
      pointerActive = true;
      hasSmoothPointer = true;
      stampBrush(x, y, 98, 0.22);
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (isReduced() || event.touches.length === 0 || isInteractiveTarget(event.target)) {
        return;
      }
      const touch = event.touches[0];
      const rect = container.getBoundingClientRect();
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;

      targetX = x;
      targetY = y;
      pointerActive = true;

      if (!hasSmoothPointer) {
        smoothX = x;
        smoothY = y;
        hasSmoothPointer = true;
        stampBrush(x, y, 98, 0.18);
      }
    };

    const clearPointer = () => {
      pointerActive = false;
      hasSmoothPointer = false;
    };

    const handleVisibilityChange = () => {
      isPageHidden = document.hidden;
      if (isPageHidden) {
        stopLoop();
      } else if (isReduced()) {
        drawStaticField();
      } else {
        startLoop();
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      mediaReduced = event.matches;
      syncMotion();
    };

    resize();
    syncMotion();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", clearPointer, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", clearPointer, { passive: true });
    window.addEventListener("touchcancel", clearPointer, { passive: true });
    window.addEventListener("blur", clearPointer);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      redrawStaticRef.current = null;
      syncMotionRef.current = null;
      stopLoop();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", clearPointer);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", clearPointer);
      window.removeEventListener("touchcancel", clearPointer);
      window.removeEventListener("blur", clearPointer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  const isDark = theme === "dark";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-300 ${
        isDark ? "bg-[#09090B]" : "bg-[#F2F2F0]"
      }`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-0 h-full w-full" />

      {/* Art-directed SLTC Padukka dish watermark — landscape desktop */}
      <div
        className="dish-layer-desktop pointer-events-none absolute right-[-6%] bottom-[-4%] z-[1] w-[clamp(380px,56vw,520px)] select-none lg:right-[-4%] lg:bottom-[-6%] lg:w-[clamp(440px,46vw,680px)]"
        style={{
          maskImage: "radial-gradient(ellipse at 68% 68%, black 42%, transparent 86%)",
          WebkitMaskImage: "radial-gradient(ellipse at 68% 68%, black 42%, transparent 86%)",
        }}
      >
        <Image
          src="/sltc-dish-halftone.png"
          alt=""
          width={1200}
          height={1200}
          sizes="(max-width: 1024px) 56vw, 680px"
          aria-hidden="true"
          priority={false}
          className={`dish-breathe motion-reduce:animate-none h-auto w-full transition-[opacity,filter] duration-300 ${
            isDark
              ? "opacity-[0.20] mix-blend-screen"
              : "invert opacity-[0.16] mix-blend-multiply"
          }`}
        />
      </div>

      {/* Art-directed SLTC Padukka dish watermark — portrait tablet */}
      <div
        className="dish-layer-tablet-portrait pointer-events-none absolute bottom-[-4%] left-1/2 z-[1] w-[min(125vw,84dvh)] max-w-[1280px] -translate-x-1/2 select-none"
        style={{
          maskImage: "radial-gradient(ellipse 74% 74% at 50% 58%, black 52%, transparent 90%)",
          WebkitMaskImage: "radial-gradient(ellipse 74% 74% at 50% 58%, black 52%, transparent 90%)",
        }}
      >
        <Image
          src="/sltc-dish-halftone.png"
          alt=""
          width={1200}
          height={1200}
          sizes="(max-width: 1080px) 125vw, 1280px"
          aria-hidden="true"
          priority={false}
          className={`dish-breathe motion-reduce:animate-none h-auto w-full transition-[opacity,filter] duration-300 ${
            isDark
              ? "opacity-[0.16] mix-blend-screen"
              : "invert opacity-[0.12] mix-blend-multiply"
          }`}
        />
      </div>

      {/* Art-directed SLTC Padukka dish watermark — mobile */}
      <div
        className="dish-layer-mobile pointer-events-none absolute bottom-[-4%] left-1/2 z-[1] w-[min(165vw,78dvh)] max-w-[720px] -translate-x-1/2 select-none"
        style={{
          maskImage: "radial-gradient(ellipse 72% 72% at 50% 58%, black 52%, transparent 90%)",
          WebkitMaskImage: "radial-gradient(ellipse 72% 72% at 50% 58%, black 52%, transparent 90%)",
        }}
      >
        <Image
          src="/sltc-dish-halftone.png"
          alt=""
          width={1200}
          height={1200}
          sizes="(max-width: 639px) 165vw, 720px"
          aria-hidden="true"
          priority={false}
          className={`dish-breathe motion-reduce:animate-none h-auto w-full transition-[opacity,filter] duration-300 ${
            isDark
              ? "opacity-[0.14] mix-blend-screen"
              : "invert opacity-[0.11] mix-blend-multiply"
          }`}
        />
      </div>

      {/* Protective header bar and center hero scrim */}
      <div
        className="absolute inset-0 z-[2] transition-opacity duration-300"
        style={{
          background: isDark
            ? "linear-gradient(180deg, rgba(9, 9, 11, 0.92) 0px, rgba(9, 9, 11, 0.72) 64px, transparent 104px), radial-gradient(ellipse 46% 36% at 50% 49%, rgba(9, 9, 11, 0.88) 0%, rgba(9, 9, 11, 0.50) 54%, transparent 100%)"
            : "linear-gradient(180deg, rgba(242, 242, 240, 0.94) 0px, rgba(242, 242, 240, 0.74) 64px, transparent 104px), radial-gradient(ellipse 46% 36% at 50% 49%, rgba(242, 242, 240, 0.90) 0%, rgba(242, 242, 240, 0.52) 54%, transparent 100%)",
        }}
      />
    </div>
  );
}
