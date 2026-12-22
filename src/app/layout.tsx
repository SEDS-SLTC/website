import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_TITLE =
  "SEDS SLTC | Students for the Exploration & Development of Space";
const SITE_DESCRIPTION =
  "The official student-led chapter of SEDS at Sri Lanka Technological Campus (SLTC Research University). Advancing aerospace engineering, astrophysics, satellite research, and space technology in Sri Lanka.";
const SITE_URL = "https://seds.sltc.ac.lk";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#09090B",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | SEDS SLTC",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "SEDS SLTC",
    url: SITE_URL,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-[100dvh] bg-[#09090B] text-[#F5F2EB] antialiased selection:bg-[#F4F4F5]/[0.22] selection:text-white">
        {children}
      </body>
    </html>
  );
}
