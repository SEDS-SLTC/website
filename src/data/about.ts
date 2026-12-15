export type AboutSectionIcon =
  | "Globe"
  | "Building2"
  | "Satellite"
  | "Radio"
  | "FlaskConical";

export interface AboutPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface AboutDetailSection {
  id: string;
  number: string;
  label: string;
  title: string;
  icon: AboutSectionIcon;
  lead: string;
  paragraphs: string[];
  highlightsTitle?: string;
  highlights?: string[];
  image: string;
  imageAlt: string;
  imageCaption?: string;
  /** Optional supporting photographs for facility / research sections. */
  photos?: AboutPhoto[];
  /** Show verified institutional metadata (Industry, Type, HQ, Founded). */
  showOrgMetadata?: boolean;
  /** Show verified Ground Station coordinates & Google Maps location card. */
  showLocationCard?: boolean;
  /** Show external Book Ground Station call-to-action button. */
  showBookingCta?: boolean;
}

// ==========================================
// DEDICATED ABOUT PAGE SECTIONS
// Append new objects to this array to add future sections such as
// Research Activities, Achievements, Collaborations, or Educational Initiatives.
// ==========================================

export const ABOUT_PAGE_SECTIONS: AboutDetailSection[] = [
  {
    id: "about-seds",
    number: "01",
    label: "INTERNATIONAL ORGANIZATION",
    title: "About SEDS",
    icon: "Globe",
    lead: "Students for the Exploration and Development of Space (SEDS) is an independent, student-based international organization dedicated to promoting the exploration and development of space.",
    paragraphs: [
      "SEDS connects university and college chapters around the world, empowering students to take an active role in space science, aerospace engineering, policy, outreach, and collaborative student-led initiatives.",
      "Mission & Vision (Placeholder): Replace this paragraph with the official SEDS global mission, vision statement, and background information on how student chapters advance space exploration worldwide.",
    ],
    highlightsTitle: "Core Focus Areas",
    highlights: [
      "Promoting the exploration and development of space as a field of science",
      "Connecting student chapters across an international space community",
      "Placeholder focus area — replace with official SEDS global objectives",
    ],
    image: "/images/hero/earth-horizon.svg",
    imageAlt: "Curved horizon of Earth from low Earth orbit against deep space",
    imageCaption: "Global Student Space Network",
  },
  {
    id: "about-seds-sltc",
    number: "02",
    label: "CHAPTER PROFILE",
    title: "About SEDS SLTC",
    icon: "Building2",
    lead: "SEDS SLTC is the official SEDS chapter of Sri Lanka Technology Campus, bringing together highly motivated students from diverse academic disciplines who share a passion for advancing space exploration and development as a field of science.",
    paragraphs: [
      "Founded in 2020 as a nonprofit student organization, SEDS SLTC operates through eight specialized divisions spanning satellite systems, robotics, aeronautics, astronomical observation, biomedical and Earth science, rocketry, management, and creative media.",
      "Chapter Activities & Development (Placeholder): Based at the satellite station premises in Padukka, Sri Lanka, SEDS SLTC members actively contribute to projects and initiatives carried out by the wider SEDS community. Replace or expand this section with additional chapter history, student development initiatives, and community involvement details.",
    ],
    image: "/images/about/about-lab.svg",
    imageAlt:
      "Students collaborating on space engineering hardware in a university laboratory",
    imageCaption: "SEDS SLTC · Est. 2020",
    showOrgMetadata: true,
  },
  {
    id: "ground-station",
    number: "03",
    label: "FACILITY",
    title: "Ground Station",
    icon: "Satellite",
    lead: "SEDS SLTC is based at the satellite station premises in Padukka, Sri Lanka, providing a unique campus environment for student space science and engineering initiatives.",
    paragraphs: [
      "Introduction & Purpose (Placeholder): Replace this paragraph with the official introduction to the SEDS SLTC Ground Station, its operational purpose, and its role in supporting student space activities.",
      "Capabilities, Facilities & Projects (Placeholder): Replace this paragraph with verified details about ground station equipment, telemetry or tracking capabilities, facilities, and ongoing student ground station projects.",
    ],
    highlightsTitle: "Facility Overview (Placeholders)",
    highlights: [
      "Ground station capabilities and equipment details (Placeholder)",
      "Student telemetry, communication, and tracking activities (Placeholder)",
      "Hands-on engineering workshops and operational projects (Placeholder)",
    ],
    image: "/images/projects/project-orbital.svg",
    imageAlt: "SEDS SLTC Ground Station visual placeholder",
    imageCaption: "Padukka Satellite Station Premises",
    photos: [
      {
        src: "/images/about/about-lab.svg",
        alt: "Ground Station facility photograph placeholder 01",
        caption: "Facility Photo 01 (Placeholder)",
      },
      {
        src: "/images/divisions/division-space.svg",
        alt: "Ground Station facility photograph placeholder 02",
        caption: "Facility Photo 02 (Placeholder)",
      },
    ],
    showLocationCard: true,
    showBookingCta: true,
  },
  {
    id: "radio-telescope",
    number: "04",
    label: "OBSERVATIONAL INFRASTRUCTURE",
    title: "Radio Telescope",
    icon: "Radio",
    lead: "Dedicated overview for the SEDS SLTC Radio Telescope initiative, supporting observational astronomy, student learning, and future research opportunities.",
    paragraphs: [
      "Introduction & Functionality (Placeholder): Replace this paragraph with the official introduction to the Radio Telescope, its design, purpose, and core observational functionality.",
      "Research & Educational Applications (Placeholder): Replace this paragraph with verified information about student research opportunities, educational programs, observations, and future updates.",
    ],
    highlightsTitle: "Applications & Updates (Placeholders)",
    highlights: [
      "Radio astronomy education and practical observation training (Placeholder)",
      "Student research applications and signal analysis (Placeholder)",
      "Future development milestones and facility updates (Placeholder)",
    ],
    image: "/images/events/stargaze-hero.svg",
    imageAlt: "Radio Telescope visual placeholder",
    imageCaption: "Radio Astronomy & Observation",
    photos: [
      {
        src: "/images/divisions/division-space.svg",
        alt: "Radio Telescope photograph placeholder 01",
        caption: "Radio Telescope Photo 01 (Placeholder)",
      },
      {
        src: "/images/projects/project-orbital.svg",
        alt: "Radio Telescope photograph placeholder 02",
        caption: "Radio Telescope Photo 02 (Placeholder)",
      },
    ],
  },
];
