import type { Metadata } from "next";
import { siteUrl } from "@/content/site";
import { FlightLab } from "@/components/sections/flight-lab";
import { Hero } from "@/components/sections/hero";
import { AchievementsSection } from "@/components/sections/achievements";
import { SelectedProjects } from "@/components/sections/selected-projects";
import { CertificatesSection } from "@/components/sections/certificates";
import { AboutSection } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";
import { ResumeSection } from "@/components/sections/resume";
import { ContactSection } from "@/components/sections/contact";

export const metadata: Metadata = { alternates: siteUrl ? { canonical: siteUrl.href } : undefined };

export default function HomePage() {
  return <>
    <Hero />
    <FlightLab />
    <SelectedProjects />
    <AchievementsSection />
    <CertificatesSection />
    <ExperienceSection />
    <AboutSection />
    <ResumeSection />
    <ContactSection />
  </>;
}
