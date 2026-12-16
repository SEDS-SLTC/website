"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  speedY: number;
  twinklePhase: number;
  twinkleSpeed: number;
  warm: boolean;
}

/**
 * Lightweight, visibility-aware deep-space starfield and subtle orbital arcs
 * that honor `prefers-reduced-motion`.
 */
export function ComingSoonBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars: Star[] = [];

    const createStars = () => {
      const count = width < 768 ? 42 : 84;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.2 + 0.3,
        alpha: Math.random() * 0.5 + 0.2,
        speedY: -(Math.random() * 0.05 + 0.012),
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.012 + 0.004,
        warm: Math.random() < 0.16,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (!reducedMotion) {
          star.y += star.speedY;
          star.twinklePhase += star.twinkleSpeed;
          if (star.y < -2) star.y = height + 2;
        }

        const twinkle = reducedMotion
          ? 1
          : 0.76 + 0.24 * Math.sin(star.twinklePhase);
        const rgb = star.warm ? "244, 224, 186" : "226, 232, 240";

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${(star.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }

      if (!reducedMotion && !document.hidden) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    const startLoop = () => {
      window.cancelAnimationFrame(animationFrameId);
      drawFrame();
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      startLoop();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrameId);
      } else {
        startLoop();
      }
    };

    resize();
    startLoop();
    window.addEventListener("resize", resize);
    motionQuery.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      motionQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 50% at 78% 28%, rgba(79, 156, 249, 0.13) 0%, rgba(3, 5, 11, 0) 70%), radial-gradient(48% 42% at 14% 88%, rgba(56, 189, 248, 0.07) 0%, rgba(3, 5, 11, 0) 68%)",
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full opacity-[0.045]"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle
          cx="720"
          cy="450"
          r="540"
          stroke="#93C5FD"
          strokeWidth="0.9"
          strokeDasharray="5 12"
        />
        <ellipse
          cx="720"
          cy="450"
          rx="740"
          ry="260"
          transform="rotate(-14 720 450)"
          stroke="#7DD3FC"
          strokeWidth="0.9"
        />
      </svg>

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

