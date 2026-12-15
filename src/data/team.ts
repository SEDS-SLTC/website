
export type ExComGroup = "director-board" | "staff";

export interface TeamMemberBase {
  id: string;
  name: string;
  position: string;
  subtitle?: string;
  image: string;
  email?: string;
}

export interface TeamMember extends TeamMemberBase {
  group: ExComGroup;
}

// ==========================================
// ADVISORY PANEL
// ==========================================

export const ADVISORY_PANEL: TeamMemberBase[] = [
  // FIRST ROW (2 MEMBERS)
  {
    id: "advisory-01",
    name: "Mr. Nuwan Attanayake",
    position: "Academic Advisor",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    id: "advisory-02",
    name: "Prof. Lasith Yasakethu",
    position: "Senior Treasurer",
    image: "/images/team/placeholder-avatar.svg",
  },

  // SECOND ROW (3 MEMBERS)
  {
    id: "advisory-03",
    name: "Vihanga Gimhan",
    position: "Chairperson",
    subtitle: "SEDS SLTC 25/26",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    id: "advisory-04",
    name: "Loshana Kumburegedara",
    position: "Treasurer",
    subtitle: "SEDS SLTC 25/26",
    image: "/images/team/placeholder-avatar.svg",
  },
  {
    id: "advisory-05",
    name: "Damiru Dilmith",
    position: "Ground Station Manager",
    subtitle: "SEDS SLTC 25/26",
    image: "/images/team/placeholder-avatar.svg",
  },
];

// ==========================================
// CURRENT EXECUTIVE COMMITTEE
// ==========================================

export const CURRENT_EXCOM: TeamMember[] = [
  // DIRECTOR BOARD
  {
    id: "excom-01",
    name: "Dinush Perera",
    position: "Chairman",
    email: "eng-23-01-0006@sltc.ac.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "director-board",
  },
  {
    id: "excom-04",
    name: "Sadewmina Prabashwara",
    position: "Secretary",
    email: "eng-25-01-0612@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "director-board",
  },
  {
    id: "excom-08",
    name: "Vinayu Gunathilake",
    position: "Secretary",
    email: "tec-25-01-0051@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "director-board",
  },
  {
    id: "excom-02",
    name: "Dilusha Sugandha",
    position: "Vice Chairman",
    email: "tec-25-01-0512@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "director-board",
  },
  {
    id: "excom-03",
    name: "Aishya Kaushan",
    position: "Vice Chairman",
    email: "eng-26-01-0146@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "director-board",
  },
  {
    id: "excom-05",
    name: "Kithmini Ranathunga",
    position: "Treasurer",
    email: "cit-24-01-0341@sltc.ac.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "director-board",
  },
  {
    id: "excom-07",
    name: "Upeksha Withana",
    position: "Groundstation Manager",
    email: "eng-23-02-0039@sltc.ac.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "director-board",
  },
  {
    id: "excom-06",
    name: "Methum Mandinu",
    position: "Web & Technology Manager",
    email: "cit-25-01-0351@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "director-board",
  },

  // STAFF
  {
    id: "excom-09",
    name: "Anulka Wijayantha",
    position: "Assistant Secretary",
    email: "cit-25-01-0697@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "excom-10",
    name: "Sineth Senarathne",
    position: "Assistant Treasurer",
    email: "tec-25-01-0689@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "excom-11",
    name: "Bhashitha Vimukthi",
    position: "Assistant Web & Technology Manager",
    email: "cit-25-02-0117@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "excom-12",
    name: "Pahan Chamalka",
    position: "Project Manager",
    email: "tec-25-01-0496@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "excom-13",
    name: "Imasha Lakshitha",
    position: "Assistant Project Manager",
    email: "eng-25-01-0605@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "excom-14",
    name: "Inosh Kaveesha",
    position: "Publication Manager",
    email: "tec-25-01-0154@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "excom-15",
    name: "Tharushi Sathsarani Navodya",
    position: "Assistant Publication Manager",
    email: "sci-25-01-0654@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "excom-16",
    name: "Apeksha Wickramaarachchi",
    position: "Coordinator",
    email: "sci-25-01-0597@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "excom-17",
    name: "Tharusha Dinuka",
    position: "Membership Development Manager",
    email: "tec-25-01-0513@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "excom-18",
    name: "Achira Sasanga",
    position: "Chief Editor",
    email: "cit-25-01-0193@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "excom-19",
    name: "Hasindu Tharaka",
    position: "Assistant Chief Editor",
    email: "cit-26-01-0599@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "excom-20",
    name: "Poojani Onethra",
    position: "Content Creator",
    email: "cit-25-01-0741@sltc.edu.lk",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
];

// ==========================================
// PAST EXECUTIVE COMMITTEE
// Previous committee only
// ==========================================

export const PAST_EXCOM: TeamMember[] = [
  // DIRECTOR BOARD
  {
    id: "past-01",
    name: "Previous Chairman",
    position: "Chairman",
    image: "/images/team/placeholder-avatar.svg",
    group: "director-board",
  },
  {
    id: "past-02",
    name: "Previous Vice Chairman",
    position: "Vice Chairman",
    image: "/images/team/placeholder-avatar.svg",
    group: "director-board",
  },
  {
    id: "past-03",
    name: "Previous Vice Chairman",
    position: "Vice Chairman",
    image: "/images/team/placeholder-avatar.svg",
    group: "director-board",
  },
  {
    id: "past-04",
    name: "Previous Secretary",
    position: "Secretary",
    image: "/images/team/placeholder-avatar.svg",
    group: "director-board",
  },
  {
    id: "past-05",
    name: "Previous Treasurer",
    position: "Treasurer",
    image: "/images/team/placeholder-avatar.svg",
    group: "director-board",
  },
  {
    id: "past-06",
    name: "Previous Web & Technology Manager",
    position: "Web & Technology Manager",
    image: "/images/team/placeholder-avatar.svg",
    group: "director-board",
  },
  {
    id: "past-07",
    name: "Previous Groundstation Manager",
    position: "Groundstation Manager",
    image: "/images/team/placeholder-avatar.svg",
    group: "director-board",
  },

  // STAFF
  {
    id: "past-08",
    name: "Previous Assistant Secretary",
    position: "Assistant Secretary",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "past-09",
    name: "Previous Assistant Secretary",
    position: "Assistant Secretary",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "past-10",
    name: "Previous Assistant Treasurer",
    position: "Assistant Treasurer",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "past-11",
    name: "Previous Assistant Web & Technology Manager",
    position: "Assistant Web & Technology Manager",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "past-12",
    name: "Previous Project Manager",
    position: "Project Manager",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "past-13",
    name: "Previous Assistant Project Manager",
    position: "Assistant Project Manager",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "past-14",
    name: "Previous Publication Manager",
    position: "Publication Manager",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "past-15",
    name: "Previous Assistant Publication Manager",
    position: "Assistant Publication Manager",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "past-16",
    name: "Previous Coordinator",
    position: "Coordinator",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "past-17",
    name: "Previous Membership Development Manager",
    position: "Membership Development Manager",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "past-18",
    name: "Previous Chief Editor",
    position: "Chief Editor",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "past-19",
    name: "Previous Assistant Chief Editor",
    position: "Assistant Chief Editor",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
  {
    id: "past-20",
    name: "Previous Content Creator",
    position: "Content Creator",
    image: "/images/team/placeholder-avatar.svg",
    group: "staff",
  },
];
