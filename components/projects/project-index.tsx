"use client";

import { useState } from "react";
import type { Project } from "@/types/portfolio";
import { ProjectFeature } from "@/components/projects/project-feature";

export function ProjectIndex({ projects }: { projects: readonly Project[] }) {
  const [category, setCategory] = useState("All");
  const [publication, setPublication] = useState("all");
  const visible = projects.filter((project) => project.publicationStatus !== "draft");
  const categories = ["All", ...new Set(visible.map((project) => project.category))];
  const filtered = visible.filter((project) => (category === "All" || project.category === category) && (publication === "all" || project.publicationStatus === publication));

  return <div className="projects-browser">
    <div className="projects-filter-bar">
      <fieldset className="projects-filters"><legend className="eyebrow">Explore by discipline</legend><div>{categories.map((item) => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div></fieldset>
      <label className="projects-publication-filter"><span className="eyebrow">Show</span><select value={publication} onChange={(event) => setPublication(event.target.value)}><option value="all">Projects + sample concepts</option><option value="published">Projects only</option><option value="sample">Sample concepts only</option></select></label>
    </div>
    <p className="projects-result-count" role="status" aria-live="polite">{filtered.length} {filtered.length === 1 ? "entry" : "entries"}{category !== "All" && ` in ${category}`}</p>
    {filtered.length ? <div className="projects-index-grid">{filtered.map((project) => <ProjectFeature key={project.slug} project={project} index={visible.indexOf(project)} compact />)}</div> : <div className="projects-empty"><h2>No entries in this selection.</h2><p>Try another discipline or include sample concepts.</p><button type="button" className="text-link" onClick={() => { setCategory("All"); setPublication("all"); }}>Reset filters</button></div>}
  </div>;
}
