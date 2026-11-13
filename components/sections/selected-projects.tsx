import Link from "next/link";
import { ExplorationDeck } from "@/components/motion/scroll-sequences";
import { visibleProjects } from "@/content/projects";
import { Reveal } from "@/components/motion/reveal";
import { ProjectVisual } from "@/components/projects/project-visual";
import { ProjectFeature } from "@/components/projects/project-feature";
import { SectionHeading } from "@/components/ui/section-heading";
import { Arrow } from "@/components/ui/arrow";

export function SelectedProjects() {
  const featured = visibleProjects.filter((project) => project.featured && project.publicationStatus === "published").sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));
  const studies = visibleProjects.filter((project) => !featured.includes(project));
  const homepageStudies = studies.slice(0, 3);
  return (
    <section id="projects" className="section section-work selected-systems" aria-labelledby="work-title">
      <div className="shell">
        <Reveal><div className="work-heading-row"><SectionHeading index="02" eyebrow="Selected systems" title="Ideas, made tangible." id="work-title" /><p className="section-aside">Software, intelligence,<br className="desktop-break" /> and the physical world.</p></div></Reveal>
        <div className="featured-gallery">
          {featured.map((project) => (
            <div key={project.slug}>
              <Link className="featured-gallery-card" href={`/projects/${project.slug}`}>
                <div className="showcase-bar" aria-hidden="true"><span className="window-dots"><i /><i /><i /></span><span>{project.category}</span></div>
                <ProjectVisual project={project} />
                <div className="featured-gallery-caption">

                  <h3>{project.title}<Arrow /></h3>
                  <p>{project.description}</p><span className="study-action">Explore project ↗</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
        {homepageStudies.length > 0 && <div className="systems-studies"><div className="systems-studies-heading"><h3>Further explorations</h3><p>More projects and concept studies.</p></div><ExplorationDeck items={homepageStudies} /><div className="systems-study-grid desktop-explorations">{homepageStudies.map((project, index) => <Reveal key={project.slug}><ProjectFeature project={project} index={featured.length + index} compact /></Reveal>)}</div></div>}
        <div className="systems-index-link"><Link className="text-link" href="/projects">Explore all projects<Arrow /></Link></div>
      </div>
    </section>
  );
}
