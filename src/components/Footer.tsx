import { Mail } from "lucide-react";
import { SITE_CONFIG, type SocialLink } from "@/data/site";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const SOCIAL_ICONS: Record<
  SocialLink["name"],
  ({ className }: { className?: string }) => React.JSX.Element
> = {
  LinkedIn: LinkedInIcon,
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
};

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#04060E]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-400/30 bg-blue-500/10 font-mono text-xs font-semibold text-blue-300">
                S
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-heading text-sm font-bold tracking-[0.18em] text-white">
                  {SITE_CONFIG.brand.shortTop}
                </span>
                <span className="font-mono text-[10px] tracking-[0.26em] text-slate-400">
                  {SITE_CONFIG.brand.shortBottom}
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              {SITE_CONFIG.brand.footerTagline}
            </p>

            {/* Socials */}
            <div className="mt-6 flex items-center gap-3">
              {SITE_CONFIG.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.name];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`SEDS SLTC on ${social.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigate */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs tracking-[0.18em] text-slate-300 uppercase">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.footerNavigate.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Discover */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs tracking-[0.18em] text-slate-300 uppercase">
              Discover
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.footerDiscover.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Ground Control */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs tracking-[0.18em] text-slate-300 uppercase">
              Ground Control
            </h3>
            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <a
                href={`mailto:${SITE_CONFIG.brand.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-blue-300 transition-colors hover:text-blue-200"
              >
                <Mail className="h-3.5 w-3.5" />
                {SITE_CONFIG.brand.email}
              </a>
              <p>
                {SITE_CONFIG.brand.addressLine1}
                <br />
                {SITE_CONFIG.brand.addressLine2}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>{SITE_CONFIG.brand.copyright}</p>
          <p>{SITE_CONFIG.brand.footerTagline}</p>
          <p className="font-mono text-slate-400">
            {SITE_CONFIG.brand.footerCoordinates}
          </p>
        </div>
      </div>
    </footer>
  );
}
