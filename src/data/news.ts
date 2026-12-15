export interface NewsItem {
  id: string;
  title: string;
  description: string;
  /** Display date, e.g. "12 March 2026". */
  date: string;
  /** Optional machine-readable date for the <time> element (YYYY-MM-DD). */
  dateTime?: string;
  category?: string;
  image: string;
  imageAlt: string;
  /** Optional link for a "Read More" action. External URLs open in a new tab. */
  href?: string;
  linkLabel?: string;
}

// ==========================================
// LATEST NEWS
// Replace these placeholders with official SEDS SLTC news, announcements,
// achievements, and activity updates. The carousel adapts automatically
// to the number of items in this list.
// ==========================================

export const LATEST_NEWS: NewsItem[] = [
  {
    id: "news-01",
    title: "News Title Placeholder 01",
    description:
      "Placeholder summary for an official SEDS SLTC announcement. Replace with the real news content.",
    date: "Date Placeholder",
    category: "Announcement",
    image: "/images/events/stargaze-hero.svg",
    imageAlt: "Placeholder image for news item 01",
  },
  {
    id: "news-02",
    title: "News Title Placeholder 02",
    description:
      "Placeholder summary for a SEDS SLTC achievement. Replace with the official details.",
    date: "Date Placeholder",
    category: "Achievement",
    image: "/images/projects/project-orbital.svg",
    imageAlt: "Placeholder image for news item 02",
  },
  {
    id: "news-03",
    title: "News Title Placeholder 03",
    description:
      "Placeholder summary for a SEDS SLTC workshop, session, or activity. Replace with the official details.",
    date: "Date Placeholder",
    category: "Activity",
    image: "/images/about/about-lab.svg",
    imageAlt: "Placeholder image for news item 03",
  },
  {
    id: "news-04",
    title: "News Title Placeholder 04",
    description:
      "Placeholder summary for a SEDS SLTC update. Replace with the official news content.",
    date: "Date Placeholder",
    category: "Update",
    image: "/images/hero/earth-horizon.svg",
    imageAlt: "Placeholder image for news item 04",
  },
  {
    id: "news-05",
    title: "News Title Placeholder 05",
    description:
      "Placeholder summary for a division initiative or community activity. Replace with the official details.",
    date: "Date Placeholder",
    category: "Activity",
    image: "/images/divisions/division-space.svg",
    imageAlt: "Placeholder image for news item 05",
  },
  {
    id: "news-06",
    title: "News Title Placeholder 06",
    description:
      "Placeholder summary for an upcoming SEDS SLTC event announcement. Replace with the official details.",
    date: "Date Placeholder",
    category: "Announcement",
    image: "/images/events/stargaze-hero.svg",
    imageAlt: "Placeholder image for news item 06",
  },
];
