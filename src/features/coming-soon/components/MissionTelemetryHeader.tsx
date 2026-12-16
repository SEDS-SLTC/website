import Image from "next/image";
import { COMING_SOON_CONTENT } from "@/features/coming-soon/data/comingSoon";

export function MissionTelemetryHeader() {
  const { assets, header } = COMING_SOON_CONTENT;

  return (
    <header className="relative z-10 border-b border-white/10 bg-[#03050B]/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <Image
            src={assets.logoSrc}
            alt={assets.logoAlt}
            width={168}
            height={65}
            priority
            className="h-10 w-auto object-contain sm:h-11"
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.18em] text-[#9FB0C8] uppercase">
          <span className="flex items-center gap-2 text-[#CBD5E1]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#E6B86A]/45" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E6B86A]" />
            </span>
            {header.stationLabel}
          </span>
          <span className="hidden h-3 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
          <span className="tabular-nums">{header.coordinates}</span>
          <span className="hidden h-3 w-px bg-white/15 md:inline-block" aria-hidden="true" />
          <span className="hidden text-[#7DD3FC] md:inline">{header.foundedBadge}</span>
        </div>
      </div>
    </header>
  );
}

