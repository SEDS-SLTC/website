import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import type { NewsItem } from "@/data/news";

export interface NewsCardProps {
  item: NewsItem;
  isClone?: boolean;
}

export function NewsCard({ item, isClone = false }: NewsCardProps) {
  const href = item.href?.trim();
  const isExternal = href ? /^https?:\/\//i.test(href) : false;
  const actionLabel = item.linkLabel ?? "Read More";

  return (
    <article
      aria-hidden={isClone || undefined}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#080D1A]/85 transition-all duration-300 hover:border-[#7DD3FC]/40 hover:bg-[#0B1224]"
    >
      {/* News Cover Image */}
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-white/10 bg-[#050814]">
        <Image
          src={item.image}
          alt={isClone ? "" : item.imageAlt}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/20 to-transparent" />

        {item.category && (
          <span className="absolute top-3.5 left-3.5 rounded-md border border-[#7DD3FC]/35 bg-[#03050B]/75 px-2.5 py-1 font-mono text-[11px] tracking-[0.14em] text-[#BAE6FD] uppercase backdrop-blur-md">
            {item.category}
          </span>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#9FB0C8] uppercase">
          <Calendar className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
          <time dateTime={item.dateTime}>{item.date}</time>
        </div>

        <h3 className="mt-3 line-clamp-2 min-h-[3.25rem] font-heading text-lg leading-snug font-semibold text-[#F4F7FB] transition-colors group-hover:text-white sm:text-xl">
          {item.title}
        </h3>

        <p className="mt-2.5 line-clamp-3 min-h-[4.5rem] flex-1 text-sm leading-[1.7] text-[#9FB0C8]">
          {item.description}
        </p>

        {href && (
          <div className="mt-5 border-t border-white/[0.08] pt-4">
            {isExternal ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isClone ? -1 : 0}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.14em] text-[#7DD3FC] uppercase transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
              >
                <span>{actionLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : (
              <Link
                href={href}
                tabIndex={isClone ? -1 : 0}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.14em] text-[#7DD3FC] uppercase transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
              >
                <span>{actionLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
