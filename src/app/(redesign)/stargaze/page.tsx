import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  ChevronRight,
  ExternalLink,
  Sparkles,
  Star,
} from "lucide-react";
import { STARGAZE_EVENT, STARGAZE_PAST_PHOTOS } from "@/data/events";
import { StargazePhotoMarquee } from "@/components/stargaze/StargazePhotoMarquee";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "STARGAZE",
  description: STARGAZE_EVENT.description,
};

export default function StargazePage() {
  const event = STARGAZE_EVENT;

  return (
    <>
      {/* A. Stargaze Introduction / Hero */}
      <section className="relative z-10 overflow-hidden border-b border-white/[0.08] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
        {/* Background Night-Sky Imagery */}
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={event.image}
            alt={event.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#03050B]/88 via-[#03050B]/68 to-[#03050B]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#03050B]/90 via-[#03050B]/55 to-transparent" />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(50% 60% at 85% 15%, rgba(230, 184, 106, 0.16) 0%, rgba(3, 5, 11, 0) 72%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#9FB0C8] uppercase">
                <li>
                  <Link
                    href="/"
                    className="transition-colors hover:text-[#F4F7FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B86A]"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3 w-3 text-white/30" />
                </li>
                <li aria-current="page" className="text-[#E6B86A]">
                  Stargaze
                </li>
              </ol>
            </nav>

            <div className="mt-6">
              <span className="inline-flex items-center gap-2 rounded-md border border-[#E6B86A]/35 bg-[#E6B86A]/10 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-[#F6D8A4] uppercase backdrop-blur-md">
                <Sparkles
                  className="h-3.5 w-3.5 text-[#E6B86A]"
                  aria-hidden="true"
                />
                {event.label}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-4xl font-bold tracking-[0.06em] text-[#F4F7FB] sm:text-6xl lg:text-[4.75rem]">
              {event.name}
            </h1>

            <p className="mt-2.5 font-mono text-xs tracking-[0.2em] text-[#E6B86A] uppercase sm:text-sm">
              {event.subtitle}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-[1.78] text-[#CBD5E1] sm:text-lg">
              {event.description}
            </p>

            {event.externalUrl && (
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={event.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-lg bg-[#F4F7FB] px-6 py-3.5 text-sm font-semibold text-[#03050B] transition-all duration-200 hover:bg-[#FDEBC8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B86A]"
                >
                  <span>{event.ctaLabel}</span>
                  <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* B. Event Details */}
      <section
        id="details"
        className="relative z-10 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Purpose & About Narrative */}
            <Reveal className="space-y-10 lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.22em] uppercase">
                  <span className="tabular-nums text-[#E6B86A]">01</span>
                  <span
                    aria-hidden="true"
                    className="h-px w-7 bg-gradient-to-r from-[#E6B86A]/75 to-transparent"
                  />
                  <span className="text-[#9FB0C8]">EVENT DETAILS</span>
                </div>

                <h2 className="mt-3.5 font-heading text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-[#F4F7FB] sm:text-4xl">
                  {event.aboutTitle}
                </h2>

                <p className="mt-5 text-[15px] leading-[1.78] text-[#CBD5E1] sm:text-base">
                  {event.aboutDescription}
                </p>
              </div>

              <div className="border-t border-white/10 pt-8">
                <h3 className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#E6B86A] uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Purpose &amp; Vision
                </h3>
                <p className="mt-3.5 text-[15px] leading-[1.78] text-[#CBD5E1] sm:text-base">
                  {event.purpose}
                </p>
              </div>
            </Reveal>

            {/* Highlights List */}
            {event.highlights.length > 0 && (
              <Reveal delay={0.08} className="lg:col-span-5">
                <div className="rounded-2xl border border-white/12 bg-[#080D1A]/80 p-6 sm:p-7">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <h3 className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#E6B86A] uppercase">
                      <Star className="h-3.5 w-3.5" aria-hidden="true" />
                      Event Highlights
                    </h3>
                    <span className="font-mono text-[11px] tabular-nums text-[#9FB0C8]">
                      01–{String(event.highlights.length).padStart(2, "0")}
                    </span>
                  </div>

                  <ul className="mt-4 divide-y divide-white/[0.08]">
                    {event.highlights.map((highlight, idx) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3.5 py-3.5 text-sm leading-relaxed text-[#CBD5E1] first:pt-1 last:pb-0"
                      >
                        <span className="mt-0.5 font-mono text-[11px] tabular-nums text-[#E6B86A]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* C. Awards & Achievements (Two Equal Centered Award Cards) */}
      {event.awards.length > 0 && (
        <section
          id="awards"
          className="relative z-10 border-t border-white/[0.08] py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.22em] uppercase">
                <span className="tabular-nums text-[#E6B86A]">02</span>
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-white/20"
                />
                <span className="inline-flex items-center gap-1.5 text-[#9FB0C8]">
                  <Award
                    className="h-3.5 w-3.5 text-[#E6B86A]"
                    aria-hidden="true"
                  />
                  AWARDS &amp; ACHIEVEMENTS
                </span>
              </div>

              <h2 className="mt-4 font-heading text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-[#F4F7FB] sm:text-4xl">
                Recognition &amp; Awards
              </h2>

              <p className="mt-3.5 text-[15px] leading-[1.7] text-[#9FB0C8] sm:text-base">
                Honors received in recognition of STARGAZE and its impact on
                astronomy and space science outreach.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-12">
              <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
                {event.awards.map((award) => (
                  <article
                    key={award.id}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#080D1A]/85 transition-all duration-300 hover:-translate-y-1 hover:border-[#E6B86A]/45 hover:bg-[#0B1224]"
                  >
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-white/10 bg-[#050914]">
                      <Image
                        src={award.image}
                        alt={award.imageAlt}
                        fill
                        sizes="(max-width: 640px) 92vw, 440px"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D1A]/80 via-transparent to-transparent" />

                      {award.year && (
                        <span className="absolute top-3.5 right-3.5 rounded-md border border-[#E6B86A]/35 bg-[#03050B]/75 px-2.5 py-1 font-mono text-[11px] tracking-[0.14em] text-[#F6D8A4] uppercase backdrop-blur-md">
                          {award.year}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col items-center p-6 text-center">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6B86A]/35 bg-[#E6B86A]/10 text-[#E6B86A]">
                        <Award className="h-4 w-4" aria-hidden="true" />
                      </span>

                      <h3 className="mt-4 font-heading text-lg font-semibold text-[#F4F7FB] sm:text-xl">
                        {award.title}
                      </h3>

                      <p className="mt-2.5 flex-1 text-sm leading-[1.7] text-[#9FB0C8]">
                        {award.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* D. Past Stargaze Events — Continuous Horizontal Photo Showcase */}
      <StargazePhotoMarquee photos={STARGAZE_PAST_PHOTOS} />
    </>
  );
}
