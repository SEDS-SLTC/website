import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.seo.title,
    template: "%s | SEDS SLTC",
  },
  description: SITE_CONFIG.seo.description,
  openGraph: {
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    type: "website",
    locale: "en_US",
    siteName: "SEDS SLTC",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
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
      <body className="min-h-screen bg-[#03050B] text-[#F4F7FB] antialiased selection:bg-[#4F9CF9]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
