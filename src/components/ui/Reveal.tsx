"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

type RevealPhase = "idle" | "hidden" | "visible";

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 16,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<RevealPhase>("idle");

  useEffect(() => {
    if (prefersReducedMotion) return;

    const el = ref.current;
    if (!el) return;

    // Keep elements already within or above the initial viewport immediately visible
    if (el.getBoundingClientRect().top < window.innerHeight * 0.98) {
      return;
    }

    let observer: IntersectionObserver | null = null;
    const rafId = window.requestAnimationFrame(() => {
      const node = ref.current;
      if (!node) return;
      if (node.getBoundingClientRect().top < window.innerHeight * 0.98) {
        return;
      }

      setPhase("hidden");

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setPhase("visible");
              observer?.disconnect();
              break;
            }
          }
        },
        { rootMargin: "0px 0px -16px 0px", threshold: 0.01 }
      );

      observer.observe(node);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const isHidden = phase === "hidden";

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={isHidden ? { opacity: 0, y } : { opacity: 1, y: 0 }}
      transition={
        phase === "visible"
          ? {
              duration: 0.5,
              delay,
              ease: [0.22, 1, 0.36, 1],
            }
          : { duration: 0 }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
