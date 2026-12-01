
export type DivisionPosition =
  | "Manager"
  | "Assistant Manager"
  | "Coordinator"
  | "Secretary"
  | "Project Manager"
  | "Head - AI and Content Creator"
  | "Assistant Head - Content Creator"
  | "Head - Videography"
  | "Assistant Head - Videography"
  | "Head - Photography"
  | "Assistant Head - Photography"
  | "Head - Graphic Design"
  | "Assistant Head - Graphic Design"
  | "Member";

export interface DivisionMember {
  name: string;
  position: DivisionPosition;
  image: string;
}

export type DivisionIconName =
  | "Rocket"
  | "Satellite"
  | "Telescope"
  | "Cpu"
  | "Compass"
  | "Radio"
  | "Orbit"
  | "Sparkles";

export interface Division {
  id: string;
  number: string;
  name: string;
  shortIntro: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: DivisionIconName;
  members: DivisionMember[];
}

const DEFAULT_DIVISION_MEMBERS = (
  divisionNumber: string
): DivisionMember[] => [
  {
    name: `Division ${divisionNumber} Manager (Placeholder)`,
    position: "Manager",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    name: `Division ${divisionNumber} Asst. Manager (Placeholder)`,
    position: "Assistant Manager",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    name: `Division ${divisionNumber} Coordinator (Placeholder)`,
    position: "Coordinator",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    name: `Division ${divisionNumber} Secretary (Placeholder)`,
    position: "Secretary",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    name: `Division ${divisionNumber} Project Manager (Placeholder)`,
    position: "Project Manager",
    image: "/images/team/placeholder-avatar.svg",
  },
];

// ==========================================
// MAGNETAR DIVISION MEMBERS
// ==========================================

const MAGNETAR_MEMBERS: DivisionMember[] = [
  {
    name: "AI & Content Creator Head (Placeholder)",
    position: "Head - AI and Content Creator",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    name: "Content Creator Assistant Head (Placeholder)",
    position: "Assistant Head - Content Creator",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    name: "Videography Head (Placeholder)",
    position: "Head - Videography",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    name: "Videography Assistant Head (Placeholder)",
    position: "Assistant Head - Videography",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    name: "Photography Head (Placeholder)",
    position: "Head - Photography",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    name: "Photography Assistant Head (Placeholder)",
    position: "Assistant Head - Photography",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    name: "Graphic Design Head (Placeholder)",
    position: "Head - Graphic Design",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    name: "Graphic Design Assistant Head (Placeholder)",
    position: "Assistant Head - Graphic Design",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    name: "Magnetar Member 01 (Placeholder)",
    position: "Member",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    name: "Magnetar Member 02 (Placeholder)",
    position: "Member",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    name: "Magnetar Member 03 (Placeholder)",
    position: "Member",
    image: "/images/team/placeholder-avatar.svg",
  },
];

// ==========================================
// SEDS SLTC DIVISIONS
// ==========================================

export const DIVISIONS: Division[] = [
  {
    id: "division-01",
    number: "01",
    name: "Satellite and IT",
    shortIntro:
      "Exploring satellite systems, information technology, and the digital foundations of space exploration.",
    description:
      "The Satellite and IT Division focuses on satellite technologies, information systems, software, and digital solutions that support space exploration. Members work on technical concepts and initiatives involving satellite systems, communication, data, and computing.",
    image: "/images/divisions/division-space.svg",
    imageAlt: "Satellite and information technology exploration",
    icon: "Satellite",
    members: DEFAULT_DIVISION_MEMBERS("01"),
  },
  {
    id: "division-02",
    number: "02",
    name: "Rover and Robotics",
    shortIntro:
      "Designing intelligent robotic systems and exploring technologies for planetary surface exploration.",
    description:
      "The Rover and Robotics Division explores robotics, autonomous systems, and engineering solutions inspired by planetary exploration. Members work with robotic mechanisms, control systems, sensors, and the technologies needed to develop capable exploration rovers.",
    image: "/images/divisions/division-space.svg",
    imageAlt: "Robotics and planetary rover exploration",
    icon: "Cpu",
    members: DEFAULT_DIVISION_MEMBERS("02"),
  },
  {
    id: "division-03",
    number: "03",
    name: "Aeronautical",
    shortIntro:
      "Discovering the science and engineering behind flight, aircraft, and aerospace systems.",
    description:
      "The Aeronautical Division focuses on aerodynamics, flight mechanics, aircraft design, and aerospace engineering. Members explore the principles of flight and develop knowledge through research, practical activities, and engineering projects.",
    image: "/images/divisions/division-space.svg",
    imageAlt: "Aeronautical engineering and flight systems",
    icon: "Rocket",
    members: DEFAULT_DIVISION_MEMBERS("03"),
  },
  {
    id: "division-04",
    number: "04",
    name: "Observation",
    shortIntro:
      "Observing the universe through astronomy, telescopes, and scientific exploration.",
    description:
      "The Observation Division promotes astronomy, celestial observation, and the study of objects beyond Earth. Members explore observational techniques, astronomical instruments, and opportunities to understand the universe through scientific observation.",
    image: "/images/divisions/division-space.svg",
    imageAlt: "Astronomical observation and telescope research",
    icon: "Telescope",
    members: DEFAULT_DIVISION_MEMBERS("04"),
  },
  {
    id: "division-05",
    number: "05",
    name: "Biomedical and Earth Science",
    shortIntro:
      "Connecting biomedical research and Earth sciences to the challenges of space exploration.",
    description:
      "The Biomedical and Earth Science Division explores the relationship between life, human health, and our planet in the context of space exploration. Its areas of interest include space biology, human factors, environmental science, and Earth observation.",
    image: "/images/divisions/division-space.svg",
    imageAlt: "Biomedical and Earth science research",
    icon: "Compass",
    members: DEFAULT_DIVISION_MEMBERS("05"),
  },
  {
    id: "division-06",
    number: "06",
    name: "Rocketry",
    shortIntro:
      "Understanding propulsion, rocket systems, and the engineering behind reaching space.",
    description:
      "The Rocketry Division focuses on rocket science, propulsion systems, launch vehicle concepts, and aerospace engineering. Members explore the principles of rocketry and develop technical knowledge through research, design, and practical projects.",
    image: "/images/divisions/division-space.svg",
    imageAlt: "Rocket propulsion and launch vehicle engineering",
    icon: "Rocket",
    members: DEFAULT_DIVISION_MEMBERS("06"),
  },
  {
    id: "division-07",
    number: "07",
    name: "Financial and Management",
    shortIntro:
      "Supporting the organization through strategic planning, financial coordination, and management.",
    description:
      "The Financial and Management Division supports the effective operation and development of SEDS SLTC. Its responsibilities include financial planning, resource coordination, organizational management, and supporting the successful execution of initiatives and events.",
    image: "/images/divisions/division-space.svg",
    imageAlt: "Financial planning and organizational management",
    icon: "Radio",
    members: DEFAULT_DIVISION_MEMBERS("07"),
  },
  {
    id: "division-08",
    number: "08",
    name: "Magnetar",
    shortIntro:
      "Bringing ideas to life through artificial intelligence, content creation, photography, videography, and graphic design.",
    description:
      "Magnetar is the creative and media division of SEDS SLTC, bringing together talented individuals working across AI, content creation, videography, photography, and graphic design. The division focuses on visual storytelling, creative communication, and producing engaging media that represents the spirit and activities of SEDS SLTC.",
    image: "/images/divisions/division-space.svg",
    imageAlt: "Magnetar creative and media division",
    icon: "Sparkles",
    members: MAGNETAR_MEMBERS,
  },
];
