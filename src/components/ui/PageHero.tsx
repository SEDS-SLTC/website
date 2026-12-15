import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface PageHeroProps {
  /** Short mono eyebrow label, e.g. "DIVISIONS". */
  label: string;
  title: string;
  description?: string;
  /** Optional extra content rendered under the description (e.g. in-page index links). */
  children?: ReactNode;
}

export function PageHero({ label, title, description, children }: PageHeroProps) {
  return (
    <section className="relative z-10 overflow-hidden border-b border-white/[0.08] pt-28 pb-12 sm:pt-32 sm:pb-14 lg:pt-36 lg:pb-16">
      {/* Subtle orbital arc framing (decorative) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 400"
        fill="none"
        className="pointer-events-none absolute -top-24 -right-40 h-[420px] w-[840px] opacity-[0.22] sm:-right-24"
      >
        <ellipse
          cx="400"
          cy="200"
          rx="380"
          ry="130"
          transform="rotate(-12 400 200)"
          stroke="#7DD3FC"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <circle
          cx="400"
          cy="200"
          r="170"
          stroke="#93C5FD"
          strokeOpacity="0.25"
          strokeWidth="1"
          strokeDasharray="4 10"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#9FB0C8] uppercase">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-[#F4F7FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3 w-3 text-white/30" />
              </li>
              <li aria-current="page" className="text-[#7DD3FC]">
                {label}
              </li>
            </ol>
          </nav>

          <h1 className="mt-5 max-w-3xl font-heading text-4xl leading-[1.05] font-bold tracking-[-0.03em] text-[#F4F7FB] sm:text-5xl lg:text-[3.75rem]">
            {title}
          </h1>

          {description && (
            <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[#CBD5E1] sm:text-lg">
              {description}
            </p>
          )}
        </div>

        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}
