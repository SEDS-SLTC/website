import { Mail, MapPin, Orbit } from "lucide-react";
import { ComingSoonBackdrop } from "@/features/coming-soon/components/ComingSoonBackdrop";
import { CopyEmailButton } from "@/features/coming-soon/components/CopyEmailButton";
import { MissionTelemetryHeader } from "@/features/coming-soon/components/MissionTelemetryHeader";
import { SatelliteOrbitVisual } from "@/features/coming-soon/components/SatelliteOrbitVisual";
import { COMING_SOON_CONTENT } from "@/features/coming-soon/data/comingSoon";

export function ComingSoonView() {
  const { hero, telemetry, contact, footer } = COMING_SOON_CONTENT;

  return (
    <div className="relative flex min-h-svh flex-col justify-between overflow-x-clip bg-[#03050B] text-[#F4F7FB]">
      <ComingSoonBackdrop />
      <MissionTelemetryHeader />

      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-10 outline-none sm:px-6 sm:py-14 lg:px-8"
      >
        <section
          aria-labelledby="coming-soon-heading"
          className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Editorial Mission Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7DD3FC]/30 bg-[#4F9CF9]/10 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.2em] text-[#BAE6FD] uppercase backdrop-blur-md">
              <Orbit className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
              <span>{hero.statusBadge}</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase">
              <span className="text-[#7DD3FC]">{hero.chapterEyebrow}</span>
              <span className="h-px w-6 bg-white/25" aria-hidden="true" />
              <span className="text-[#9FB0C8]">{hero.campusEyebrow}</span>
            </div>

            <p className="mt-2.5 text-sm font-medium tracking-[0.015em] text-[#CBD5E1] sm:text-[15px]">
              {hero.fullName}
            </p>

            <h1
              id="coming-soon-heading"
              className="mt-5 font-heading text-[2.6rem] leading-[1.03] font-bold tracking-[-0.03em] text-[#F4F7FB] sm:text-6xl lg:text-[4.5rem]"
            >
              {hero.headlinePrimary}
              <br />
              <span className="text-[#B8D4FA]">{hero.headlineAccent}</span>
            </h1>

            <p className="mt-3 font-mono text-xs tracking-[0.18em] text-[#E6B86A] uppercase">
              {hero.tagline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-[1.75] text-[#CBD5E1] sm:text-lg">
              {hero.description}
            </p>

            {/* Ground Station & Mission Control Metadata */}
            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {telemetry.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/10 bg-[#080D1A]/75 px-4 py-3.5 backdrop-blur-md"
                >
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#9FB0C8] uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1.5 flex items-start gap-2 text-sm font-medium text-[#F4F7FB]">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3FC]"
                      aria-hidden="true"
                    />
                    <span>{item.value}</span>
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#080D1A]/75 px-4 py-3.5 backdrop-blur-md">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#9FB0C8] uppercase">
                  {contact.label}
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-1 inline-flex items-center gap-2 font-mono text-sm text-[#7DD3FC] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
              </div>

              <CopyEmailButton email={contact.email} />
            </div>
          </div>

          {/* Orbital Satellite Visual */}
          <div className="lg:col-span-5">
            <SatelliteOrbitVisual />
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#02040A]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-5 text-xs text-[#9FB0C8] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>{footer.copyright}</p>
          <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#CBD5E1]">
            {footer.location}
          </p>
        </div>
      </footer>
    </div>
  );
}

