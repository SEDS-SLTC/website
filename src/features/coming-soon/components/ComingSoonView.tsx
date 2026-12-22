"use client";

import { useState } from "react";
import { EclipseHeader } from "@/features/coming-soon/components/EclipseHeader";
import { HalftoneBackdrop } from "@/features/coming-soon/components/HalftoneBackdrop";
import { NotifyForm } from "@/features/coming-soon/components/NotifyForm";
import { PrivacyPolicyModal } from "@/features/coming-soon/components/PrivacyPolicyModal";
import { SocialIconLinks } from "@/features/coming-soon/components/SocialIconLinks";
import {
  COMING_SOON_CONTENT,
  type ComingSoonTheme,
} from "@/features/coming-soon/data/comingSoon";

const CORNER_CROSSHAIRS = [
  "top-3 left-3",
  "top-3 right-3",
  "bottom-3 left-3",
  "bottom-3 right-3",
] as const;

export function ComingSoonView() {
  const [theme, setTheme] = useState<ComingSoonTheme>("dark");
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const { hero, footer, privacy } = COMING_SOON_CONTENT;
  const isDark = theme === "dark";

  const hasTrailingPeriod = hero.headline.endsWith(".");
  const stem = hasTrailingPeriod ? hero.headline.slice(0, -1) : hero.headline;
  const words = stem.split(" ");
  let charCounter = 0;

  return (
    <div
      data-coming-soon-theme={theme}
      className={`coming-soon-viewport relative flex min-h-[100dvh] h-[100dvh] w-full max-w-full flex-col justify-between overflow-hidden bg-transparent transition-colors duration-300 ${
        isDark ? "text-[#F5F2EB]" : "text-[#111113]"
      }`}
    >
      <a
        href="#main-content"
        className={`sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:border focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:tracking-[0.14em] focus:uppercase focus:shadow-lg ${
          isDark
            ? "focus:border-[#F4F4F5]/30 focus:bg-[#09090B] focus:text-[#F5F2EB]"
            : "focus:border-[#18181B]/30 focus:bg-[#F2F2F0] focus:text-[#111113]"
        }`}
      >
        Skip to main content
      </a>

      <HalftoneBackdrop theme={theme} />

      {/* Faint viewport corner crosshair ticks */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 hidden sm:block">
        {CORNER_CROSSHAIRS.map((pos) => (
          <span
            key={pos}
            className={`absolute ${pos} h-2.5 w-2.5 opacity-[0.08]`}
          >
            <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
            <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-current" />
          </span>
        ))}
      </div>

      <EclipseHeader theme={theme} />

      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-10 mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-5 py-3 text-center outline-none sm:px-8 sm:py-6 lg:px-10 lg:py-0"
      >
        <h1
          aria-label={hero.headline}
          className="max-w-full font-pixel-display text-[clamp(2.05rem,9.4vw,2.7rem)] leading-[1.04] font-normal tracking-[0.04em] sm:text-[clamp(3.15rem,7.4vw,4.4rem)] lg:text-[clamp(3.4rem,5.7vw,5.2rem)]"
        >
          <span aria-hidden="true">
            {words.map((word, wordIdx) => {
              const isLastWord = wordIdx === words.length - 1;
              return (
                <span key={`${word}-${wordIdx}`}>
                  {wordIdx > 0 && " "}
                  <span className="inline-flex whitespace-nowrap">
                    {Array.from(word).map((char, localIdx) => {
                      const idx = charCounter++;
                      return (
                        <span
                          key={`${char}-${localIdx}`}
                          className="headline-char-in motion-reduce:animate-none"
                          style={{ animationDelay: `${160 + idx * 28}ms` }}
                        >
                          <span
                            className={`${
                              isDark
                                ? "headline-shimmer-dark"
                                : "headline-shimmer-light"
                            } motion-reduce:animate-none`}
                            style={{ animationDelay: `${0.9 + idx * 0.045}s` }}
                          >
                            {char}
                          </span>
                        </span>
                      );
                    })}
                    {isLastWord && hasTrailingPeriod && (
                      <span
                        className="headline-char-in motion-reduce:animate-none"
                        style={{ animationDelay: `${160 + charCounter * 28}ms` }}
                      >
                        <span className="headline-cursor-blink motion-reduce:animate-none">
                          .
                        </span>
                      </span>
                    )}
                  </span>
                </span>
              );
            })}
          </span>
        </h1>

        <p
          className="boot-fade-up motion-reduce:animate-none mx-auto mt-3 max-w-[32ch] text-center font-sans text-[13.5px] leading-[1.5] opacity-75 transition-colors duration-300 sm:mt-4 sm:max-w-[46ch] sm:text-[15px] sm:leading-[1.6] md:text-[16px]"
          style={{ animationDelay: "340ms" }}
        >
          {hero.subtitle}
        </p>

        <div
          className="boot-fade-up motion-reduce:animate-none waitlist-hero-gap mt-5 w-full sm:mt-8"
          style={{ animationDelay: "420ms" }}
        >
          <NotifyForm theme={theme} />
        </div>
      </main>

      <footer className="relative z-20 w-full">
        {/* Animated hairline top divider */}
        <span
          aria-hidden="true"
          className={`boot-line-draw motion-reduce:animate-none pointer-events-none absolute inset-x-0 top-0 h-px transition-colors duration-300 ${
            isDark ? "bg-[#F4F4F5]/[0.08]" : "bg-[#18181B]/[0.08]"
          }`}
          style={{ animationDelay: "140ms" }}
        />

        <div
          className="boot-fade-up motion-reduce:animate-none mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-3 sm:pb-5 md:grid md:grid-cols-3 md:items-center md:gap-3 md:px-8 md:py-4 lg:px-10"
          style={{ animationDelay: "480ms" }}
        >
          {/* Row 1 on mobile: theme toggle + socials; unwraps on md+ grid */}
          <div className="mx-auto flex w-full max-w-[360px] items-center justify-between gap-3 md:contents">
            {/* Centered Dark | Light theme toggle pill */}
            <div
              role="group"
              aria-label="Color theme"
              className={`inline-flex shrink-0 items-center rounded-full border p-0.5 font-mono text-[10px] tracking-[0.1em] backdrop-blur-md transition-colors duration-300 md:order-2 md:mx-auto ${
                isDark
                  ? "border-[#F4F4F5]/[0.12] bg-[#09090B]/70"
                  : "border-[#18181B]/[0.12] bg-[#F2F2F0]/80"
              }`}
            >
              {(["dark", "light"] as const).map((option) => {
                const active = theme === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTheme(option)}
                    className={`cursor-pointer rounded-full px-3 py-1 capitalize transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-3.5 ${
                      active
                        ? isDark
                          ? "bg-[#F4F4F5]/[0.14] text-[#F5F2EB] focus-visible:outline-[#F5F2EB]"
                          : "bg-[#18181B]/[0.12] text-[#111113] focus-visible:outline-[#111113]"
                        : isDark
                          ? "text-[#8A8F98] hover:text-[#F5F2EB] focus-visible:outline-[#F5F2EB]"
                          : "text-[#52525B] hover:text-[#111113] focus-visible:outline-[#111113]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <SocialIconLinks socials={footer.socials} theme={theme} />
          </div>

          {/* Row 2 on mobile: legal footer; left column on md+ grid */}
          <div
            className={`mx-auto mt-3 flex w-full max-w-[360px] items-center justify-between gap-2 border-t pt-3 font-mono text-[9.5px] tracking-[0.05em] uppercase opacity-75 transition-colors duration-300 min-[400px]:text-[10.5px] sm:text-[11px] md:order-1 md:mx-0 md:mt-0 md:max-w-none md:justify-start md:border-t-0 md:pt-0 md:text-left md:text-[10px] md:tracking-[0.14em] md:opacity-100 ${
              isDark
                ? "border-[#F4F4F5]/[0.08] text-[#8A8F98]"
                : "border-[#18181B]/[0.08] text-[#52525B]"
            }`}
          >
            <span className="whitespace-nowrap">{footer.est}</span>
            <span aria-hidden="true" className="hidden opacity-45 md:inline">
              ·
            </span>
            <button
              type="button"
              onClick={() => setIsPrivacyOpen(true)}
              className={`shrink-0 cursor-pointer whitespace-nowrap underline decoration-current/35 underline-offset-4 transition-colors duration-200 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isDark
                  ? "hover:text-[#F5F2EB] focus-visible:outline-[#F5F2EB]"
                  : "hover:text-[#111113] focus-visible:outline-[#111113]"
              }`}
            >
              {privacy.triggerLabel}
            </button>
          </div>
        </div>
      </footer>

      <PrivacyPolicyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
        theme={theme}
      />
    </div>
  );
}
