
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
  email?: string;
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

const PLACEHOLDER_IMAGE = "/images/team/placeholder-avatar.svg";

const DEFAULT_DIVISION_MEMBERS = (
  divisionNumber: string
): DivisionMember[] => [
  {
    name: `Division ${divisionNumber} Manager (Placeholder)`,
    position: "Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: `Division ${divisionNumber} Asst. Manager (Placeholder)`,
    position: "Assistant Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: `Division ${divisionNumber} Coordinator (Placeholder)`,
    position: "Coordinator",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: `Division ${divisionNumber} Secretary (Placeholder)`,
    position: "Secretary",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: `Division ${divisionNumber} Project Manager (Placeholder)`,
    position: "Project Manager",
    image: PLACEHOLDER_IMAGE,
  },
];

// ==========================================
// SATELLITE AND IT DIVISION
// ==========================================

const SATELLITE_IT_MEMBERS: DivisionMember[] = [
  {
    name: "R.A.Ushan Chathushka",
    email: "eng-25-02-0227@sltc.edu.lk",
    position: "Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "M.B.Y.Rathnayaka",
    email: "tec-25-01-0683@sltc.edu.lk",
    position: "Assistant Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "B.M.Pandula Bandara",
    email: "eng-25-02-0430@sltc.edu.lk",
    position: "Project Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "D.S.Rashmika Kumarathilaka",
    email: "tec-25-01-0504@sltc.edu.lk",
    position: "Secretary",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "S.A.M.Nadun Senanayaka",
    email: "eng-25-02-0403@sltc.edu.lk",
    position: "Coordinator",
    image: PLACEHOLDER_IMAGE,
  },
];

// ==========================================
// ROVER AND ROBOTICS DIVISION
// ==========================================

const ROVER_ROBOTICS_MEMBERS: DivisionMember[] = [
  {
    name: "K.Maleesha Lakshan Abayawardhana",
    email: "eng-26-01-0339@sltc.edu.lk",
    position: "Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "U.Pasindu Bhanuka",
    email: "eng-26-01-0343@sltc.edu.lk",
    position: "Assistant Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "K.K.Manisha Dinusara",
    email: "cit-25-02-0347@sltc.edu.lk",
    position: "Project Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "W.M.S.S.Chandrathilaka",
    email: "cit-25-01-0296@sltc.edu.lk",
    position: "Secretary",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "S.L.N.Jayasinghe",
    email: "eng-26-01-0047@sltc.edu.lk",
    position: "Coordinator",
    image: PLACEHOLDER_IMAGE,
  },
];

// ==========================================
// AERONAUTICAL DIVISION
// ==========================================

const AERONAUTICAL_MEMBERS: DivisionMember[] = [
  {
    name: "I.W.Ravindu Samarawickrama",
    email: "eng-26-01-0604@sltc.edu.lk",
    position: "Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "D.R.D.T.B.Dhanasekara",
    email: "eng-26-01-0053@sltc.edu.lk",
    position: "Assistant Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Chamith Nimsara",
    email: "tec-26-01-0355@sltc.edu.lk",
    position: "Project Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "S.D.Bentotage",
    email: "eng-26-01-0073@sltc.edu.lk",
    position: "Secretary",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "A.M.S.D.Abeysinghe",
    email: "tec-25-01-0118@sltc.edu.lk",
    position: "Coordinator",
    image: PLACEHOLDER_IMAGE,
  },
];

// ==========================================
// OBSERVATION DIVISION
// ==========================================

const OBSERVATION_MEMBERS: DivisionMember[] = [
  {
    name: "Gimashi Sharindi",
    email: "cit-25-01-0328@sltc.edu.lk",
    position: "Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "H.Shehan Peiris",
    email: "cit-25-02-0075@sltc.edu.lk",
    position: "Assistant Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Shakthi Dinel Jathunarachchi",
    email: "tec-25-01-0757@sltc.edu.lk",
    position: "Project Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Islam Shakira",
    email: "sci-25-01-0712@sltc.edu.lk",
    position: "Secretary",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Y.S.S.L.Geeganage",
    email: "tec-25-01-0703@sltc.edu.lk",
    position: "Coordinator",
    image: PLACEHOLDER_IMAGE,
  },
];

