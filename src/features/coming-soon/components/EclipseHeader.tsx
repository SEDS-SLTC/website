import Image from "next/image";
import {
  COMING_SOON_CONTENT,
  type ComingSoonTheme,
} from "@/features/coming-soon/data/comingSoon";

export function EclipseHeader({ theme }: { theme: ComingSoonTheme }) {
  const { logo, descriptor, header } = COMING_SOON_CONTENT;
  const isDark = theme === "dark";
  const blendClass = isDark ? "mix-blend-screen" : "invert mix-blend-multiply";

  return (
    <header className="relative z-20 w-full">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-8 sm:py-4 lg:px-10">
        {/* Brand lockup */}
        <div className="flex min-w-0 items-center gap-3 pb-3 sm:gap-4 sm:pb-0">
          <div
            className="logo-settle motion-reduce:animate-none relative shrink-0"
            style={{ animationDelay: "80ms" }}
          >
            {/* Static base layer: dish, orbit ring, and SEDS SLTC wordmark */}
            <Image
              src={logo.baseSrc}
              alt={logo.alt}
              width={512}
              height={409}
              priority
              loading="eager"
              decoding="async"
              className={`block h-8 w-auto object-contain transition-[filter] duration-300 motion-reduce:transition-none sm:h-10 ${blendClass}`}
            />

            {/* Silhouette-masked diagonal luminance glint over base mark */}
            <span
              aria-hidden="true"
              className="logo-sheen-mask motion-reduce:hidden"
            />

            {/* Isolated satellite layer with gentle 3D attitude & drift animation */}
            <Image
              src={logo.satelliteSrc}
              alt=""
              aria-hidden="true"
              width={512}
              height={409}
              priority
              loading="eager"
              decoding="async"
              className={`logo-sat-3d motion-reduce:animate-none pointer-events-none absolute inset-0 h-full w-full object-contain transition-[filter] duration-300 motion-reduce:transition-none ${blendClass}`}
            />
          </div>

          <div
            className={`boot-fade-up motion-reduce:animate-none min-w-0 border-l pl-3 uppercase transition-colors duration-300 sm:pl-4 ${
              isDark
                ? "border-[#F4F4F5]/[0.12] text-[#F5F2EB]"
                : "border-[#18181B]/[0.12] text-[#111113]"
            }`}
            style={{ animationDelay: "120ms" }}
          >
            <div>
              <p className="font-mono text-[7.5px] leading-[1.3] tracking-[0.06em] opacity-80 md:text-[10.5px] md:leading-none md:tracking-[0.14em]">
                {descriptor.desktopTop}
              </p>
              <p className="mt-1 font-mono text-[7px] leading-none tracking-[0.12em] opacity-55 md:mt-1.5 md:text-[9px] md:tracking-[0.18em]">
                {descriptor.desktopBottom}
              </p>
            </div>
          </div>
        </div>

        {/* Status & ground station telemetry */}
        <div
          className={`boot-fade-up motion-reduce:animate-none flex items-center justify-between gap-3 border-t py-2.5 sm:justify-end sm:gap-6 sm:border-t-0 sm:py-0 ${
            isDark ? "border-[#F4F4F5]/[0.08]" : "border-[#18181B]/[0.08]"
          }`}
          style={{ animationDelay: "140ms" }}
        >
          <div className="inline-flex items-center gap-2 font-mono text-[9.5px] tracking-[0.12em] uppercase sm:text-[10px] sm:tracking-[0.14em]">
            <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
              <span
                className={`amber-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full ${
                  isDark ? "bg-[#F4F4F5]/70" : "bg-[#18181B]/60"
                }`}
              />
              <span
                className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                  isDark ? "bg-[#F4F4F5]" : "bg-[#18181B]"
                }`}
              />
            </span>
            <span className={isDark ? "text-[#F5F2EB]" : "text-[#111113]"}>
              {header.statusLabel}
            </span>
          </div>

          <span
            className={`font-mono text-[9.5px] tracking-[0.12em] tabular-nums uppercase transition-colors duration-300 sm:text-[10px] sm:tracking-[0.14em] ${
              isDark ? "text-[#8A8F98]" : "text-[#52525B]"
            }`}
          >
            {header.coordinates}
          </span>
        </div>
      </div>

      {/* Animated hairline bottom divider */}
      <span
        aria-hidden="true"
        className={`boot-line-draw motion-reduce:animate-none pointer-events-none absolute inset-x-0 bottom-0 h-px transition-colors duration-300 ${
          isDark ? "bg-[#F4F4F5]/[0.08]" : "bg-[#18181B]/[0.08]"
        }`}
        style={{ animationDelay: "60ms" }}
      />
    </header>
  );
}
