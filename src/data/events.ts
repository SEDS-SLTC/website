export interface AwardItem {
  id: string;
  title: string;
  description: string;
  year?: string;
  image: string;
  imageAlt: string;
}

export interface StargazePhoto {
  id: string;
  src: string;
}

export interface FlagshipEvent {
  label: string;
  name: string;
  subtitle: string;
  description: string;
  purpose: string;
  aboutTitle: string;
  aboutDescription: string;
  highlights: string[];
  awards: AwardItem[];
  image: string;
  imageAlt: string;
  externalUrl: string;
  ctaLabel: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface GalleryCollection {
  id: string;
  eventName: string;
  dateOrYear?: string;
  description?: string;
  coverImage: string;
  coverAlt: string;
  images: GalleryImage[];
}

// Replace with official STARGAZE description and external website URL.
export const STARGAZE_EVENT: FlagshipEvent = {
  label: "Signature Event",
  name: "STARGAZE",
  subtitle: "The Flagship Event of SEDS SLTC",
  description:
    "STARGAZE is the flagship event of SEDS SLTC, bringing together students, astronomy enthusiasts, and curious minds to explore the night sky, space science, and the spirit of discovery. Replace this placeholder with the official event overview.",
  purpose:
    "STARGAZE aims to ignite curiosity about space, foster scientific thinking, and create an inclusive community of aspiring space enthusiasts. The event bridges the gap between academic knowledge and hands-on space exploration experiences. Replace this placeholder with the official purpose and vision statement.",
  aboutTitle: "About the Event",
  aboutDescription:
    "STARGAZE is a multi-day celebration of astronomy, space science, and human curiosity. The event features telescope observation sessions, expert guest lectures, interactive workshops, astrophotography challenges, and collaborative team activities that bring the wonders of the cosmos closer to every participant. Replace this placeholder with the official detailed event description.",
  highlights: [
    "Telescope observation sessions under clear night skies",
    "Expert guest lectures on astronomy and space science",
    "Interactive workshops and hands-on demonstrations",
    "Astrophotography challenges and competitions",
    "Collaborative team activities and space trivia",
  ],
  awards: [
    {
      id: "award-01",
      title: "Award Title 01 (Placeholder)",
      description:
        "Replace with the official details of the first STARGAZE award and recognition.",
      year: "Year Placeholder",
      image: "/images/events/stargaze-hero.svg",
      imageAlt: "Placeholder image for STARGAZE award 01",
    },
    {
      id: "award-02",
      title: "Award Title 02 (Placeholder)",
      description:
        "Replace with the official details of the second STARGAZE award and recognition.",
      year: "Year Placeholder",
      image: "/images/events/stargaze-hero.svg",
      imageAlt: "Placeholder image for STARGAZE award 02",
    },
  ],
  image: "/images/events/stargaze-hero.svg",
  imageAlt: "Telescopes and stargazers beneath a clear night sky",
  externalUrl: "https://example.com/stargaze-placeholder",
  ctaLabel: "Visit STARGAZE Website",
};

// ==========================================
// PAST STARGAZE EVENTS — PHOTO SHOWCASE
// ==========================================

export const STARGAZE_PAST_PHOTOS: StargazePhoto[] = [
  {
    id: "stargaze-photo-01",
    src: "/images/events/stargaze/sg1.jpg",
  },
  {
    id: "stargaze-photo-02",
    src: "/images/events/stargaze/sg2.jpg",
  },
  {
    id: "stargaze-photo-03",
    src: "/images/events/stargaze/sg3.jpg",
  },
  {
    id: "stargaze-photo-04",
    src: "/images/events/stargaze/sg4.jpg",
  },
  {
    id: "stargaze-photo-05",
    src: "/images/events/stargaze/sg5.jpg",
  },
  {
    id: "stargaze-photo-06",
    src: "/images/events/stargaze/sg6.jpg",
  },
  {
    id: "stargaze-photo-07",
    src: "/images/events/stargaze/sg7.jpg",
  },
  {
    id: "stargaze-photo-08",
    src: "/images/events/stargaze/sg8.jpg",
  },
  {
    id: "stargaze-photo-09",
    src: "/images/events/stargaze/sg9.jpg",
  },
  {
    id: "stargaze-photo-10",
    src: "/images/events/stargaze/sg10.jpg",
  },
  {
    id: "stargaze-photo-11",
    src: "/images/events/stargaze/sg11.jpg",
  },
  {
    id: "stargaze-photo-12",
    src: "/images/events/stargaze/sg12.jpg",
  },
  {
    id: "stargaze-photo-13",
    src: "/images/events/stargaze/sg13.jpg",
  },
  {
    id: "stargaze-photo-14",
    src: "/images/events/stargaze/sg14.jpg",
  },
  {
    id: "stargaze-photo-15",
    src: "/images/events/stargaze/sg15.jpg",
  },
  {
    id: "stargaze-photo-16",
    src: "/images/events/stargaze/sg16.jpg",
  },
  {
    id: "stargaze-photo-17",
    src: "/images/events/stargaze/sg17.jpg",
  },
  {
    id: "stargaze-photo-18",
    src: "/images/events/stargaze/sg18.jpg",
  },
  {
    id: "stargaze-photo-19",
    src: "/images/events/stargaze/sg19.jpg",
  },
  {
    id: "stargaze-photo-20",
    src: "/images/events/stargaze/sg20.jpg",
  },
  {
    id: "stargaze-photo-21",
    src: "/images/events/stargaze/sg21.jpg",
  },
  {
    id: "stargaze-photo-22",
    src: "/images/events/stargaze/sg22.jpg",
  },
  {
    id: "stargaze-photo-23",
    src: "/images/events/stargaze/sg23.jpg",
  },
  {
    id: "stargaze-photo-24",
    src: "/images/events/stargaze/sg24.jpg",
  },
];

// Replace with official event collections, dates, and photographs.
export const GALLERY_COLLECTIONS: GalleryCollection[] = [
  {
    id: "collection-01",
    eventName: "Event Collection 01 (Placeholder)",
    dateOrYear: "Year Placeholder",
    description:
      "Placeholder gallery collection for a past SEDS SLTC event, workshop, or observation night.",
    coverImage: "/images/events/stargaze-hero.svg",
    coverAlt: "Event Collection 01 cover photograph",
    images: [
      {
        id: "c1-img-1",
        src: "/images/events/stargaze-hero.svg",
        alt: "Placeholder photograph 1 from Event Collection 01",
        caption: "Placeholder caption 01",
      },
      {
        id: "c1-img-2",
        src: "/images/hero/earth-horizon.svg",
        alt: "Placeholder photograph 2 from Event Collection 01",
        caption: "Placeholder caption 02",
      },
      {
        id: "c1-img-3",
        src: "/images/divisions/division-space.svg",
        alt: "Placeholder photograph 3 from Event Collection 01",
        caption: "Placeholder caption 03",
      },
    ],
  },
  {
    id: "collection-02",
    eventName: "Event Collection 02 (Placeholder)",
    dateOrYear: "Year Placeholder",
    description:
      "Placeholder gallery collection for student engineering sessions and technical workshops.",
    coverImage: "/images/about/about-lab.svg",
    coverAlt: "Event Collection 02 cover photograph",
    images: [
      {
        id: "c2-img-1",
        src: "/images/about/about-lab.svg",
        alt: "Placeholder photograph 1 from Event Collection 02",
        caption: "Placeholder caption 01",
      },
      {
        id: "c2-img-2",
        src: "/images/projects/project-orbital.svg",
        alt: "Placeholder photograph 2 from Event Collection 02",
        caption: "Placeholder caption 02",
      },
    ],
  },
  {
    id: "collection-03",
    eventName: "Event Collection 03 (Placeholder)",
    dateOrYear: "Year Placeholder",
    description:
      "Placeholder gallery collection for space outreach, seminars, and community gatherings.",
    coverImage: "/images/projects/project-orbital.svg",
    coverAlt: "Event Collection 03 cover photograph",
    images: [
      {
        id: "c3-img-1",
        src: "/images/projects/project-orbital.svg",
        alt: "Placeholder photograph 1 from Event Collection 03",
        caption: "Placeholder caption 01",
      },
      {
        id: "c3-img-2",
        src: "/images/divisions/division-space.svg",
        alt: "Placeholder photograph 2 from Event Collection 03",
        caption: "Placeholder caption 02",
      },
    ],
  },
];
