import type {
  ComingSoonSocialItem,
  ComingSoonTheme,
  SocialIconId,
} from "@/features/coming-soon/data/comingSoon";

function SocialBrandIcon({ id }: { id: SocialIconId }) {
  switch (id) {
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4 md:h-3.5 md:w-3.5">
          <path d="M12.04 2a9.9 9.9 0 0 0-8.49 15L2 22l5.13-1.35a9.92 9.92 0 0 0 4.91 1.3h.01A9.97 9.97 0 0 0 22 12a9.93 9.93 0 0 0-9.96-10Zm0 18.23h-.01a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.04.8.81-2.96-.2-.31a8.23 8.23 0 0 1 1.26-10.22 8.28 8.28 0 0 1 14.12 5.83 8.26 8.26 0 0 1-8.44 8.19Zm4.54-6.17c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.16-.29.19-.54.06a6.77 6.77 0 0 1-2-1.23 7.5 7.5 0 0 1-1.38-1.72c-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.83-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.13.16 1.74 2.65 4.21 3.72.59.25 1.05.4 1.4.51.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4 md:h-3.5 md:w-3.5">
          <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.32-1.77-4.86-4.13-4.86a3.58 3.58 0 0 0-3.22 1.78V8.5H9.72c.04.93 0 11 0 11h3.37v-6.14c0-.33.03-.66.12-.9a1.84 1.84 0 0 1 1.72-1.23c1.22 0 1.71.93 1.71 2.29v5.98h3.38l.42-6.48Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4 md:h-3.5 md:w-3.5">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4 md:h-3.5 md:w-3.5">
          <path d="M13.6 21v-8.2h2.76l.41-3.2H13.6V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14A22.7 22.7 0 0 0 14.42 3c-2.45 0-4.13 1.5-4.13 4.24v2.36H7.52v3.2h2.77V21h3.31Z" />
        </svg>
      );
  }
}

export function SocialIconLinks({
  socials,
  theme,
}: {
  socials: readonly ComingSoonSocialItem[];
  theme: ComingSoonTheme;
}) {
  const isDark = theme === "dark";

  return (
    <div
      className="order-2 mt-4 flex items-center justify-center gap-3 md:order-3 md:mt-0 md:justify-end md:gap-2.5"
      role="list"
      aria-label="SEDS SLTC social links"
    >
      {socials.map((social) => (
        <a
          key={social.id}
          role="listitem"
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.ariaLabel}
          className={`flex h-9 w-9 items-center justify-center rounded-full border transition-[color,border-color,background-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 md:h-8 md:w-8 ${
            isDark
              ? "border-[#F4F4F5]/[0.1] bg-[#09090B]/60 text-[#8A8F98] hover:border-[#F4F4F5]/30 hover:bg-[#F4F4F5]/[0.06] hover:text-[#F5F2EB] focus-visible:outline-[#F5F2EB]"
              : "border-[#18181B]/[0.1] bg-[#F2F2F0]/60 text-[#52525B] hover:border-[#18181B]/30 hover:bg-[#18181B]/[0.06] hover:text-[#111113] focus-visible:outline-[#111113]"
          }`}
        >
          <SocialBrandIcon id={social.id} />
        </a>
      ))}
    </div>
  );
}
