<div align="center">

<img src="./public/sedslogo.png" alt="SEDS SLTC Logo" width="180" />

# SEDS SLTC

**Students for the Exploration and Development of Space — Sri Lanka Technology Campus**

### *Beyond Earth. Beyond Limits.*

*Exploring the unknown. Inspiring innovation. Building the future of space exploration.*

<br />

![Next.js](https://img.shields.io/badge/Next.js-16.4-000000?style=for-the-badge&logo=nextdotjs&logoColor=FFFFFF)
![React](https://img.shields.io/badge/React-19.3-0F172A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=FFFFFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-14-0055FF?style=for-the-badge&logo=framer&logoColor=FFFFFF)
![Lucide React](https://img.shields.io/badge/Lucide_React-Icons-0F172A?style=for-the-badge&logo=lucide&logoColor=F4F7FB)

<br />

`SEDS SLTC GROUND STATION · 6.8539° N / 80.0927° E · EST. 2020`

</div>

---

## 🌌 About the Project

This repository houses the official website of **SEDS SLTC** (*Students for the Exploration and Development of Space*), the student chapter at **Sri Lanka Technology Campus**, based at the satellite station premises in **Padukka, Sri Lanka**.

Founded in **2020** as a nonprofit student organization, SEDS SLTC brings together students from diverse engineering, science, technology, management, and creative disciplines to advance space exploration and development as a field of science. The website serves as the chapter's central digital presence—showcasing its eight specialized divisions, student-led aerospace and research initiatives, flagship events, leadership crew, observational infrastructure, and community milestones.

---

## 🛰️ Website Features

| Section | Route | Overview |
| :--- | :--- | :--- |
| **Home** | `/` | Deep-space landing experience featuring an Earth-horizon hero with Ground Station telemetry, a chapter introduction, a stepped **Latest News** carousel, an interactive **Explore Our Divisions** selector, and a **STARGAZE** flagship preview. |
| **About Us** | `/about` | Dedicated organizational profile covering **About SEDS**, **About SEDS SLTC** (institutional metadata), the **Padukka Ground Station** (coordinates, Google Maps directions, and booking CTA), and the **Radio Telescope** initiative. |
| **Divisions** | `/divisions` | Full directory of all eight SEDS SLTC divisions with quick-jump navigation, alternating visual overviews, detailed descriptions, and division member rosters. |
| **Projects** | `/projects` | Showcase of ongoing and upcoming student-led aerospace, engineering, and space science projects with status categorization and interactive project detail modals. |
| **Stargaze** | `/stargaze` | Dedicated experience for **STARGAZE**, SEDS SLTC's flagship astronomy and space science event—including event details, highlights, awards and recognition, and a continuous hover-to-pause **Past STARGAZE Moments** photo showcase. |
| **Our Team** | `/team` | Complete crew showcase presenting the **Advisory Panel** alongside an interactive **Executive Committee** switcher for **Current ExCom** and **Past ExCom** (**Director Board** and **Staff**). |
| **Gallery** | `/gallery` | Curated event photography collections capturing observation nights, technical workshops, and community gatherings with a full lightbox viewer and thumbnail filmstrip. |
| **Ground Station Booking** | [External Portal](https://seds-sltc-gs-booking.web.app/#review) | Direct access from both the site-wide navigation bar and the About page's Ground Station section to the **SEDS SLTC Ground Station Booking** web application. |

---

## 🚀 Divisions

SEDS SLTC operates through eight specialized divisions uniting technical engineering, scientific research, management, and creative storytelling:

| # | Division | Focus Area |
| :-: | :--- | :--- |
| **01** | **Satellite and IT** | Satellite technologies, communication systems, software engineering, data, and computing foundations for space exploration. |
| **02** | **Rover and Robotics** | Autonomous systems, robotic mechanisms, sensors, and engineering solutions inspired by planetary surface exploration. |
| **03** | **Aeronautical** | Aerodynamics, flight mechanics, aircraft design, and aerospace engineering research and practical projects. |
| **04** | **Observation** | Astronomy, celestial observation, telescopes, and observational science initiatives exploring the universe beyond Earth. |
| **05** | **Biomedical and Earth Science** | Space biology, human factors, environmental science, and Earth observation linking life sciences with space exploration. |
| **06** | **Rocketry** | Propulsion systems, launch vehicle concepts, and rocketry design and engineering. |
| **07** | **Financial and Management** | Strategic planning, financial coordination, resource management, and organizational operations across chapter initiatives. |
| **08** | **Magnetar** | Creative and media division spanning AI and content creation, astrophotography, and video editing. |

---

## 🛠️ Technology Stack

Built on a modern, strictly typed Next.js architecture focused on visual polish, accessibility, and fast static delivery:

| Technology | Version | Role |
| :--- | :--- | :--- |
| **Next.js** | `16.4.6` | App Router, static page prerendering, Turbopack, Cache Components, and Partial Prefetching |
| **React** | `19.3.0` | Composable Server and Client Component architecture |
| **TypeScript** | `5` | End-to-end static type safety across routes, components, and centralized data modules |
| **Tailwind CSS** | `4.3.3` | Utility-first styling via `@tailwindcss/turbopack` with custom dark-space visual tokens |
| **Framer Motion** | `14.14.0` | Smooth parallax motion, route-aware transitions, interactive tabs, and reduced-motion-safe reveals |
| **Lucide React** | `1.80.0` | Consistent SVG vector iconography across navigation, UI controls, and divisions |
| **ESLint** | `9` | Static code quality enforcement via `eslint-config-next` |

---

## 📁 Project Structure

```text
seds-sltc/
├── public/
│   ├── sedslogo.png                # Official SEDS SLTC emblem
│   └── images/                     # Visual assets organized by section (hero, about, divisions, events/stargaze, projects, team)
├── src/
│   ├── app/                        # Next.js App Router pages & global layout
│   │   ├── layout.tsx              # Shared dark-space shell (Navbar, SpaceBackground, JoinSection, Footer)
│   │   ├── page.tsx                # Homepage (/)
│   │   ├── about/page.tsx          # About Us (/about)
│   │   ├── divisions/page.tsx      # Divisions Directory (/divisions)
│   │   ├── projects/page.tsx       # Projects Showcase (/projects)
│   │   ├── stargaze/page.tsx       # STARGAZE Flagship Event (/stargaze)
│   │   ├── team/page.tsx           # Advisory Panel & Executive Committee (/team)
│   │   └── gallery/page.tsx        # Event Gallery (/gallery)
│   ├── components/                 # Modular UI organized by domain (home, about, divisions, projects, stargaze, team, layout, ui)
│   └── data/                       # Centralized typed content modules (site, about, divisions, news, projects, events, team)
├── next.config.ts                  # Next.js, Turbopack, and image configuration
├── package.json                    # Project metadata and dependencies
└── tsconfig.json                   # TypeScript compiler configuration
```

---

## ☁️ Deployment

The website is structured as a statically prerendered Next.js App Router application designed for seamless deployment on **Vercel**, delivering fast global edge caching across all routes (`/`, `/about`, `/divisions`, `/projects`, `/stargaze`, `/team`, and `/gallery`).

---

## ✨ Our Mission

> Curiosity has no boundaries. At **SEDS SLTC**, we empower students to explore ideas, build aerospace and scientific technology, and collaborate toward a future among the stars.
>
> ***Beyond Earth. Beyond Limits.***

---

## 📡 Contact

**SEDS SLTC**  
Sri Lanka Technology Campus  
Ingiriya Road, Padukka, Sri Lanka  
📧 [seds@sltc.ac.lk](mailto:seds@sltc.ac.lk)  
🛰️ [Ground Station Booking](https://seds-sltc-gs-booking.web.app/#review)

<br />

[![LinkedIn](https://img.shields.io/badge/LinkedIn-SEDS_SLTC-0A66C2?style=for-the-badge&logo=linkedin&logoColor=FFFFFF)](https://lk.linkedin.com/company/seds-sltc)
[![Instagram](https://img.shields.io/badge/Instagram-@seds__sltc-E4405F?style=for-the-badge&logo=instagram&logoColor=FFFFFF)](https://www.instagram.com/seds_sltc/)
[![Facebook](https://img.shields.io/badge/Facebook-SLTCSEDS-1877F2?style=for-the-badge&logo=facebook&logoColor=FFFFFF)](https://web.facebook.com/SLTCSEDS/)

---

<div align="center">
<sub>© 2026 SEDS SLTC · Students for the Exploration and Development of Space · Padukka, Sri Lanka</sub>
</div>
