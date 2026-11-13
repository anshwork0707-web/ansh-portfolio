import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/types/portfolio";
import { Arrow } from "@/components/ui/arrow";
import { ProjectVisual } from "@/components/projects/project-visual";

export function ExternalProjectLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">{children}<Arrow /><span className="sr-only"> — opens in a new tab</span></a>;
}

export function ProjectFeature({ project, index, compact = false }: { project: Project; index: number; compact?: boolean }) {
  if (project.publicationStatus === "draft") return null;
  const sample = project.publicationStatus === "sample";

  return (
    <article className={`system-project ${compact ? "system-project--compact" : "system-project--feature"}`} aria-labelledby={`project-${project.slug}`}>
      <Link className="system-project-art-link" href={`/projects/${project.slug}`} aria-label={`Explore ${project.title}${sample ? " — sample concept" : ""}`}><div className="project-window-bar" aria-hidden="true"><span className="window-dots"><i /><i /><i /></span><span>{project.title}</span><span>{sample ? "CONCEPT STUDY" : "PROJECT STUDY"} ↗</span></div><ProjectVisual project={project} /><span className="system-project-open" aria-hidden="true"><Arrow /></span></Link>
      <div className="system-project-details">
        <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
        <div className="system-project-copy">
          <div className="system-project-kicker"><p className="eyebrow">{project.category}{project.year && ` / ${project.year}`}</p>{sample && <span className="project-sample-label">Sample concept</span>}{project.slug === "project-light-show" && <span className="project-sample-label">Concept study</span>}</div>
          <h3 id={`project-${project.slug}`}><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
          {project.subtitle && <p className="system-project-subtitle">{project.subtitle}</p>}
          <p className="project-summary">{project.description}</p>
          {project.technologies.length > 0 && <ul className="technology-list" aria-label="Technologies">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>}
          {project.role && <p className="project-role">Role · {project.role}</p>}
        </div>
        <div className="system-project-actions">
          <Link className="text-link" href={`/projects/${project.slug}`}>{sample ? "Explore concept" : "Explore project"}<Arrow /></Link>
          {project.github && <ExternalProjectLink href={project.github}>Source code</ExternalProjectLink>}
          {project.liveDemo && <ExternalProjectLink href={project.liveDemo}>Live demo</ExternalProjectLink>}
        </div>
      </div>
    </article>
  );
}
