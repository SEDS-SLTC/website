"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      if (y < 120) {
        setActiveId("hero");
        return;
      }

      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveId("join");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = SITE_CONFIG.navigation.map((item) =>
      item.href.replace("#", "")
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-32% 0px -55% 0px",
        threshold: 0.01,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuTriggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    menuTriggerRef.current?.focus();
  };

  const handleNavClick = (href: string) => {
    setMobileOpen(false);

    const targetId = href.replace("#", "");
    const el = document.getElementById(targetId);

    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <>
      {/* Keyboard Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:border focus:border-[#7DD3FC]/50 focus:bg-[#080D1A] focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:tracking-wider focus:text-[#F4F7FB] focus:uppercase focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#03050B]/82 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-[#03050B]/80 via-[#03050B]/35 to-transparent"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
        >
          {/* Brand / Official SEDS SLTC Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#hero");
            }}
            aria-label="SEDS SLTC Home"
            className="group flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
          >
            <Image
              src="/sedslogo.png"
              alt="SEDS SLTC Logo"
              width={180}
              height={70}
              priority
              className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-12"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex xl:gap-1.5">
            {SITE_CONFIG.navigation.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeId === id;

              if (item.isCta) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="ml-4 inline-flex items-center rounded-lg bg-[#F4F7FB] px-4 py-2 text-sm font-semibold text-[#03050B] transition-all duration-200 hover:bg-[#DBEAFE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-md px-3 py-2 text-[13px] tracking-[0.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] xl:text-sm ${
                    isActive
                      ? "font-medium text-[#F4F7FB]"
                      : "text-[#9FB0C8] hover:text-[#F4F7FB]"
                  }`}
                >
                  {item.label}

                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 34 }
                      }
                      className="absolute right-3 bottom-0.5 left-3 h-[1.5px] rounded-full bg-[#7DD3FC]"
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Trigger */}
          <button
            ref={menuTriggerRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-[#F4F7FB] transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </nav>

        {/* Subtle Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          className="h-px origin-left bg-gradient-to-r from-[#4F9CF9]/60 via-[#7DD3FC]/80 to-transparent"
          style={{
            scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
            opacity: scrolled ? 1 : 0,
          }}
        />
      </header>

      {/* Accessible Fullscreen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-[#03050B]/98 px-6 py-5 backdrop-blur-xl lg:hidden"
          >
            {/* Mobile Drawer Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("#hero");
                }}
                aria-label="SEDS SLTC Home"
                className="flex items-center"
              >
                <Image
                  src="/sedslogo.png"
                  alt="SEDS SLTC Logo"
                  width={180}
                  height={70}
                  priority
                  className="h-11 w-auto object-contain"
                />
              </a>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-[#F4F7FB] transition-colors hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Mobile Navigation Links */}
            <div className="my-auto flex flex-col gap-1.5 overflow-y-auto py-6">
              {SITE_CONFIG.navigation.map((item, idx) => {
                const id = item.href.replace("#", "");
                const isActive = activeId === id;

                if (item.isCta) {
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className="mt-5 inline-flex items-center justify-center rounded-xl bg-[#F4F7FB] px-6 py-3.5 text-base font-semibold text-[#03050B] transition-colors hover:bg-[#DBEAFE]"
                    >
                      {item.label}
                    </a>
                  );
                }

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 font-heading text-xl transition-colors ${
                      isActive
                        ? "border border-white/10 bg-white/[0.06] font-semibold text-[#F4F7FB]"
                        : "text-[#9FB0C8] hover:bg-white/[0.04] hover:text-[#F4F7FB]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs tabular-nums text-[#9FB0C8]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </a>
                );
              })}
            </div>

            {/* Mobile Drawer Ground Station Telemetry */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 font-mono text-xs text-[#9FB0C8]">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E6B86A]" />
                {SITE_CONFIG.brand.locationIdentifier}
              </span>
              <span className="tabular-nums">
                {SITE_CONFIG.brand.coordinates}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
