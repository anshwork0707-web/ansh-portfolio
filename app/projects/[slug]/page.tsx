import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { visibleProjects, getVisibleProject } from "@/content/projects";
import { profile } from "@/content/profile";
import { siteUrl } from "@/content/site";
import { ProjectVisual } from "@/components/projects/project-visual";
import { ExternalProjectLink, ProjectFeature } from "@/components/projects/project-feature";
import { Arrow } from "@/components/ui/arrow";

type ProjectParams = { params: Promise<{ slug: string }> };

// Wait for complete static output, including not-found results for unlisted slugs.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return visibleProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectParams): Promise<Metadata> {
  const { slug } = await params;
  const project = getVisibleProject(slug);
  if (!project) notFound();
  return {
    title: `${project.title}${project.publicationStatus === "sample" ? " — Sample concept" : ""}`,
    description: project.description,
    ...(project.previewCopy || project.publicationStatus === "sample" ? { robots: { index: false, follow: true } } : {}),
    alternates: siteUrl ? { canonical: new URL(`/projects/${project.slug}`, siteUrl).href } : undefined,
  };
}

export default async function ProjectCaseStudyPage({ params }: ProjectParams) {
  const { slug } = await params;
  const project = getVisibleProject(slug);
  if (!project) notFound();
  const sample = project.publicationStatus === "sample";
  const caseStudy = project.caseStudy;
  const entries = caseStudy ? [
    { id: "overview", label: "Overview", content: caseStudy.overview },
    { id: "challenge", label: "The challenge", content: caseStudy.challenge },
    { id: "constraints", label: "Constraints", content: caseStudy.constraints },
    { id: "approach", label: "Approach", content: caseStudy.approach },
    { id: "architecture", label: "System architecture", content: caseStudy.architecture },
    { id: "decisions", label: "Design decisions", content: caseStudy.decisions },
    { id: "implementation", label: "Implementation", content: caseStudy.implementation },
    { id: "outcome", label: "Outcome", content: caseStudy.outcome },
    { id: "limitations", label: "Limitations & evidence", content: caseStudy.limitations },
    { id: "lessons", label: "Lessons", content: caseStudy.lessons },
  ].filter((entry): entry is { id: string; label: string; content: string } => Boolean(entry.content)) : [];
  const related = (project.relatedProjects ?? []).flatMap((relatedSlug) => {
    const item = getVisibleProject(relatedSlug);
    return item && item.slug !== project.slug ? [item] : [];
  });

  const position = visibleProjects.findIndex(item => item.slug === slug);
  const previous = visibleProjects.at(position - 1);
  const next = visibleProjects[(position + 1) % visibleProjects.length];
  return (
    <article className="project-case-study system-case-study shell">
      <nav className="case-back-links" aria-label="Project navigation"><Link className="text-link" href="/projects">← All projects</Link><Link className="text-link" href="/#projects">Selected systems<Arrow /></Link></nav>
      <header className="system-case-header"><p className="eyebrow case-study-kicker">{project.category}{project.year && ` · ${project.year}`}</p><h1>{project.title}</h1>{project.subtitle && <p className="system-case-subtitle">{project.subtitle}</p>}<p className="project-summary case-study-intro">{project.description}</p>
        {project.previewCopy && <p className="case-publication-notice">Case-study preview · Illustrative text and artwork</p>}
        {sample && <p className="case-publication-notice"><span className="project-sample-label">Sample concept</span>This is an illustrative, fictional study—not a delivered project or a claim about Ansh’s work.</p>}
        {project.slug === "project-light-show" && <p className="case-publication-notice"><span className="project-sample-label">Concept study</span>Visual choreography only. Flight hardware, implementation and results have not been verified.</p>}
        {(project.role || project.team || project.year) && <dl className="case-facts">{project.role && <div><dt>Role</dt><dd>{project.role}</dd></div>}{project.team && <div><dt>Team</dt><dd>{project.team}</dd></div>}{project.year && <div><dt>Year</dt><dd>{project.year}</dd></div>}</dl>}
        {(project.github || project.liveDemo) && <div className="case-external-links">{project.github && <ExternalProjectLink href={project.github}>Source code</ExternalProjectLink>}{project.liveDemo && <ExternalProjectLink href={project.liveDemo}>Live demo</ExternalProjectLink>}</div>}
      </header>
      <ProjectVisual project={project} />
      {project.image?.kind === "pdf" && <div className="case-document-link"><ExternalProjectLink href={project.image.src}>Read project document</ExternalProjectLink></div>}
      {entries.length > 0 ? <div className="system-case-body"><nav className="case-contents" aria-label="On this page"><p className="eyebrow">In this study</p>{entries.map((entry) => <a key={entry.id} href={`#${entry.id}`}>{entry.label}</a>)}</nav><div className="system-case-sections">{entries.map((entry, index) => <section key={entry.id} id={entry.id} aria-labelledby={`${entry.id}-title`}><p className="eyebrow">{String(index + 1).padStart(2, "0")}</p><div><h2 id={`${entry.id}-title`}>{entry.label}</h2><p>{entry.content}</p></div></section>)}</div></div> : <p className="section-note case-study-pending">Further documentation has not been published.</p>}
      {project.technologies.length > 0 && <section className="case-study-tools" aria-labelledby="case-tools-title"><h2 className="eyebrow" id="case-tools-title">Documented technologies</h2><ul className="technology-list">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul></section>}
      {project.gallery.length > 0 && <section className="system-case-gallery" aria-labelledby="case-gallery-title"><h2 id="case-gallery-title">Visual notes</h2><div>{project.gallery.map((media) => <figure key={media.src}>{media.kind === "pdf" ? <ExternalProjectLink href={media.src}>{media.alt || "Project document"}</ExternalProjectLink> : <a href={media.src} target="_blank" rel="noopener noreferrer" aria-label={`Open illustration: ${media.alt} (new tab)`}><Image src={media.src} alt={media.alt} width={media.width ?? 1200} height={media.height ?? 750} sizes="(max-width: 760px) 90vw, 1100px" /></a>}{media.caption && <figcaption>{media.caption}</figcaption>}</figure>)}</div></section>}
      {project.videos && project.videos.length > 0 && <section className="system-case-gallery" aria-labelledby="case-videos-title"><h2 id="case-videos-title">Project recordings</h2>{project.videos.map((video) => <figure key={video.src}><video controls playsInline preload="none" poster={video.poster} aria-label={video.title} src={video.src} /><figcaption>{video.title}</figcaption><ExternalProjectLink href={video.src}>Open recording</ExternalProjectLink></figure>)}</section>}
      {related.length > 0 && <section className="case-related" aria-labelledby="case-related-title"><div className="systems-studies-heading"><h2 id="case-related-title">Continue exploring</h2><Link className="text-link" href="/projects">All projects<Arrow /></Link></div><div className="projects-index-grid">{related.map((item, index) => <ProjectFeature key={item.slug} project={item} index={index} compact />)}</div></section>}
      {visibleProjects.length > 1 && <nav className="case-back-links study-switch" aria-label="Browse project studies">{previous && <Link href={`/projects/${previous.slug}`}>← {previous.title}</Link>}<Link href={`/projects/${next.slug}`}>{next.title} →</Link></nav>}
      <footer className="case-contact"><div><p className="eyebrow">Keep the conversation going</p><h2>Have a system in mind?</h2></div><a className="text-link" href={`mailto:${profile.email}?subject=${encodeURIComponent(`Let’s talk about ${project.title}`)}`}>Let’s talk<Arrow /></a></footer>
    </article>
  );
}
