import type { Metadata } from "next";
import Link from "next/link";
import { visibleProjects } from "@/content/projects";
import { siteUrl } from "@/content/site";
import { ProjectIndex } from "@/components/projects/project-index";

export const metadata: Metadata = {
  title: "Projects",
  alternates: siteUrl ? { canonical: new URL("/projects", siteUrl).href } : undefined,
  description: "Explore Ansh Goyal’s projects in computer vision and autonomous systems, alongside clearly labelled sample concepts.",
};

export default function ProjectsPage() {
  return <div className="projects-index shell">
    <Link className="text-link" href="/#projects">← Selected systems</Link>
    <header className="projects-index-heading"><p className="eyebrow">The project collection</p><h1>Systems.<br /><span>And the thinking behind them.</span></h1><p>Computer vision, software and machines. A closer look at the questions, the approach and what is—and isn’t—documented.</p></header>
    <p className="projects-editorial-note">Sample concepts are illustrative studies, not delivered projects or claims about Ansh’s experience. Project publication does not imply production deployment.</p>
    <ProjectIndex projects={visibleProjects} />
  </div>;
}
