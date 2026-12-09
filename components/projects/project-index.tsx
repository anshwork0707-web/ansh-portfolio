"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Project } from "@/types/portfolio";
import { ProjectFeature } from "@/components/projects/project-feature";

export function ProjectIndex({ projects }: { projects: readonly Project[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const disciplines: Record<string, string[]> = {
    Websites: ["ganpati-steel", "coca-cola-3d"],
    Software: ["asterune", "aeris", "puc-management", "bug-busters"],
    AI: ["zeroday", "bug-busters"],
    Robotics: ["drone", "land-rover", "robotic-arm"],
  };
  const visible = projects.filter(project => project.publicationStatus !== "draft");
  const categories = ["All", ...Object.keys(disciplines)];
  const requested = params.get("category") ?? "All";
  const category = categories.includes(requested) ? requested : "All";
  function setCategory(value: string) {
    const next = new URLSearchParams(params.toString());
    if (value === "All") next.delete("category");
    else next.set("category", value);
    router.replace(next.size ? pathname + "?" + next : pathname, { scroll: false });
  }
  const filtered = visible.filter(project => category === "All" || disciplines[category]?.includes(project.slug));

  return <div className="projects-browser">
    <div className="projects-filter-bar">
      <fieldset className="projects-filters"><legend className="eyebrow">Explore by discipline</legend><div>{categories.map((item) => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div></fieldset>
    </div>
    <p className="projects-result-count" role="status" aria-live="polite">{filtered.length} {filtered.length === 1 ? "entry" : "entries"}{category !== "All" && ` in ${category}`}</p>
    {filtered.length ? <div className="projects-index-grid">{filtered.map((project) => <ProjectFeature key={project.slug} project={project} index={visible.indexOf(project)} compact />)}</div> : <div className="projects-empty"><h2>No entries in this selection.</h2><p>Choose another discipline.</p><button type="button" className="text-link" onClick={() => { setCategory("All");  }}>Reset filters</button></div>}
  </div>;
}
