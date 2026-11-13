import Image from "next/image";
import type { Project, ProjectMedia } from "@/types/portfolio";

const visualFallbacks: Partial<Record<Project["visualMode"], ProjectMedia>> = {
  vision: { src: "/images/projects/zeroday.svg", alt: "Original bovine recognition illustration, not a model result." },
  dashboard: { src: "/images/projects/command-centre.svg", alt: "Sample care-flow layout, not a clinical dashboard." },
  software: { src: "/images/projects/software-workbench.svg", alt: "Sample software system diagram, not a running application." },
  robotics: { src: "/images/projects/robotics-field-notes.svg", alt: "Sample rover schematic, not a verified physical build." },
};

export function ProjectVisual({ project }: { project: Project }) {
  if (project.publicationStatus === "draft") return null;
  const media = project.image?.kind !== "pdf" && project.image ? project.image : project.poster?.kind !== "pdf" && project.poster ? project.poster : visualFallbacks[project.visualMode];
  if (!media) return null;
  return <div className={`system-visual system-visual--${project.visualMode}`}><Image src={media.src} alt={media.alt} width={media.width ?? 1200} height={media.height ?? 750} style={{ objectPosition: media.focalPoint }} sizes="(max-width: 760px) 90vw, (max-width: 1100px) 80vw, 1200px" /></div>;
}
