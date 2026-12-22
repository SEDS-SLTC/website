"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import {
  COMING_SOON_CONTENT,
  type ComingSoonTheme,
} from "@/features/coming-soon/data/comingSoon";

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ComingSoonTheme;
}

export function PrivacyPolicyModal({
  isOpen,
  onClose,
  theme,
}: PrivacyPolicyModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const isDark = theme === "dark";
  const { privacy } = COMING_SOON_CONTENT;

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    };
  }, [isOpen, onClose]);

  const renderSectionBody = (body: string) => {
    const email = privacy.contactEmail;
    const index = body.indexOf(email);
    if (index === -1) return body;

    return (
      <>
        {body.slice(0, index)}
        <a
          href={`mailto:${email}`}
          className={`underline underline-offset-4 transition-colors duration-200 ${
            isDark
              ? "text-[#F5F2EB] decoration-[#F4F4F5]/40 hover:decoration-[#F5F2EB]"
              : "text-[#111113] decoration-[#18181B]/40 hover:decoration-[#111113]"
          }`}
        >
          {email}
        </a>
        {body.slice(index + email.length)}
      </>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.12 : 0.24,
            ease: [0.22, 1, 0.36, 1],
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md sm:p-6 ${
            isDark ? "bg-black/70" : "bg-[#18181B]/45"
          }`}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-policy-title"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 8 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.12 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`flex max-h-[85dvh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border shadow-2xl sm:max-h-[82dvh] sm:w-full sm:max-w-xl md:max-w-2xl ${
              isDark
                ? "border-[#F4F4F5]/[0.14] bg-[#0D0D10]/95 text-[#F5F2EB]"
                : "border-[#18181B]/[0.14] bg-[#F7F7F5]/95 text-[#111113]"
            }`}
          >
            {/* Header */}
            <div
              className={`flex shrink-0 items-start justify-between gap-4 border-b px-5 py-4 sm:px-8 sm:py-6 ${
                isDark ? "border-[#F4F4F5]/[0.1]" : "border-[#18181B]/[0.1]"
              }`}
            >
              <div>
                <p
                  className={`font-mono text-[9.5px] tracking-[0.14em] uppercase sm:text-[10.5px] ${
                    isDark ? "text-[#8A8F98]" : "text-[#52525B]"
                  }`}
                >
                  {privacy.eyebrow}
                </p>
                <h2
                  id="privacy-policy-title"
                  className="mt-1.5 font-pixel-display text-[1.1rem] leading-tight font-normal tracking-[0.04em] sm:text-[1.35rem]"
                >
                  {privacy.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close privacy policy"
                className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-[color,border-color,background-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isDark
                    ? "border-[#F4F4F5]/[0.12] text-[#8A8F98] hover:border-[#F4F4F5]/30 hover:bg-[#F4F4F5]/[0.08] hover:text-[#F5F2EB] focus-visible:outline-[#F5F2EB]"
                    : "border-[#18181B]/[0.12] text-[#52525B] hover:border-[#18181B]/30 hover:bg-[#18181B]/[0.06] hover:text-[#111113] focus-visible:outline-[#111113]"
                }`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable body */}
            <div
              className={`privacy-modal-scroll min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-5 sm:space-y-6 sm:p-8 ${
                isDark
                  ? "privacy-modal-scroll-dark"
                  : "privacy-modal-scroll-light"
              }`}
            >
              {privacy.sections.map((section) => (
                <section key={section.heading}>
                  <h3
                    className={`font-mono text-[10px] font-medium tracking-[0.12em] uppercase sm:text-[11px] ${
                      isDark ? "text-[#F5F2EB]" : "text-[#111113]"
                    }`}
                  >
                    {section.heading}
                  </h3>
                  <p
                    className={`mt-1.5 font-sans text-sm leading-relaxed sm:mt-2 sm:text-[15px] ${
                      isDark ? "text-[#A1A1AA]" : "text-[#52525B]"
                    }`}
                  >
                    {renderSectionBody(section.body)}
                  </p>
                  {section.items && (
                    <ul
                      className={`mt-2.5 space-y-2 border-l pl-3.5 font-sans text-[13.5px] leading-relaxed sm:mt-3 sm:space-y-2.5 sm:pl-4 sm:text-[14.5px] ${
                        isDark
                          ? "border-[#F4F4F5]/[0.14] text-[#A1A1AA]"
                          : "border-[#18181B]/[0.14] text-[#52525B]"
                      }`}
                    >
                      {section.items.map((item) => (
                        <li key={item.label}>
                          <span
                            className={`font-medium ${
                              isDark ? "text-[#F5F2EB]" : "text-[#111113]"
                            }`}
                          >
                            {item.label}:
                          </span>{" "}
                          {item.detail}
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.footnote && (
                    <p
                      className={`mt-2.5 font-sans text-[13px] leading-relaxed sm:mt-3 sm:text-[14px] ${
                        isDark ? "text-[#8A8F98]" : "text-[#52525B]"
                      }`}
                    >
                      {section.footnote}
                    </p>
                  )}
                </section>
              ))}
            </div>

            {/* Footer metadata row */}
            <div
              className={`flex shrink-0 flex-col gap-1.5 border-t px-5 py-3.5 font-mono text-[9.5px] tracking-[0.12em] sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-4 sm:text-[10.5px] ${
                isDark
                  ? "border-[#F4F4F5]/[0.1] text-[#8A8F98]"
                  : "border-[#18181B]/[0.1] text-[#52525B]"
              }`}
            >
              <span className="uppercase">
                Last updated: {privacy.lastUpdated}
              </span>
              <a
                href={privacy.developerCredit.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-fit tracking-[0.04em] normal-case underline-offset-4 transition-colors duration-200 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isDark
                    ? "text-[#8A8F98] hover:text-[#F5F2EB] focus-visible:outline-[#F5F2EB]"
                    : "text-[#52525B] hover:text-[#111113] focus-visible:outline-[#111113]"
                }`}
              >
                {privacy.developerCredit.label}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

