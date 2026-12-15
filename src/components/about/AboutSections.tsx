import Image from "next/image";
import {
  Building2,
  ExternalLink,
  FlaskConical,
  Globe,
  MapPin,
  Radio,
  Satellite,
  type LucideIcon,
} from "lucide-react";
import {
  ABOUT_PAGE_SECTIONS,
  type AboutSectionIcon,
} from "@/data/about";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

const ICON_MAP: Record<AboutSectionIcon, LucideIcon> = {
  Globe,
  Building2,
  Satellite,
  Radio,
  FlaskConical,
};

export function AboutSections() {
  const about = SITE_CONFIG.about;

  const orgSpecs = [
    { label: "Industry", value: about.industry },
    { label: "Organization Type", value: about.organizationType },
    { label: "Headquarters", value: about.headquarters },
    { label: "Founded", value: about.founded },
  ];

  return (
    <div className="relative z-10">
      {ABOUT_PAGE_SECTIONS.map((section, idx) => {
        const Icon = ICON_MAP[section.icon];
        const isReversed = idx % 2 === 1;

        return (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24 border-t border-white/[0.08] py-16 first:border-t-0 sm:py-20 lg:py-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              {/* Band 1: Vertically Balanced Two-Column Narrative & Visual Split */}
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Visual Column */}
                <Reveal
                  className={`lg:col-span-5 ${isReversed ? "lg:order-2" : ""}`}
                >
                  <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#080D1A] shadow-[0_22px_64px_rgba(0,0,0,0.48)]">
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={section.image}
                        alt={section.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover object-center"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050B]/85 via-transparent to-[#4F9CF9]/[0.06]" />

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-3.5 left-3.5 h-3.5 w-3.5 border-t border-l border-white/30"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-3.5 right-3.5 h-3.5 w-3.5 border-t border-r border-white/30"
                      />
                    </div>

                    {section.imageCaption && (
                      <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#050914]/90 px-4 py-3 font-mono text-[11px] tracking-[0.16em] text-[#9FB0C8] uppercase">
                        <span>{section.imageCaption}</span>
                        <span className="tabular-nums text-[#7DD3FC]">
                          {section.number}
                        </span>
                      </div>
                    )}
                  </div>
                </Reveal>

                {/* Core Narrative Column */}
                <Reveal
                  delay={0.06}
                  className={`lg:col-span-7 ${isReversed ? "lg:order-1" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#7DD3FC]/30 bg-[#4F9CF9]/10 text-[#7DD3FC]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs tracking-[0.2em] text-[#7DD3FC] uppercase tabular-nums">
                      {section.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-6 bg-gradient-to-r from-[#7DD3FC]/70 to-transparent"
                    />
                    <span className="font-mono text-[11px] tracking-[0.18em] text-[#9FB0C8] uppercase">
                      {section.label}
                    </span>
                  </div>

                  <h2 className="mt-4 font-heading text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-[#F4F7FB] sm:text-4xl">
                    {section.title}
                  </h2>

                  <p className="mt-4 max-w-2xl text-base leading-[1.72] font-medium text-[#F4F7FB]/95 sm:text-[17px]">
                    {section.lead}
                  </p>

                  <div className="mt-3.5 max-w-2xl space-y-3.5 text-[15px] leading-[1.75] text-[#CBD5E1] sm:text-base">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {/* External Ground Station Booking Call-to-Action */}
                  {section.showBookingCta && (
                    <div className="mt-6">
                      <a
                        href={SITE_CONFIG.groundStationBooking.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2.5 rounded-lg border border-[#7DD3FC]/45 bg-[#4F9CF9]/14 px-6 py-3 text-sm font-semibold text-[#BAE6FD] transition-all duration-200 hover:border-[#7DD3FC]/80 hover:bg-[#4F9CF9]/24 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                      >
                        <span>
                          {SITE_CONFIG.groundStationBooking.sectionLabel}
                        </span>
                        <ExternalLink
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  )}
                </Reveal>
              </div>

              {/* Band 2A: Full-Width Architectural Highlights Strip */}
              {section.highlights && section.highlights.length > 0 && (
                <Reveal delay={0.08} className="mt-10 border-t border-white/10 pt-8">
                  {section.highlightsTitle && (
                    <h3 className="font-mono text-xs tracking-[0.2em] text-[#7DD3FC] uppercase">
                      {section.highlightsTitle}
                    </h3>
                  )}

                  <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
                    {section.highlights.map((item, hIdx) => (
                      <li
                        key={item}
                        className="flex flex-col gap-2 border-l border-white/12 pl-4"
                      >
                        <span className="font-mono text-[11px] tracking-[0.16em] tabular-nums text-[#7DD3FC]">
                          {String(hIdx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm leading-[1.68] text-[#CBD5E1]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}

              {/* Band 2B: Full-Width Institutional Metadata Strip (About SEDS SLTC) */}
              {section.showOrgMetadata && (
                <Reveal delay={0.08} className="mt-10 border-t border-b border-white/10">
                  <dl className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
                    {orgSpecs.map((spec, sIdx) => (
                      <div
                        key={spec.label}
                        className={`py-5 ${
                          sIdx > 0 ? "lg:border-l lg:border-white/10 lg:pl-6" : ""
                        } ${sIdx < orgSpecs.length - 1 ? "lg:pr-6" : ""} ${
                          sIdx % 2 === 1 ? "sm:border-l sm:border-white/10 sm:pl-6 lg:border-l" : "sm:pr-6"
                        } ${sIdx >= 2 ? "sm:border-t sm:border-white/10 lg:border-t-0" : ""}`}
                      >
                        <dt className="font-mono text-[11px] tracking-[0.18em] text-[#9FB0C8] uppercase">
                          {spec.label}
                        </dt>
                        <dd className="mt-1.5 text-sm leading-snug font-medium text-[#F4F7FB] sm:text-[15px]">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              )}

              {/* Band 2C: Full-Width Padukka Ground Station Location Bar */}
              {section.showLocationCard && (
                <Reveal delay={0.08} className="mt-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/12 bg-[#080D1A]/75 px-5 py-4 backdrop-blur-sm sm:px-6">
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#4F9CF9]/25 bg-[#4F9CF9]/10 text-[#7DD3FC]">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                      </div>

                      <div>
                        <p className="font-mono text-[11px] tracking-[0.18em] text-[#9FB0C8] uppercase">
                          {SITE_CONFIG.brand.locationIdentifier} ·{" "}
                          <span className="tabular-nums text-[#7DD3FC]">
                            {SITE_CONFIG.brand.coordinates}
                          </span>
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#F4F7FB] sm:text-[15px]">
                          {about.location.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#9FB0C8] sm:text-[13px]">
                          {about.location.address}
                        </p>
                      </div>
                    </div>

                    <a
                      href={about.location.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-medium tracking-wider text-[#F4F7FB] uppercase transition-all hover:border-[#7DD3FC]/50 hover:bg-[#4F9CF9]/10 hover:text-[#7DD3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                    >
                      <span>Get Directions</span>
                      <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </Reveal>
              )}

              {/* Band 2D: Supporting Facility Photograph Strip */}
              {section.photos && section.photos.length > 0 && (
                <Reveal delay={0.1} className="mt-8">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {section.photos.map((photo) => (
                      <figure
                        key={`${section.id}-${photo.alt}`}
                        className="overflow-hidden rounded-2xl border border-white/10 bg-[#080D1A]"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050914]">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, 48vw"
                            className="object-cover object-center"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050B]/70 via-transparent to-transparent" />
                        </div>
                        {photo.caption && (
                          <figcaption className="border-t border-white/[0.08] px-4 py-3 font-mono text-[11px] tracking-[0.14em] text-[#9FB0C8] uppercase">
                            {photo.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
