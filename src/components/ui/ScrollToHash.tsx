"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Ensures deep links such as `/divisions#rocketry`, `/#about`, or `/#stargaze`
 * land on the exact target section after both direct page loads and client-side
 * navigation between routes.
 */
export function ScrollToHash() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;

    const scrollToCurrentHash = (attempt = 0) => {
      if (cancelled) return;
      const rawHash = window.location.hash;
      if (!rawHash) return;

      const id = decodeURIComponent(rawHash.slice(1));
      if (!id) return;

      const target = document.getElementById(id);
      if (target) {
        const prefersReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        window.requestAnimationFrame(() => {
          if (!cancelled) {
            target.scrollIntoView({
              block: "start",
              behavior: prefersReduced ? "auto" : "smooth",
            });
          }
        });
        return;
      }

      if (attempt < 10) {
        window.requestAnimationFrame(() => scrollToCurrentHash(attempt + 1));
      }
    };

    scrollToCurrentHash();

    const onHashChange = () => scrollToCurrentHash();
    window.addEventListener("hashchange", onHashChange);
    return () => {
      cancelled = true;
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [pathname]);

  return null;
}
