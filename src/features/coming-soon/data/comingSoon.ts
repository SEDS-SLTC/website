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
  privacy: {
    triggerLabel: "Privacy Policy",
    eyebrow: "LEGAL // DATA PRIVACY",
    title: "Privacy Policy",
    intro:
      "SEDS SLTC is committed to safeguarding your personal data in accordance with Sri Lanka's Personal Data Protection Act, No. 9 of 2022 (PDPA) and standard global privacy practices.",
    contactEmail: "seds@sltc.ac.lk",
    lastUpdated: "December 2026",
    sections: [
      {
        heading: "What we collect",
        body: "Your email address when you voluntarily submit it through the SEDS SLTC launch waitlist form.",
      },
      {
        heading: "How we use it",
        body: "Strictly to notify you about the official launch of the SEDS SLTC website and related launch updates. We never sell, rent, or share your email address with third-party marketers.",
      },
      {
        heading: "Storage & Security",
        body: "Your email address is stored securely using encrypted cloud infrastructure (Supabase) with restricted server-side access controls.",
      },
      {
        heading: "Your Rights & Removal",
        body: "You may request access to, correction of, or permanent deletion of your email address at any time by emailing seds@sltc.ac.lk or contacting us via our official channels.",
      },
    ],
  },
} as const;
