import { SITE_CONFIG } from "@/data/site";

export interface TelemetrySpec {
  label: string;
  value: string;
}

export const COMING_SOON_CONTENT = {
  assets: {
    logoSrc: "/seds-sltc-logo.png",
    logoAlt: "SEDS SLTC Official Logo",
    satelliteSrc: "/satellite.png",
    satelliteAlt:
      "Orbital research satellite with gold thermal shielding and solar arrays in deep space",
  },
  header: {
    stationLabel: SITE_CONFIG.brand.locationIdentifier,
    coordinates: SITE_CONFIG.brand.coordinates,
    foundedBadge: `EST. ${SITE_CONFIG.about.founded}`,
  },
  hero: {
    statusBadge: "COMING SOON · MISSION STANDBY",
    chapterEyebrow: `${SITE_CONFIG.brand.shortTop} ${SITE_CONFIG.brand.shortBottom}`,
    campusEyebrow: SITE_CONFIG.brand.campus,
    fullName: SITE_CONFIG.brand.fullName,
    headlinePrimary: "Beyond Earth.",
    headlineAccent: "Launching Soon.",
    tagline: SITE_CONFIG.brand.tagline,
    description:
      "We are assembling a new digital mission hub for the SEDS chapter at Sri Lanka Technology Campus — showcasing our specialized divisions, aerospace engineering projects, and Padukka Ground Station.",
  },
  telemetry: [
    {
      label: "ORGANIZATION",
      value: `SEDS SLTC · Est. ${SITE_CONFIG.about.founded}`,
    },
    {
      label: "GROUND STATION",
      value: `${SITE_CONFIG.about.headquarters}, ${SITE_CONFIG.brand.addressLine2}`,
    },
  ] satisfies TelemetrySpec[],
  contact: {
    label: "MISSION CONTROL",
    email: SITE_CONFIG.brand.email,
  },
  orbitPanel: {
    tag: "ORBITAL LINK // STANDBY",
    caption: "SEDS SLTC · DIGITAL RELAUNCH",
  },
  footer: {
    copyright: SITE_CONFIG.brand.copyright,
    location: `${SITE_CONFIG.brand.addressLine1} · ${SITE_CONFIG.brand.addressLine2}`,
  },
} as const;

