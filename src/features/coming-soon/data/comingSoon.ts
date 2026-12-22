import { SITE_CONFIG } from "@/data/site";

export type ComingSoonTheme = "dark" | "light";

export type SocialIconId = "whatsapp" | "linkedin" | "instagram" | "facebook";

export interface ComingSoonSocialItem {
  id: SocialIconId;
  label: string;
  href: string;
  ariaLabel: string;
}

export interface PrivacyPolicyItem {
  readonly label: string;
  readonly detail: string;
}

export interface PrivacyPolicySection {
  readonly heading: string;
  readonly body: string;
  readonly items?: readonly PrivacyPolicyItem[];
  readonly footnote?: string;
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
        heading: "Legal Compliance & Overview",
        body: "Because this website is accessible worldwide, SEDS SLTC applies these high-standard privacy principles to all waitlist subscribers regardless of location, aligned with:",
        items: [
          {
            label: "Sri Lanka",
            detail:
              "Personal Data Protection Act, No. 9 of 2022 (PDPA), as amended by the Personal Data Protection (Amendment) Act, No. 22 of 2025.",
          },
          {
            label: "European Union / EEA",
            detail: "General Data Protection Regulation (GDPR).",
          },
          {
            label: "United Kingdom",
            detail: "UK GDPR and Data Protection Act 2018.",
          },
          {
            label: "United States (California)",
            detail:
              "California Consumer Privacy Act (CCPA) as amended by the California Privacy Rights Act (CPRA).",
          },
        ],
        footnote:
          "This policy covers our current launch waitlist page and will be updated prior to the full SEDS SLTC platform launch.",
      },
      {
        heading: "Data We Collect",
        body: "We collect only the email address you voluntarily submit through the launch waitlist form. No tracking cookies, advertising pixels, or extra personal profiles are collected on this page.",
      },
      {
        heading: "Why We Collect It & Legal Basis",
        body: "Your email address is processed strictly on your explicit consent to send an official launch notification and essential launch updates for the SEDS SLTC website. We never sell, rent, or share your email address with third-party marketers.",
      },
      {
        heading: "International Storage & Security",
        body: "Emails are stored in encrypted cloud infrastructure (Supabase) with strict server-side access controls (service_role via our Next.js API route; public read disabled). Because cloud servers may be located outside your country of residence, your submission is handled under standard encrypted transport (HTTPS/TLS) and cloud security safeguards.",
      },
      {
        heading: "Data Retention",
        body: "Your email address is kept only until launch communications conclude or until you withdraw consent and request removal.",
      },
      {
        heading: "Your Rights (Access, Correction & Deletion)",
        body: "Under PDPA, GDPR/UK GDPR, and CCPA/CPRA, you have the right to access, correct, export, or permanently delete your email address and withdraw consent at any time by emailing seds@sltc.ac.lk.",
      },
      {
        heading: "No Sale of Personal Information",
        body: "SEDS SLTC does not sell personal information and does not share personal data for cross-context behavioral advertising.",
      },
    ] as readonly PrivacyPolicySection[],
  },
} as const;
