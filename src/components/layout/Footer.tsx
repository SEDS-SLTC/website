import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { SITE_CONFIG, type NavItem, type SocialLink } from "@/data/site";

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

function FooterNavLink({ item }: { item: NavItem }) {
  const linkClass =
    "text-[#9FB0C8] transition-colors hover:text-[#F4F7FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]";

  if (item.href.startsWith("#")) {
    return (
      <a href={item.href} className={linkClass}>
        {item.label}
      </a>
    );
  }

  return (
    <Link href={item.href} className={linkClass}>
      {item.label}
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#02040A]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column with Official SEDS SLTC Logo */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="SEDS SLTC Home"
              className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
            >
              <Image
                src="/sedslogo.png"
                alt="SEDS SLTC Logo"
                width={180}
                height={70}
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#9FB0C8]">
              {SITE_CONFIG.brand.footerTagline}
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-2.5">
              {SITE_CONFIG.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.name];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`SEDS SLTC on ${social.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] text-[#CBD5E1] transition-colors hover:border-[#7DD3FC]/45 hover:bg-[#4F9CF9]/10 hover:text-[#F4F7FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigate */}
          <div className="lg:col-span-2 lg:pt-1">
            <h3 className="font-mono text-xs tracking-[0.2em] text-[#F4F7FB] uppercase">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.footerNavigate.map((item) => (
                <li key={item.href}>
                  <FooterNavLink item={item} />
                </li>
              ))}
            </ul>
          </div>

          {/* Discover */}
          <div className="lg:col-span-2 lg:pt-1">
            <h3 className="font-mono text-xs tracking-[0.2em] text-[#F4F7FB] uppercase">
              Discover
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.footerDiscover.map((item) => (
                <li key={item.href}>
                  <FooterNavLink item={item} />
                </li>
              ))}
            </ul>
          </div>

          {/* Ground Control */}
          <div className="lg:col-span-4 lg:pt-1">
            <h3 className="font-mono text-xs tracking-[0.2em] text-[#F4F7FB] uppercase">
              Ground Control
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#9FB0C8]">
              <a
                href={`mailto:${SITE_CONFIG.brand.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-[#7DD3FC] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_CONFIG.brand.email}
              </a>
              <p className="leading-relaxed">
                {SITE_CONFIG.brand.addressLine1}
                <br />
                {SITE_CONFIG.brand.addressLine2}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Telemetry Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-8 text-xs text-[#9FB0C8] sm:flex-row sm:items-center">
          <p>{SITE_CONFIG.brand.copyright}</p>
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase">
            {SITE_CONFIG.brand.locationIdentifier}
          </p>
          <p className="font-mono tabular-nums text-[#CBD5E1]">
            {SITE_CONFIG.brand.footerCoordinates}
          </p>
        </div>
      </div>
    </footer>
  );
}