// ==========================================
// BIOMEDICAL AND EARTH SCIENCE DIVISION
// ==========================================

const BIOMEDICAL_EARTH_SCIENCE_MEMBERS: DivisionMember[] = [
  {
    name: "K.K.D.Chamodi Lakshika Kannangara",
    email: "sci-25-01-0041@sltc.edu.lk",
    position: "Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Sahana Jayamanna",
    email: "sci-26-01-0133@sltc.edu.lk",
    position: "Assistant Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "K.D.B.A.R.Premananda",
    email: "eng-26-01-0337@sltc.edu.lk",
    position: "Project Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "K.R.Raneesha Priyashantha",
    email: "sci-25-01-0594@sltc.edu.lk",
    position: "Secretary",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "M.M.Mashara Masuki",
    email: "sci-26-01-0173@sltc.edu.lk",
    position: "Coordinator",
    image: PLACEHOLDER_IMAGE,
  },
];

// ==========================================
// ROCKETRY DIVISION
// ==========================================

const ROCKETRY_MEMBERS: DivisionMember[] = [
  {
    name: "Sahiru Sandeepa",
    email: "cit-25-02-0289@sltc.edu.lk",
    position: "Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Nevith Lasal Warnakulasooriya",
    email: "eng-26-01-0148@sltc.edu.lk",
    position: "Assistant Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "L.Disura Perera",
    email: "cit-25-01-0745@sltc.edu.lk",
    position: "Project Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "J.Methvindi Munasinghe",
    email: "tec-25-01-0078@sltc.edu.lk",
    position: "Secretary",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "D.H.D.Jayasinghe",
    email: "tec-26-01-0362@sltc.edu.lk",
    position: "Coordinator",
    image: PLACEHOLDER_IMAGE,
  },
];

// ==========================================
// FINANCIAL AND MANAGEMENT DIVISION
// ==========================================

const FINANCIAL_MANAGEMENT_MEMBERS: DivisionMember[] = [
  {
    name: "H.G.Sonali Gunawardhana",
    email: "bus-24-02-0175@sltc.ac.lk",
    position: "Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "D.M.Pamindu Dissanayaka",
    email: "eng-26-01-0653@sltc.edu.lk",
    position: "Assistant Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "A.G.Sifras Ahamed",
    email: "cit-25-01-0853@sltc.edu.lk",
    position: "Project Manager",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "W.A.Chathumi Amaya",
    email: "cit-25-02-0377@sltc.edu.lk",
    position: "Secretary",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "D.M.K.G. Dasanayaka",
    email: "eng-26-01-0336@sltc.edu.lk",
    position: "Coordinator",
    image: PLACEHOLDER_IMAGE,
  },
];

// ==========================================
// MAGNETAR DIVISION MEMBERS
// ==========================================

const MAGNETAR_MEMBERS: DivisionMember[] = [
  {
    name: "AI & Content Creator Head (Placeholder)",
    position: "Head - AI and Content Creator",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Content Creator Assistant Head (Placeholder)",
    position: "Assistant Head - Content Creator",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Videography Head (Placeholder)",
    position: "Head - Videography",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Videography Assistant Head (Placeholder)",
    position: "Assistant Head - Videography",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Photography Head (Placeholder)",
    position: "Head - Photography",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Photography Assistant Head (Placeholder)",
    position: "Assistant Head - Photography",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Graphic Design Head (Placeholder)",
    position: "Head - Graphic Design",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Graphic Design Assistant Head (Placeholder)",
    position: "Assistant Head - Graphic Design",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Magnetar Member 01 (Placeholder)",
    position: "Member",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Magnetar Member 02 (Placeholder)",
    position: "Member",
    image: PLACEHOLDER_IMAGE,
  },
  {
    name: "Magnetar Member 03 (Placeholder)",
    position: "Member",
    image: PLACEHOLDER_IMAGE,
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
    members: SATELLITE_IT_MEMBERS,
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
    members: ROVER_ROBOTICS_MEMBERS,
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
    members: AERONAUTICAL_MEMBERS,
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
    members: OBSERVATION_MEMBERS,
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
    members: BIOMEDICAL_EARTH_SCIENCE_MEMBERS,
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
    members: ROCKETRY_MEMBERS,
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
    members: FINANCIAL_MANAGEMENT_MEMBERS,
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
