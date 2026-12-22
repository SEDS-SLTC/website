"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  COMING_SOON_CONTENT,
  type ComingSoonTheme,
} from "@/features/coming-soon/data/comingSoon";

const EMAIL_PATTERN = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

type StatusKind = "idle" | "error" | "success" | "info";

export function NotifyForm({ theme }: { theme: ComingSoonTheme }) {
  const prefersReducedMotion = useReducedMotion();
  const { waitlist } = COMING_SOON_CONTENT;
  const isDark = theme === "dark";

  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusKind, setStatusKind] = useState<StatusKind>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const normalized = email.trim().toLowerCase();
    if (!EMAIL_PATTERN.test(normalized)) {
      setStatusKind("error");
      setStatusMessage(waitlist.invalidEmailMessage);
      return;
    }

    setIsSubmitting(true);
    setStatusKind("idle");
    setStatusMessage(null);

    try {
      const response = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalized, website }),
      });

      const data = (await response.json().catch(() => null)) as {
        status?: string;
        message?: string;
        error?: string;
      } | null;

      if (response.status === 201) {
        setStatusKind("success");
        setStatusMessage(
          data?.message ?? "You are on the launch list. We will notify you when we go live."
        );
        setEmail("");
        return;
      }

      if (response.status === 200) {
        setStatusKind("info");
        setStatusMessage(
          data?.message ?? "You are already on the SEDS SLTC launch list."
        );
        setEmail("");
        return;
      }

      setStatusKind("error");
      if (response.status === 429) {
        setStatusMessage(
          data?.error ?? "Too many requests. Please try again later."
        );
      } else if (response.status === 400) {
        setStatusMessage(data?.error ?? waitlist.invalidEmailMessage);
      } else {
        setStatusMessage(
          data?.error ?? "Unable to save your email right now. Please try again shortly."
        );
      }
    } catch {
      setStatusKind("error");
      setStatusMessage("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="waitlist"
      aria-label="Launch notification waitlist"
      className="mx-auto w-full max-w-[480px]"
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className={`flex flex-col gap-2.5 rounded-2xl border p-2.5 backdrop-blur-md transition-colors duration-300 sm:h-[54px] sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:p-1.5 ${
          isDark
            ? "border-[#F4F4F5]/[0.12] bg-[#09090B]/75"
            : "border-[#18181B]/[0.12] bg-[#F2F2F0]/85"
        }`}
      >
        <label htmlFor="waitlist-email" className="sr-only">
          Email address
        </label>

        {/* Honeypot anti-spam field */}
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <input
          id="waitlist-email"
          name="email"
          type="email"
          autoComplete="email"
          disabled={isSubmitting}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (statusKind !== "idle") {
              setStatusKind("idle");
              setStatusMessage(null);
            }
          }}
          placeholder={waitlist.placeholder}
          aria-invalid={statusKind === "error" ? "true" : undefined}
          aria-describedby={statusMessage ? "waitlist-status" : undefined}
          className={`waitlist-input h-11 min-h-[44px] w-full min-w-0 rounded-xl border border-transparent px-4 py-2.5 font-sans text-base leading-normal transition-colors duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:h-full sm:min-h-0 sm:flex-1 sm:rounded-full sm:border-0 sm:bg-transparent sm:py-0 sm:text-sm ${
            isDark
              ? "bg-white/[0.05] text-[#F5F2EB] placeholder:text-[#8A8F98] focus:border-white/20 focus-visible:ring-2 focus-visible:ring-[#F4F4F5]/20"
              : "bg-black/[0.04] text-[#111113] placeholder:text-[#52525B] focus:border-black/20 focus-visible:ring-2 focus-visible:ring-[#18181B]/15"
          }`}
        />

        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={prefersReducedMotion || isSubmitting ? undefined : { scale: 1.02 }}
          whileTap={prefersReducedMotion || isSubmitting ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className={`group inline-flex h-11 min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-5 font-sans text-xs font-medium tracking-[0.01em] transition-[background-color,color,opacity] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:h-full sm:min-h-0 sm:w-auto sm:rounded-full ${
            isDark
              ? "bg-[#F5F2EB] text-[#09090B] hover:bg-white focus-visible:outline-[#F5F2EB]"
              : "bg-[#111113] text-[#F2F2F0] hover:bg-black focus-visible:outline-[#111113]"
          }`}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              <span>{waitlist.submittingLabel}</span>
            </>
          ) : (
            <>
              <span>{waitlist.buttonLabel}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </motion.button>
      </form>

      <div
        id="waitlist-status"
        role="status"
        aria-live="polite"
        className="mt-2 min-h-[1rem] text-center sm:mt-3 sm:min-h-[1.25rem]"
      >
        {statusMessage && (
          <p
            className={`inline-flex items-center justify-center gap-1.5 font-sans text-[12px] tracking-[0.01em] ${
              statusKind === "error"
                ? isDark
                  ? "text-rose-400/90"
                  : "text-rose-600/90"
                : isDark
                  ? "text-[#F5F2EB]"
                  : "text-[#111113]"
            }`}
          >
            {(statusKind === "success" || statusKind === "info") && (
              <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
            )}
            <span>{statusMessage}</span>
          </p>
        )}
      </div>
    </section>
  );
}
