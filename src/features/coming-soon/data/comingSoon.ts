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
    contactEmail: "seds@sltc.ac.lk",
    lastUpdated: "December 2026",
    developerCredit: {
      label: "dev @m3thum.09",
      href: "https://www.linkedin.com/in/methummandinu",
    },
    sections: [
      {
        heading: "Overview",
        body: "SEDS SLTC is committed to protecting subscriber privacy in accordance with Sri Lanka's Personal Data Protection Act, No. 9 of 2022 (PDPA) and standard global privacy practices. This policy applies strictly to our launch waitlist page and will be updated prior to the full SEDS SLTC platform launch.",
      },
      {
        heading: "Data We Collect",
        body: "We collect only the email address you voluntarily submit through the launch waitlist form. This page does not use tracking cookies, advertising pixels, or collect unnecessary personal fields.",
      },
      {
        heading: "Purpose of Collection",
        body: "Your email address is used strictly to send a launch notification and essential launch-related updates for the official SEDS SLTC website. We never sell, rent, or trade your email address with third parties.",
      },
      {
        heading: "Storage, Security & Retention",
        body: "Waitlist emails are stored securely in encrypted cloud infrastructure (Supabase) with restricted server-side access controls (service_role access only via our Next.js API route; public read access disabled). Records are retained only until launch communications conclude or until you request removal.",
      },
      {
        heading: "Your Rights & Data Removal",
        body: "You may request access to, correction of, or permanent deletion of your email address at any time by emailing seds@sltc.ac.lk or contacting SEDS SLTC through our official channels.",
      },
      {
        heading: "Policy Updates",
        body: "Effective December 2026. This policy will be revised before the full SEDS SLTC website launches to reflect any additional features or data practices.",
      },
    ],
  },
} as const;
