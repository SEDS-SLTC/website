
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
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
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0.01,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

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
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#050711]/85 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-[#050711]/75 to-transparent"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        >
          {/* Brand / SEDS Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#hero");
            }}
            aria-label="SEDS SLTC Home"
            className="group flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
          >
            <Image
              src="/sedslogo.png"
              alt="SEDS SLTC Logo"
              width={180}
              height={70}
              priority
              className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:h-14"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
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
                    className="ml-3 rounded-lg border border-blue-400/50 bg-blue-600/90 px-4 py-2 text-sm font-medium text-white shadow-[0_0_20px_rgba(59,130,246,0.25)] transition-all hover:bg-blue-500 hover:shadow-[0_0_26px_rgba(59,130,246,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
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
                  className={`relative rounded-md px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                    isActive
                      ? "font-medium text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {item.label}

                  {isActive && (
                    <span className="absolute right-3 bottom-1 left-3 h-px bg-blue-400" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-white/30 hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </nav>
      </header>

      {/* Fullscreen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0 }
            }
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#050711]/98 px-6 py-6 backdrop-blur-xl lg:hidden"
          >
            {/* Mobile Drawer Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              {/* SEDS Logo */}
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
                  className="h-12 w-auto object-contain"
                />
              </a>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Mobile Navigation Links */}
            <div className="my-auto flex flex-col gap-2 py-8">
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
                      className="mt-4 inline-flex items-center justify-center rounded-xl border border-blue-400/50 bg-blue-600 px-6 py-3.5 text-base font-medium text-white shadow-[0_0_25px_rgba(59,130,246,0.3)]"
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
                    className={`flex items-center justify-between rounded-xl px-4 py-3 font-heading text-xl transition-colors ${
                      isActive
                        ? "bg-white/5 font-semibold text-white"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>

                    <span className="font-mono text-xs text-slate-500">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </div>

            {/* Mobile Footer */}
            <div className="border-t border-white/10 pt-4 font-mono text-xs text-slate-400">
              <p>{SITE_CONFIG.brand.locationIdentifier}</p>
              <p className="mt-1 text-slate-500">
                {SITE_CONFIG.brand.coordinates}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
