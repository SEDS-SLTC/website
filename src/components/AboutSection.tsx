
import Image from "next/image";
import { MapPin, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "./Reveal";

export function AboutSection() {
  const about = SITE_CONFIG.about;

  return (
    <section
      id="about"
      className="relative z-10 border-t border-white/5 py-8 sm:py-10 lg:py-9"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">

          {/* Visual */}
          <Reveal className="relative h-full lg:col-span-5">
            <div className="relative h-full min-h-[270px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A1020] shadow-[0_20px_60px_rgba(0,0,0,0.45)] sm:min-h-[320px]">
              <Image
                src={about.image}
                alt={about.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050711]/80 via-transparent to-blue-500/10" />
            </div>
          </Reveal>

          {/* About Content */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="font-mono text-[9px] tracking-[0.22em] text-blue-400 uppercase">
              {about.identifier}
            </p>

            <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {about.heading}
            </h2>

            <div className="mt-3 h-px w-12 bg-gradient-to-r from-blue-500 to-transparent" />

            {/* Description */}
            <div className="mt-4 space-y-2.5 text-[11px] leading-[1.75] text-slate-300 sm:text-xs">
              <p>
                Students for the Exploration and Development of Space (SEDS)
                is an independent, student-based international organization
                dedicated to promoting the exploration and development of
                space.
              </p>

              <p>
                SEDS SLTC is the SEDS chapter of Sri Lanka Technological
                Campus, bringing together highly motivated students from
                diverse academic disciplines who share a passion for
                advancing space exploration and development as a field of
                science.
              </p>

              <p>
                Based at the satellite station premises in Padukka, Sri Lanka,
                SEDS SLTC members actively contribute to projects and
                initiatives carried out by the wider SEDS community.
              </p>
            </div>

            {/* Organization Information Card */}
            <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-md">

              {/* Card Header */}
              <div className="flex items-center gap-2.5 border-b border-white/10 px-3.5 py-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-400/10">
                  <MapPin className="h-3.5 w-3.5 text-blue-400" />
                </div>

                <div>
                  <h3 className="text-[11px] font-semibold text-white sm:text-xs">
                    Organization Information
                  </h3>

                  <p className="font-mono text-[8px] tracking-[0.15em] text-slate-500 uppercase">
                    SEDS SLTC · EST. 2020
                  </p>
                </div>
              </div>

              {/* Organization Details */}
              <div className="grid grid-cols-2 gap-x-5 gap-y-4 px-3.5 py-3.5">
                <div>
                  <p className="font-mono text-[8px] tracking-[0.14em] text-slate-500 uppercase">
                    Industry
                  </p>

                  <p className="mt-1 text-[11px] leading-4 text-slate-200 sm:text-xs">
                    {about.industry}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[8px] tracking-[0.14em] text-slate-500 uppercase">
                    Organization Type
                  </p>

                  <p className="mt-1 text-[11px] text-slate-200 sm:text-xs">
                    {about.organizationType}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[8px] tracking-[0.14em] text-slate-500 uppercase">
                    Headquarters
                  </p>

                  <p className="mt-1 text-[11px] text-slate-200 sm:text-xs">
                    {about.headquarters}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[8px] tracking-[0.14em] text-slate-500 uppercase">
                    Founded
                  </p>

                  <p className="mt-1 text-[11px] text-slate-200 sm:text-xs">
                    {about.founded}
                  </p>
                </div>
              </div>

              {/* Primary Location */}
              <div className="border-t border-white/10 bg-white/[0.02] px-3.5 py-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[8px] tracking-[0.14em] text-slate-500 uppercase">
                      Primary Location
                    </p>

                    <p className="mt-0.5 text-[11px] font-medium text-white">
                      {about.location.name}
                    </p>

                    <p className="mt-0.5 text-[9px] text-slate-400">
                      {about.location.address}
                    </p>
                  </div>

                  <a
                    href={about.location.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-blue-400/20 bg-blue-400/5 px-2.5 py-1.5 text-[9px] font-medium text-blue-400 transition-colors hover:border-blue-400/40 hover:bg-blue-400/10 hover:text-blue-300"
                  >
                    Get Directions
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
