"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ProjectVisual } from "./project-visual";
import { Arrow } from "@/components/ui/arrow";
import type { Project } from "@/types/portfolio";

export function FeaturedGallery({ projects }: { projects: readonly Project[] }) {
  const gallery = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cards = Array.from(gallery.current!.querySelectorAll<HTMLElement>(".featured-gallery-card"));
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    const clear = () => cards.forEach(card => {
      for (const name of ["--arrival", "--depth", "--zoom"]) card.style.removeProperty(name);
    });
    const update = () => {
      frame = 0;
      if (!motion.matches) { clear(); return; }
      const height = innerHeight;
      const positions = cards.map(card => card.parentElement!.getBoundingClientRect().top);
      const clamp = (value: number) => Math.max(0, Math.min(1, value));
      cards.forEach((card, index) => {
        const top = positions[index];
        if (top > height + 80) return;
        const arrival = clamp((top - height * .16) / (height * .84));
        const overlap = clamp(1 - ((positions[index + 1] ?? height * 2) - height * .12) / (height * .67));
        card.style.setProperty("--arrival", (arrival * 48).toFixed(2) + "px");
        card.style.setProperty("--depth", (1 - arrival * .055 - overlap * .06).toFixed(4));
        card.style.setProperty("--zoom", (1 + arrival * .08).toFixed(4));
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      clear();
    };
  }, [projects]);

  return <div ref={gallery} className="featured-gallery">{projects.map(project => (
            <div key={project.slug}>
              <Link className="featured-gallery-card" href={project.liveDemo ?? `/projects/${project.slug}`}>
                <ProjectVisual project={project} />
                <div className="featured-gallery-caption">
                  <span className="card-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <span className="study-action">{project.liveDemo ? "Visit website" : "Explore project"} <Arrow /></span>
                </div>
              </Link>
            </div>
  ))}</div>;
}
