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
      length: 120,
      speed: 14,
      angle: Math.PI / 6,
      alpha: 0,
      active: false,
    };

    const createStars = () => {
      const isMobile = width < 768;
      const count = isMobile ? 48 : 96;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.35 + 0.35,
        alpha: Math.random() * 0.55 + 0.25,
        speedY: -(Math.random() * 0.08 + 0.02),
        speedX: (Math.random() - 0.5) * 0.04,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.015 + 0.005,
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
          : 0.72 + 0.28 * Math.sin(star.twinklePhase);
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${(star.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }

      if (!reducedMotion && width >= 768) {
        if (!shootingStar.active && now - lastShootingCheck > 9000) {
          lastShootingCheck = now;
          if (Math.random() < 0.55) {
            shootingStar.x = Math.random() * width * 0.7 + width * 0.1;
            shootingStar.y = Math.random() * height * 0.35;
            shootingStar.alpha = 0.85;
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
            `rgba(191, 219, 254, ${shootingStar.alpha.toFixed(3)})`
          );
          grad.addColorStop(1, "rgba(59, 130, 246, 0)");

          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(shootingStar.x - dx, shootingStar.y - dy);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          shootingStar.x += Math.cos(shootingStar.angle) * shootingStar.speed;
          shootingStar.y += Math.sin(shootingStar.angle) * shootingStar.speed;
          shootingStar.alpha -= 0.018;

          if (shootingStar.alpha <= 0) {
            shootingStar.active = false;
          }
        }
      }

      if (!reducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      window.cancelAnimationFrame(animationFrameId);
      drawFrame(performance.now());
    };

    resize();
    drawFrame(performance.now());
    window.addEventListener("resize", resize);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle nebula atmosphere */}
      <div
        className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full opacity-25 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.42) 0%, rgba(15,23,42,0) 72%)",
        }}
      />
      <div
        className="absolute bottom-[-15%] left-[-10%] h-[460px] w-[460px] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.32) 0%, rgba(5,7,17,0) 72%)",
        }}
      />

      {/* Faint orbital arc */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.045]"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle
          cx="720"
          cy="450"
          r="560"
          stroke="#93C5FD"
          strokeWidth="1"
          strokeDasharray="6 12"
        />
        <ellipse
          cx="720"
          cy="450"
          rx="740"
          ry="280"
          transform="rotate(-14 720 450)"
          stroke="#60A5FA"
          strokeWidth="1"
        />
      </svg>

      {/* Lightweight starfield canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
