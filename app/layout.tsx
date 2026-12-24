import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";
import "./portfolio.css";
import "./projects.css";
import "./certificates.css";
import "./studio.css";

import { CinematicMotion } from "@/components/motion/cinematic-motion";
import { FlightInterface } from "@/components/motion/flight-interface";
import { indexable, siteDescription, siteUrl } from "@/content/site";

export const metadata: Metadata = {
  title: {
    default: "Ansh Goyal — AI & Software Engineer | IoT & Robotics Builder",
    template: "%s — Ansh Goyal",
  },
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  description: siteDescription,
  openGraph: { title: "Ansh Goyal / Engineering beyond the screen", description: siteDescription, type: "website", siteName: "Ansh Goyal" },
  twitter: { card: "summary_large_image", title: "Ansh Goyal / Engineering beyond the screen", description: siteDescription },
  robots: { index: indexable, follow: indexable },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <FlightInterface />
        <CinematicMotion />
        <Analytics />
      </body>
    </html>
  );
}
