import { AchievementGallery } from "./achievement-gallery";
import { achievements, achievementStats } from "@/content/achievements";
import { Reveal } from "@/components/motion/reveal";

import { SectionHeading } from "@/components/ui/section-heading";

export function AchievementsSection() {
  return (
    <section id="achievements" className="section section-achievements" aria-labelledby="achievements-title">
      <div className="shell">
        <Reveal><div className="work-heading-row"><SectionHeading index="03" eyebrow="Milestones" title="Built. Tested. Recognized." id="achievements-title" /><p className="section-aside">Competition, collaboration,<br className="desktop-break" /> and ideas brought into the world.</p></div></Reveal>
        <div className="achievement-stats">{achievementStats.map((stat, index) => <Reveal key={stat.label}><div className="achievement-stat"><span className="achievement-number">{stat.value}</span><span className="achievement-label">{stat.label}</span><span className="achievement-index">0{index + 1}</span></div></Reveal>)}</div>
        <AchievementGallery items={achievements.filter(item => item.publicationStatus !== "draft")} />
      </div>
    </section>
  );
}
