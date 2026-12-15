"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  speedY: number;
  speedX: number;
  twinklePhase: number;
  twinkleSpeed: number;
  warm: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  alpha: number;
  active: boolean;
}

export function SpaceBackground() {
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

    const shootingStar: ShootingStar = {
      x: 0,
      y: 0,
      length: 130,
      speed: 13,
      angle: Math.PI / 6.5,
      alpha: 0,
      active: false,
    };

    const createStars = () => {
      const isMobile = width < 768;
      const count = isMobile ? 44 : 88;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.25 + 0.3,
        alpha: Math.random() * 0.52 + 0.22,
        speedY: -(Math.random() * 0.065 + 0.015),
        speedX: (Math.random() - 0.5) * 0.03,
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

    let lastShootingCheck = performance.now();

    const drawFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (!reducedMotion) {
          star.y += star.speedY;
          star.x += star.speedX;
          star.twinklePhase += star.twinkleSpeed;

          if (star.y < -2) star.y = height + 2;
          if (star.x < -2) star.x = width + 2;
          if (star.x > width + 2) star.x = -2;
        }

        const twinkle = reducedMotion
          ? 1
          : 0.74 + 0.26 * Math.sin(star.twinklePhase);
        const rgb = star.warm ? "244, 224, 186" : "226, 232, 240";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${(star.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }

      if (!reducedMotion && width >= 768) {
        if (!shootingStar.active && now - lastShootingCheck > 11000) {
          lastShootingCheck = now;
          if (Math.random() < 0.45) {
            shootingStar.x = Math.random() * width * 0.65 + width * 0.12;
            shootingStar.y = Math.random() * height * 0.32;
            shootingStar.alpha = 0.75;
            shootingStar.active = true;
          }
        }

        if (shootingStar.active) {
          const dx = Math.cos(shootingStar.angle) * shootingStar.length;
          const dy = Math.sin(shootingStar.angle) * shootingStar.length;
          const grad = ctx.createLinearGradient(
            shootingStar.x,
            shootingStar.y,
            shootingStar.x - dx,
            shootingStar.y - dy
          );
          grad.addColorStop(
            0,
            `rgba(224, 242, 254, ${shootingStar.alpha.toFixed(3)})`
          );
          grad.addColorStop(1, "rgba(79, 156, 249, 0)");

          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(shootingStar.x - dx, shootingStar.y - dy);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.25;
          ctx.stroke();

          shootingStar.x += Math.cos(shootingStar.angle) * shootingStar.speed;
          shootingStar.y += Math.sin(shootingStar.angle) * shootingStar.speed;
          shootingStar.alpha -= 0.017;

          if (shootingStar.alpha <= 0) {
            shootingStar.active = false;
          }
        }
      }

      if (!reducedMotion && !document.hidden) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    const startLoop = () => {
      window.cancelAnimationFrame(animationFrameId);
      drawFrame(performance.now());
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      startLoop();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrameId);
      } else {
        lastShootingCheck = performance.now();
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
      {/* Lightweight atmospheric radial wash (zero heavy CSS blur filters) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 48% at 86% 8%, rgba(37, 99, 235, 0.11) 0%, rgba(3, 5, 11, 0) 70%), radial-gradient(50% 42% at 12% 92%, rgba(99, 102, 241, 0.08) 0%, rgba(3, 5, 11, 0) 68%)",
        }}
      />

      {/* Delicate celestial meridian & orbital arcs */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.04]"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle
          cx="720"
          cy="450"
          r="560"
          stroke="#93C5FD"
          strokeWidth="0.9"
          strokeDasharray="5 12"
        />
        <ellipse
          cx="720"
          cy="450"
          rx="760"
          ry="270"
          transform="rotate(-14 720 450)"
          stroke="#7DD3FC"
          strokeWidth="0.9"
        />
      </svg>

      {/* Lightweight visibility-aware starfield canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
