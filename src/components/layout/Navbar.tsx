"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ExternalLink, Menu, X } from "lucide-react";
import { SITE_CONFIG, type NavItem } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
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

  const navLinks = SITE_CONFIG.navigation.filter((item) => !item.isCta);
  const joinCta = SITE_CONFIG.navigation.find((item) => item.isCta);

  // Sync scroll state on scroll and on every route change
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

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

  const isNavItemActive = (item: NavItem): boolean => {
    if (item.isCta) return false;
    if (item.href === "/") return pathname === "/";
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileOpen(false);

    // Same-page Join anchor rendered site-wide
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
      return;
    }

    // Scroll smoothly to top if clicking the already-active route
    if (href === pathname) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  const headerBackground = scrolled
    ? "border-b border-white/10 bg-[#03050B]/90 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl"
    : isHome
      ? "border-b border-transparent bg-gradient-to-b from-[#03050B]/85 via-[#03050B]/40 to-transparent"
      : "border-b border-white/[0.08] bg-[#03050B]/80 backdrop-blur-md";

  return (
    <>
      {/* Keyboard Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-lg focus:border focus:border-[#7DD3FC]/50 focus:bg-[#080D1A] focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:tracking-wider focus:text-[#F4F7FB] focus:uppercase focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${headerBackground}`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        >
          {/* Left Zone: Brand Logo */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            aria-label="SEDS SLTC Home"
            className="group flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
          >
            <Image
              src="/sedslogo.png"
              alt="SEDS SLTC Logo"
              width={180}
              height={70}
              priority
              className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-11"
            />
          </Link>

          {/* Center Zone: Primary Route Links (Spacious on xl+, drawer below xl) */}
          <div className="hidden items-center gap-1 xl:flex 2xl:gap-2">
            {navLinks.map((item) => {
              const isActive = isNavItemActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-md px-3 py-2 text-sm tracking-[0.01em] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] ${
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
                </Link>
              );
            })}
          </div>

          {/* Right Zone: External Ground Station Booking + Join CTA + Compact Menu Trigger */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={SITE_CONFIG.groundStationBooking.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-1.5 rounded-lg border border-[#7DD3FC]/40 bg-[#4F9CF9]/12 px-3.5 py-2 text-[13px] font-medium whitespace-nowrap text-[#BAE6FD] transition-all duration-200 hover:border-[#7DD3FC]/75 hover:bg-[#4F9CF9]/22 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] sm:inline-flex"
            >
              <span>{SITE_CONFIG.groundStationBooking.navLabel}</span>
              <ExternalLink
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            {joinCta && (
              <a
                href={joinCta.href}
                onClick={(e) => handleNavClick(e, joinCta.href)}
                className="hidden items-center rounded-lg bg-[#F4F7FB] px-4 py-2 text-[13px] font-semibold whitespace-nowrap text-[#03050B] transition-all duration-200 hover:bg-[#DBEAFE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] xl:inline-flex"
              >
                {joinCta.label}
              </a>
            )}

            {/* Mobile & Tablet/Compact-Laptop Menu Trigger */}
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-[#F4F7FB] transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] xl:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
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

      {/* Accessible Fullscreen Navigation Drawer (Mobile / Tablet / Compact Laptop) */}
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
            className="fixed inset-0 z-[60] flex flex-col bg-[#03050B]/98 px-6 py-4 backdrop-blur-xl xl:hidden"
          >
            {/* Drawer Header */}
            <div className="mx-auto flex w-full max-w-2xl items-center justify-between border-b border-white/10 pb-4">
              <Link
                href="/"
                onClick={(e) => handleNavClick(e, "/")}
                aria-label="SEDS SLTC Home"
                className="flex items-center"
              >
                <Image
                  src="/sedslogo.png"
                  alt="SEDS SLTC Logo"
                  width={180}
                  height={70}
                  priority
                  className="h-10 w-auto object-contain sm:h-11"
                />
              </Link>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-[#F4F7FB] transition-colors hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Navigation Links */}
            <div className="mx-auto my-auto flex w-full max-w-2xl flex-col gap-1.5 overflow-y-auto py-6">
              {navLinks.map((item, idx) => {
                const isActive = isNavItemActive(item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 font-heading text-lg transition-colors sm:text-xl ${
                      isActive
                        ? "border border-white/12 bg-white/[0.06] font-semibold text-[#F4F7FB]"
                        : "text-[#9FB0C8] hover:bg-white/[0.04] hover:text-[#F4F7FB]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs tabular-nums text-[#9FB0C8]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </Link>
                );
              })}

              {/* Action Buttons */}
              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                <a
                  href={SITE_CONFIG.groundStationBooking.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#7DD3FC]/40 bg-[#4F9CF9]/12 px-5 py-3.5 text-sm font-medium text-[#BAE6FD] transition-colors hover:border-[#7DD3FC]/75 hover:bg-[#4F9CF9]/22 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                >
                  <span>{SITE_CONFIG.groundStationBooking.navLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                {joinCta && (
                  <a
                    href={joinCta.href}
                    onClick={(e) => handleNavClick(e, joinCta.href)}
                    className="inline-flex items-center justify-center rounded-xl bg-[#F4F7FB] px-5 py-3.5 text-sm font-semibold text-[#03050B] transition-colors hover:bg-[#DBEAFE]"
                  >
                    {joinCta.label}
                  </a>
                )}
              </div>
            </div>

            {/* Drawer Ground Station Telemetry */}
            <div className="mx-auto flex w-full max-w-2xl flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 font-mono text-xs text-[#9FB0C8]">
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
