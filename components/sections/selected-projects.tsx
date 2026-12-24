import Link from "next/link";
import { ExplorationDeck } from "@/components/motion/scroll-sequences";
import { visibleProjects } from "@/content/projects";
import { Reveal } from "@/components/motion/reveal";
import { FeaturedGallery } from "@/components/projects/featured-gallery";
import { SectionHeading } from "@/components/ui/section-heading";
import { Arrow } from "@/components/ui/arrow";

export function SelectedProjects() {
  const featured = visibleProjects.filter((project) => project.featured && project.publicationStatus === "published").sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));
  const openingSlugs = ["asterune", "robotic-arm", "ganpati-steel"];
  const studies = [
    ...openingSlugs.flatMap(slug => visibleProjects.filter(project => project.slug === slug)),
    ...visibleProjects.filter(project => !featured.includes(project) && !openingSlugs.includes(project.slug) && project.slug !== "coca-cola-3d"),
  ];
  return (
    <section id="projects" className="section section-work selected-systems" aria-labelledby="work-title">
      <div className="shell">
        <Reveal><div className="work-heading-row"><SectionHeading index="02" eyebrow="Selected systems" title="Ideas, made tangible." id="work-title" /><p className="section-aside">Software, intelligence,<br className="desktop-break" /> and the physical world.</p></div></Reveal>
        <FeaturedGallery projects={featured} />
        {studies.length > 0 && <div className="systems-studies"><div className="systems-studies-heading"><h3>Further explorations</h3><p>More projects and concept studies.</p></div><ExplorationDeck items={studies} /></div>}
        <div className="systems-index-link"><Link className="text-link" href="/projects">Explore all projects<Arrow /></Link></div>
      </div>
    </section>
  );
}
