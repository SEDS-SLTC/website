
export interface NavItem {
  label: string;
  href: string;
  isCta?: boolean;
}

export interface SocialLink {
  name: "LinkedIn" | "Instagram" | "Facebook";
  href: string;
}

export const SITE_CONFIG = {
  brand: {
    shortTop: "SEDS",
    shortBottom: "SLTC",
    fullName: "Students for the Exploration and Development of Space",
    campus: "Sri Lanka Technological Campus",
    locationIdentifier: "SEDS SLTC GROUND STATION",
    tagline: "Beyond Earth. Beyond Limits.",
    heroSubtitle:
      "Exploring the unknown. Inspiring innovation. Building the future of space exploration.",
    footerTagline: "Exploring beyond the horizon.",
    coordinates: "6.8539° N / 80.0927° E",
    footerCoordinates: "6.8539° N / 80.0927° E",
    email: "seds@sltc.ac.lk",
    addressLine1: "Sri Lanka Technological Campus",
    addressLine2: "Padukka, Sri Lanka",
    copyright: "© 2026 SEDS SLTC. All rights reserved.",
  },

  seo: {
    title: "SEDS SLTC",
    description:
      "SEDS SLTC is a student-led space community exploring science, technology, innovation, and the possibilities beyond our horizon.",
  },

  hero: {
    image: "/images/hero/earth-horizon.svg",
    imageAlt:
      "Curved horizon of Earth from low Earth orbit against deep space",
    primaryCta: {
      label: "Explore SEDS",
      href: "#about",
    },
    secondaryCta: {
      label: "Join SEDS",
      href: "#join",
    },
  },

  about: {
    identifier: "01 / ABOUT SEDS",
    heading: "Who We Are",

    description:
      "Students for the Exploration and Development of Space (SEDS) is an independent, student-based international organization dedicated to promoting the exploration and development of space. SEDS SLTC is the SEDS chapter of Sri Lanka Technological Campus, bringing together highly motivated students from diverse academic disciplines who share a passion for advancing space exploration and development as a field of science. Based at the satellite station premises in Padukka, Sri Lanka, SEDS SLTC members actively contribute to projects and initiatives carried out by the wider SEDS community.",

    image: "/images/about/about-lab.svg",

    imageAlt:
      "Students collaborating on space engineering hardware in a university laboratory",

    industry: "Aviation and Aerospace Component Manufacturing",

    headquarters: "Ingiriya Road, Padukka",

    organizationType: "Nonprofit",

    founded: "2020",

    location: {
      name: "Sri Lanka Technological Campus",
      address: "Ingiriya Road, Padukka, 10500, Sri Lanka",
      directionsUrl:
        "https://maps.app.goo.gl/cTtPcn65BwgpCAsWA",
    },
  },

  join: {
    identifier: "07 / JOIN THE MISSION",
    heading: "Your journey beyond Earth starts here.",
    description:
      "Curiosity has no boundaries. Join a community exploring ideas, building technology, and discovering what lies beyond.",
    ctaLabel: "Join SEDS",

    // Replace with official registration / membership form URL
    registrationUrl: "https://example.com/join-seds-sltc-placeholder",
  },

  navigation: [
    { label: "Home", href: "#hero" },
    { label: "About Us", href: "#about" },
    { label: "Divisions", href: "#divisions" },
    { label: "Projects", href: "#projects" },
    { label: "Events", href: "#events" },
    { label: "Our Team", href: "#team" },
    { label: "Gallery", href: "#gallery" },
    { label: "Join SEDS", href: "#join", isCta: true },
  ] satisfies NavItem[],

  footerNavigate: [
    { label: "Home", href: "#hero" },
    { label: "Events", href: "#events" },
    { label: "About Us", href: "#about" },
    { label: "Our Team", href: "#team" },
  ] satisfies NavItem[],

  footerDiscover: [
    { label: "Divisions", href: "#divisions" },
    { label: "Gallery", href: "#gallery" },
    { label: "Projects", href: "#projects" },
    { label: "Join SEDS", href: "#join" },
  ] satisfies NavItem[],

  // Replace with official SEDS SLTC social media URLs
  socials: [
    {
      name: "LinkedIn",
      href: "https://lk.linkedin.com/company/seds-sltc",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/seds_sltc/",
    },
    {
      name: "Facebook",
      href: "https://web.facebook.com/SLTCSEDS/",
    },
  ] satisfies SocialLink[],
};
