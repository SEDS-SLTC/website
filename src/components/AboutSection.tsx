import Image from "next/image";
import { ExternalLink, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutSection() {
  const about = SITE_CONFIG.about;
  const paragraphs = about.description.split(/(?<=\.)\s+/);

  const specs = [
    { label: "Industry", value: about.industry },
    { label: "Organization Type", value: about.organizationType },
    { label: "Headquarters", value: about.headquarters },
    { label: "Founded", value: about.founded },
  ];

  return (
    <section
      id="about"
      className="relative z-10 border-t border-white/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          label="ABOUT SEDS"
          title={about.heading}
        />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Framed Engineering Laboratory Visual */}
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#080D1A] shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
              <div className="relative aspect-[4/3] w-full lg:aspect-[4/4.5]">
                <Image
                  src={about.image}
                  alt={about.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050B]/90 via-transparent to-[#4F9CF9]/[0.06]" />

                {/* Subtle Architectural Corner Registration Marks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 left-3.5 h-3.5 w-3.5 border-t border-l border-white/30"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 right-3.5 h-3.5 w-3.5 border-t border-r border-white/30"
                />
              </div>

              {/* Telemetry Caption Strip */}
              <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#050914]/90 px-4 py-3 font-mono text-[11px] tracking-[0.16em] text-[#9FB0C8] uppercase">
                <span>SLTC Satellite Station</span>
                <span className="tabular-nums text-[#7DD3FC]">
                  EST. {about.founded}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Editorial Narrative & Institutional Dossier */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="space-y-4 text-[15px] leading-[1.78] text-[#CBD5E1] sm:text-base">
              {paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? "text-base text-[#F4F7FB] sm:text-[17px]" : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Precision Architectural Metadata Grid */}
            <div className="mt-9 border-t border-b border-white/10">
              <dl className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0">
                {specs.map((spec, idx) => (
                  <div
                    key={spec.label}
                    className={`py-4 sm:py-5 ${
                      idx % 2 === 0 ? "sm:pr-6" : "sm:border-l sm:border-white/10 sm:pl-6"
                    } ${idx >= 2 ? "sm:border-t sm:border-white/10" : ""}`}
                  >
                    <dt className="font-mono text-[11px] tracking-[0.18em] text-[#9FB0C8] uppercase">
                      {spec.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium leading-snug text-[#F4F7FB] sm:text-[15px]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Ground Station Location Bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#080D1A]/75 px-5 py-4 backdrop-blur-sm">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#4F9CF9]/25 bg-[#4F9CF9]/10 text-[#7DD3FC]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>

                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-[#9FB0C8] uppercase">
                    Primary Location
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#F4F7FB] sm:text-[15px]">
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
        </div>
      </div>
    </section>
  );
}
