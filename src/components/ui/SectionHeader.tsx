import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

export interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  accent?: "cerulean" | "amber";
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  accent = "cerulean",
  align = "left",
  action,
  className = "",
}: SectionHeaderProps) {
  const accentText =
    accent === "amber" ? "text-[#E6B86A]" : "text-[#7DD3FC]";
  const accentLine =
    accent === "amber"
      ? "from-[#E6B86A]/70 to-transparent"
      : "from-[#4F9CF9]/70 to-transparent";

  if (align === "center") {
    return (
      <Reveal className={`mx-auto max-w-2xl text-center ${className}`}>
        <div className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.22em] uppercase">
          <span className={`tabular-nums ${accentText}`}>{index}</span>
          <span className="h-px w-6 bg-white/20" aria-hidden="true" />
          <span className="text-[#9FB0C8]">{label}</span>
        </div>
        <h2 className="mt-4 font-heading text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-[#F4F7FB] sm:text-4xl lg:text-[2.85rem]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-[15px] leading-[1.7] text-[#9FB0C8] sm:text-base">
            {description}
          </p>
        )}
      </Reveal>
    );
  }

  return (
    <Reveal className={className}>
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.22em] uppercase">
            <span className={`tabular-nums ${accentText}`}>{index}</span>
            <span
              className={`h-px w-7 bg-gradient-to-r ${accentLine}`}
              aria-hidden="true"
            />
            <span className="text-[#9FB0C8]">{label}</span>
          </div>

          <h2 className="mt-3.5 font-heading text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-[#F4F7FB] sm:text-4xl lg:text-[2.85rem]">
            {title}
          </h2>

          {description && (
            <p className="mt-4 text-[15px] leading-[1.7] text-[#9FB0C8] sm:text-base">
              {description}
            </p>
          )}
        </div>

        {action && <div className="shrink-0">{action}</div>}
      </div>
    </Reveal>
  );
}
