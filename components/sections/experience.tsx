import { experience } from "@/content/experience";
import { ExperienceStory } from "@/components/motion/scroll-sequences";

export function ExperienceSection() {
  return <section id="experience" className="section section-experience" aria-labelledby="experience-title">
    <div className="shell"><ExperienceStory items={experience.filter(item => item.publicationStatus === "published")} /></div>
  </section>;
}
