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
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.2 }}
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
                : { opacity: 0, scale: 0.97, y: 8 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98, y: 6 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.12 : 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`flex max-h-[min(82dvh,640px)] w-full max-w-[540px] flex-col overflow-hidden rounded-2xl border shadow-2xl ${
              isDark
                ? "border-[#F4F4F5]/[0.14] bg-[#0D0D10]/95 text-[#F5F2EB]"
                : "border-[#18181B]/[0.14] bg-[#F7F7F5]/95 text-[#111113]"
            }`}
          >
            {/* Header */}
            <div
              className={`flex shrink-0 items-start justify-between gap-4 border-b px-5 py-4 sm:px-6 ${
                isDark ? "border-[#F4F4F5]/[0.1]" : "border-[#18181B]/[0.1]"
              }`}
            >
              <div>
                <p
                  className={`font-mono text-[9.5px] tracking-[0.14em] uppercase ${
                    isDark ? "text-[#8A8F98]" : "text-[#52525B]"
                  }`}
                >
                  {privacy.eyebrow}
                </p>
                <h2
                  id="privacy-policy-title"
                  className="mt-1 font-heading text-lg font-semibold tracking-[-0.02em] sm:text-xl"
                >
                  {privacy.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close privacy policy"
                className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isDark
                    ? "border-[#F4F4F5]/[0.12] text-[#8A8F98] hover:border-[#F4F4F5]/30 hover:text-[#F5F2EB] focus-visible:outline-[#F5F2EB]"
                    : "border-[#18181B]/[0.12] text-[#52525B] hover:border-[#18181B]/30 hover:text-[#111113] focus-visible:outline-[#111113]"
                }`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable body */}
            <div
              className={`privacy-modal-scroll min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6 ${
                isDark
                  ? "privacy-modal-scroll-dark"
                  : "privacy-modal-scroll-light"
              }`}
            >
              {privacy.sections.map((section) => (
                <section key={section.heading}>
                  <h3
                    className={`font-mono text-[10px] font-medium tracking-[0.12em] uppercase ${
                      isDark ? "text-[#F5F2EB]" : "text-[#111113]"
                    }`}
                  >
                    {section.heading}
                  </h3>
                  <p
                    className={`mt-1.5 font-sans text-[13.5px] leading-[1.6] ${
                      isDark ? "text-[#A1A1AA]" : "text-[#52525B]"
                    }`}
                  >
                    {renderSectionBody(section.body)}
                  </p>
                </section>
              ))}
            </div>

            {/* Footer */}
            <div
              className={`flex shrink-0 items-center justify-between gap-4 border-t px-5 py-3.5 sm:px-6 ${
                isDark ? "border-[#F4F4F5]/[0.1]" : "border-[#18181B]/[0.1]"
              }`}
            >
              <div
                className={`flex flex-col gap-1 font-mono text-[9.5px] tracking-[0.12em] sm:flex-row sm:items-center sm:gap-2.5 ${
                  isDark ? "text-[#8A8F98]" : "text-[#52525B]"
                }`}
              >
                <span className="uppercase">
                  Last updated: {privacy.lastUpdated}
                </span>
                <span aria-hidden="true" className="hidden opacity-45 sm:inline">
                  ·
                </span>
                <a
                  href={privacy.developerCredit.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`normal-case tracking-[0.04em] underline-offset-4 transition-colors duration-200 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isDark
                      ? "text-[#8A8F98] hover:text-[#F5F2EB] focus-visible:outline-[#F5F2EB]"
                      : "text-[#52525B] hover:text-[#111113] focus-visible:outline-[#111113]"
                  }`}
                >
                  {privacy.developerCredit.label}
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className={`cursor-pointer rounded-full px-4 py-1.5 font-sans text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isDark
                    ? "bg-[#F5F2EB] text-[#09090B] hover:bg-white focus-visible:outline-[#F5F2EB]"
                    : "bg-[#111113] text-[#F2F2F0] hover:bg-black focus-visible:outline-[#111113]"
                }`}
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

