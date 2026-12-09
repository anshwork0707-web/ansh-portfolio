import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { visibleProjects } from "@/content/projects";
import { siteUrl } from "@/content/site";
import { ProjectIndex } from "@/components/projects/project-index";

export const metadata: Metadata = {
  title: "Projects",
  alternates: siteUrl ? { canonical: new URL("/projects", siteUrl).href } : undefined,
  description: "Explore Ansh Goyal’s websites, software, AI and robotics projects.",
};

export default function ProjectsPage() {
  return <div className="projects-index shell">
    <Link className="text-link" href="/#projects">← Selected systems</Link>
    <header className="projects-index-heading"><p className="eyebrow">The project collection</p><h1>All projects.</h1><p>Browse the builds by discipline.</p></header>
    <Suspense fallback={<p>Loading project collection…</p>}><ProjectIndex projects={visibleProjects} /></Suspense>
  </div>;
}
