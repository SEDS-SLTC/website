"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { LATEST_NEWS } from "@/data/news";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { NewsCard } from "@/components/home/NewsCard";

const PAUSE_INTERVAL_MS = 4000;
const SLIDE_DURATION_MS = 650;
const SWIPE_THRESHOLD_PX = 45;

function getVisibleCount(width: number): number {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

export function LatestNewsSection() {
  const total = LATEST_NEWS.length;
  const prefersReducedMotion = useReducedMotion();

  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [index, setIndex] = useState<number>(0);
  const [transitionEnabled, setTransitionEnabled] = useState<boolean>(true);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [isTouchActive, setIsTouchActive] = useState<boolean>(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState<boolean>(false);
  const [isTabHidden, setIsTabHidden] = useState<boolean>(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const rafIdsRef = useRef<number[]>([]);

  const canSlide = total > visibleCount;

  // Keep visibleCount synced with Tailwind breakpoints (sm: 640, lg: 1024)
  useEffect(() => {
    const syncViewport = () => {
      const nextCount = getVisibleCount(window.innerWidth);
      setVisibleCount((prev) => {
        if (prev !== nextCount) {
          setTransitionEnabled(false);
          setIsAnimating(false);
          setIndex((cur) => (total > 0 ? cur % total : 0));
          window.requestAnimationFrame(() => setTransitionEnabled(true));
        }
        return nextCount;
      });
    };

    syncViewport();
    window.addEventListener("resize", syncViewport);
    return () => window.removeEventListener("resize", syncViewport);
  }, [total]);

  // Pause autoplay while the browser tab is hidden
  useEffect(() => {
    const onVisibility = () => setIsTabHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Clean up any queued rAF callbacks on unmount
  useEffect(() => {
    const rafIds = rafIdsRef.current;
    return () => {
      for (const id of rafIds) {
        window.cancelAnimationFrame(id);
      }
    };
  }, []);

  const scheduleAfterPaint = useCallback((fn: () => void) => {
    const id1 = window.requestAnimationFrame(() => {
      const id2 = window.requestAnimationFrame(fn);
      rafIdsRef.current.push(id2);
    });
    rafIdsRef.current.push(id1);
  }, []);

  const slides = useMemo(() => {
    if (!canSlide) {
      return LATEST_NEWS.map((item) => ({
        item,
        key: item.id,
        isClone: false,
      }));
    }

    const base = LATEST_NEWS.map((item) => ({
      item,
      key: item.id,
      isClone: false,
    }));
    const clones = LATEST_NEWS.slice(0, visibleCount).map((item, idx) => ({
      item,
      key: `${item.id}-clone-${idx}`,
      isClone: true,
    }));
    return [...base, ...clones];
  }, [canSlide, visibleCount]);

  const goNext = useCallback(() => {
    if (!canSlide || isAnimating) return;

    if (prefersReducedMotion) {
      setTransitionEnabled(false);
      setIndex((prev) => (prev + 1) % total);
      return;
    }

    setTransitionEnabled(true);
    setIsAnimating(true);
    setIndex((prev) => prev + 1);
  }, [canSlide, isAnimating, prefersReducedMotion, total]);

  const goPrev = useCallback(() => {
    if (!canSlide || isAnimating) return;

    if (prefersReducedMotion) {
      setTransitionEnabled(false);
      setIndex((prev) => (prev - 1 + total) % total);
      return;
    }

    if (index > 0) {
      setTransitionEnabled(true);
      setIsAnimating(true);
      setIndex((prev) => prev - 1);
      return;
    }

    // Seamlessly snap from 0 to identical cloned tail at `total`, then slide to `total - 1`
    setTransitionEnabled(false);
    setIndex(total);
    scheduleAfterPaint(() => {
      setTransitionEnabled(true);
      setIsAnimating(true);
      setIndex(total - 1);
    });
  }, [canSlide, index, isAnimating, prefersReducedMotion, scheduleAfterPaint, total]);

  const goTo = useCallback(
    (target: number) => {
      if (!canSlide || isAnimating) return;
      const clamped = ((target % total) + total) % total;
      if (clamped === index % total) return;

      if (prefersReducedMotion) {
        setTransitionEnabled(false);
        setIndex(clamped);
        return;
      }

      setTransitionEnabled(true);
      setIsAnimating(true);
      setIndex(clamped);
    },
    [canSlide, index, isAnimating, prefersReducedMotion, total]
  );

  // Safety release in case `transitionend` is skipped (e.g. tab backgrounded mid-slide)
  useEffect(() => {
    if (!isAnimating) return;

    const timer = window.setTimeout(() => {
      setIsAnimating(false);
      if (index >= total) {
        setTransitionEnabled(false);
        setIndex(0);
        scheduleAfterPaint(() => setTransitionEnabled(true));
      }
    }, SLIDE_DURATION_MS + 120);

    return () => window.clearTimeout(timer);
  }, [index, isAnimating, scheduleAfterPaint, total]);

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current || e.propertyName !== "transform") return;

    setIsAnimating(false);

    // After sliding smoothly onto the cloned first cards, reset silently to index 0
    if (index >= total) {
      setTransitionEnabled(false);
      setIndex(0);
      scheduleAfterPaint(() => setTransitionEnabled(true));
    }
  };

  const isPaused =
    isHovered ||
    isFocused ||
    isTouchActive ||
    isManuallyPaused ||
    isTabHidden ||
    Boolean(prefersReducedMotion);

  // Stepped autoplay: pause 4s after each slide finishes, then advance by one card
  useEffect(() => {
    if (!canSlide || isPaused || isAnimating) return;

    const timer = window.setTimeout(() => {
      goNext();
    }, PAUSE_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [canSlide, goNext, index, isAnimating, isPaused]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    setIsTouchActive(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = e.changedTouches[0];
    touchStartRef.current = null;
    setIsTouchActive(false);

    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const activeDot = total > 0 ? index % total : 0;
  const translatePercent = canSlide ? (index * 100) / visibleCount : 0;

  if (total === 0) return null;

  return (
    <section
      id="news"
      aria-roledescription="carousel"
      aria-label="Latest News"
      className="relative z-10 border-t border-white/[0.08] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          label="LATEST NEWS"
          title="Latest News"
          description="Announcements, achievements, activities, and mission updates from the SEDS SLTC community."
          action={
            canSlide ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsManuallyPaused((prev) => !prev)}
                  aria-label={
                    isManuallyPaused
                      ? "Resume news autoplay"
                      : "Pause news autoplay"
                  }
                  aria-pressed={isManuallyPaused}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#080D1A] text-[#9FB0C8] transition-colors hover:border-[#7DD3FC]/50 hover:text-[#F4F7FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                >
                  {isManuallyPaused ? (
                    <Play className="h-4 w-4" />
                  ) : (
                    <Pause className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous news item"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#080D1A] text-[#F4F7FB] transition-colors hover:border-[#7DD3FC]/50 hover:text-[#7DD3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next news item"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#080D1A] text-[#F4F7FB] transition-colors hover:border-[#7DD3FC]/50 hover:text-[#7DD3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            ) : undefined
          }
        />

        {/* Stepped Horizontal Carousel */}
        <Reveal delay={0.08} className="mt-12">
          <div
            className="overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={() => setIsFocused(true)}
            onBlurCapture={() => setIsFocused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStartRef.current = null;
              setIsTouchActive(false);
            }}
          >
            <div className="-mx-2.5 sm:-mx-3">
              <div
                ref={trackRef}
                onTransitionEnd={handleTransitionEnd}
                style={{
                  transform: `translate3d(-${translatePercent}%, 0, 0)`,
                  transition:
                    transitionEnabled && !prefersReducedMotion
                      ? `transform ${SLIDE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
                      : "none",
                }}
                className="flex items-stretch will-change-transform"
              >
                {slides.map(({ item, key, isClone }) => (
                  <div
                    key={key}
                    className="flex w-full shrink-0 px-2.5 sm:w-1/2 sm:px-3 lg:w-1/3"
                  >
                    <NewsCard item={item} isClone={isClone} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pagination Dots & Position Counter */}
          {canSlide && (
            <div className="mt-8 flex items-center justify-between gap-4">
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Select news slide"
              >
                {LATEST_NEWS.map((item, idx) => {
                  const isActive = idx === activeDot;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show news item ${idx + 1}: ${item.title}`}
                      onClick={() => goTo(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] ${
                        isActive
                          ? "w-8 bg-[#7DD3FC]"
                          : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  );
                })}
              </div>

              <span
                aria-live="off"
                className="font-mono text-xs tabular-nums text-[#9FB0C8]"
              >
                {String(activeDot + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
