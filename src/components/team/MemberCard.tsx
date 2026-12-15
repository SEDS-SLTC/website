import Image from "next/image";

export interface MemberCardData {
  name: string;
  position: string;
  subtitle?: string;
  image: string;
}

/**
 * Single standardized responsive card width used across Advisory Panel,
 * Executive Committee, and all Divisions so every member and staff profile
 * image frame renders at identical 1:1 square dimensions site-wide.
 */
const CARD_WIDTH_CLASS =
  "w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.75rem)] md:w-[calc(25%-0.95rem)] lg:w-[calc(25%-1.125rem)]";

const IMAGE_SIZES = "(max-width: 640px) 46vw, (max-width: 768px) 30vw, 22vw";

export interface MemberCardProps {
  member: MemberCardData;
  headingLevel?: "h3" | "h4";
}

export function MemberCard({
  member,
  headingLevel = "h3",
}: MemberCardProps) {
  const Heading = headingLevel;

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#080D1A]/85 transition-all duration-300 hover:border-[#7DD3FC]/35 hover:bg-[#0B1224] ${CARD_WIDTH_CLASS}`}
    >
      {/* Strict 1:1 Square Profile Image Frame */}
      <div className="relative aspect-square w-full shrink-0 overflow-hidden border-b border-white/10 bg-[#050914]">
        <Image
          src={member.image}
          alt={`${member.name} — ${member.position}`}
          fill
          sizes={IMAGE_SIZES}
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D1A]/85 via-transparent to-transparent" />
      </div>

      <div className="flex min-h-[5.75rem] flex-1 flex-col justify-center px-3.5 py-4 text-center sm:px-4">
        <Heading className="font-heading text-sm leading-snug font-semibold break-words text-[#F4F7FB] sm:text-[15px]">
          {member.name}
        </Heading>
        <p className="mt-1.5 font-mono text-[11px] leading-snug tracking-wider break-words text-[#7DD3FC] uppercase">
          {member.position}
        </p>
        {member.subtitle && (
          <p className="mt-1 font-mono text-[10px] leading-snug tracking-[0.14em] break-words text-[#9FB0C8] uppercase">
            {member.subtitle}
          </p>
        )}
      </div>
    </article>
  );
}

export interface MemberGridProps {
  members: MemberCardData[];
  headingLevel?: "h3" | "h4";
  /** Optional explicit row grouping, e.g. [2, 3]. Each row is centered independently. */
  rows?: number[];
  /** Stable key prefix for list items. */
  keyPrefix?: string;
}

export function MemberGrid({
  members,
  headingLevel = "h3",
  rows,
  keyPrefix = "member",
}: MemberGridProps) {
  const groups: MemberCardData[][] = [];

  if (rows && rows.length > 0) {
    let start = 0;
    for (const count of rows) {
      groups.push(members.slice(start, start + count));
      start += count;
    }
    if (start < members.length) {
      groups.push(members.slice(start));
    }
  } else {
    groups.push(members);
  }

  return (
    <div className="space-y-4 lg:space-y-5">
      {groups
        .filter((group) => group.length > 0)
        .map((group, groupIdx) => (
          <div
            key={`${keyPrefix}-row-${groupIdx}`}
            className="flex flex-wrap justify-center gap-4 lg:gap-5"
          >
            {group.map((member, idx) => (
              <MemberCard
                key={`${keyPrefix}-${groupIdx}-${idx}-${member.name}`}
                member={member}
                headingLevel={headingLevel}
              />
            ))}
          </div>
        ))}
    </div>
  );
}
