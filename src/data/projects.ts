export type ProjectStatus = "Ongoing" | "Completed" | "Coming Soon";

export interface ProjectGalleryItem {
  src: string;
  alt: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  description: string;
  fullDescription?: string;
  status: ProjectStatus;
  image: string;
  imageAlt: string;
  gallery?: ProjectGalleryItem[];
  objectives?: string[];
  href?: string;
}

// Replace with official SEDS SLTC ongoing and upcoming projects.
export const PROJECTS: ProjectItem[] = [
  {
    id: "project-placeholder-01",
    name: "Project Placeholder 01",
    category: "Division 01",
    description:
      "Placeholder summary for an ongoing student-led aerospace or space science project at SEDS SLTC.",
    status: "Ongoing",
    image: "/images/projects/project-orbital.svg",
    imageAlt: "Placeholder visual for Project 01",
    href: "https://example.com/project-01-placeholder",
  },
  {
    id: "project-placeholder-02",
    name: "Project Placeholder 02",
    category: "Division 02",
    description:
      "Placeholder summary for an ongoing student-led engineering or telemetry project at SEDS SLTC.",
    status: "Ongoing",
    image: "/images/about/about-lab.svg",
    imageAlt: "Placeholder visual for Project 02",
    href: "https://example.com/project-02-placeholder",
  },
  {
    id: "project-placeholder-03",
    name: "Project Placeholder 03",
    category: "Division 04",
    description:
      "Placeholder summary for an ongoing research and development initiative at SEDS SLTC.",
    status: "Ongoing",
    image: "/images/divisions/division-space.svg",
    imageAlt: "Placeholder visual for Project 03",
    href: "https://example.com/project-03-placeholder",
  },
  {
    id: "project-placeholder-04",
    name: "Upcoming Mission 01 (Placeholder)",
    category: "Division 03",
    description:
      "Placeholder summary for an upcoming mission or initiative currently in the planning phase.",
    status: "Coming Soon",
    image: "/images/projects/project-orbital.svg",
    imageAlt: "Placeholder visual for Upcoming Mission 01",
    href: "https://example.com/upcoming-01-placeholder",
  },
  {
    id: "project-placeholder-05",
    name: "Upcoming Mission 02 (Placeholder)",
    category: "Division 06",
    description:
      "Placeholder summary for an upcoming collaborative space technology initiative.",
    status: "Coming Soon",
    image: "/images/events/stargaze-hero.svg",
    imageAlt: "Placeholder visual for Upcoming Mission 02",
  },
];
