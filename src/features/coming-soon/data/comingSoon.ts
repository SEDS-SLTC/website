import { SITE_CONFIG } from "@/data/site";

export type ComingSoonTheme = "dark" | "light";

export type SocialIconId = "whatsapp" | "linkedin" | "instagram" | "facebook";

export interface ComingSoonSocialItem {
  id: SocialIconId;
  label: string;
  href: string;
  ariaLabel: string;
}

const WHATSAPP_CHANNEL_URL =
  "https://whatsapp.com/channel/0029Vb6kdXf6xCSMP4yRg73c";
const LINKEDIN_URL = "https://www.linkedin.com/company/seds-sltc";
const FACEBOOK_URL = "https://www.facebook.com/SLTCSEDS";

const instagram = SITE_CONFIG.socials.find((s) => s.name === "Instagram")?.href;

const socials: readonly ComingSoonSocialItem[] = [
  {
    id: "whatsapp",
    label: "WhatsApp Channel",
    href: WHATSAPP_CHANNEL_URL,
    ariaLabel: "SEDS SLTC WhatsApp Channel",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: LINKEDIN_URL,
    ariaLabel: "SEDS SLTC on LinkedIn",
  },
  ...(instagram
    ? [
        {
          id: "instagram" as const,
          label: "Instagram",
          href: instagram,
          ariaLabel: "SEDS SLTC on Instagram",
        },
      ]
    : []),
  {
    id: "facebook",
    label: "Facebook",
    href: FACEBOOK_URL,
    ariaLabel: "SEDS SLTC on Facebook",
  },
];

export const COMING_SOON_CONTENT = {
  logo: {
    src: "/seds-sltc-logo.png",
    baseSrc: "/seds-sltc-logo-base.png",
    satelliteSrc: "/seds-sltc-logo-sat.png",
    alt: "SEDS SLTC",
  },
  descriptor: {
    desktopTop: "STUDENTS FOR THE EXPLORATION & DEVELOPMENT OF SPACE",
    desktopBottom: "SRI LANKA TECHNOLOGICAL CAMPUS",
  },
  header: {
    statusLabel: "STATUS: STANDBY",
    coordinates: "6.8202° N, 80.0834° E",
  },
  hero: {
    headline: "Coming soon.",
    subtitle:
      "A new digital experience for SEDS SLTC. Get early access on launch day.",
  },
  waitlist: {
    placeholder: "your@email.com",
    buttonLabel: "Notify me",
    submittingLabel: "Sending...",
    invalidEmailMessage: "Enter a valid email address.",
  },
  footer: {
    est: "EST. 2020 // PADUKKA, SRI LANKA",
    socials,
  },
} as const;
