import Link from "next/link";
import { visibleProjects } from "@/content/projects";
import Image from "next/image";
import { aboutCopy, education } from "@/content/about";
import { skills } from "@/content/skills";
import { profile } from "@/content/profile";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  return (
    <section id="about" className="section section-about" aria-labelledby="about-title">
      <div className="shell">
        <Reveal><SectionHeading index="06" eyebrow="About" title={aboutCopy} id="about-title" /></Reveal>
        <div className="about-layout">
          <Reveal><div className="about-biography">{profile.biography?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{profile.photo && <figure className="about-workshop"><Image src={profile.photo.src} alt={profile.photo.alt} width={profile.photo.width ?? 1000} height={profile.photo.height ?? 500} /><figcaption>{profile.photo.caption}</figcaption></figure>}</div></Reveal>
          <div className="about-details">
            <Reveal><div className="about-block"><h3 className="eyebrow">Systems I build</h3><div className="skills-disclosures">{skills.map((group, index) => <details key={group.category}><summary><span className="skill-index">0{index + 1}</span><span>{group.category}</span><span className="skill-plus" aria-hidden="true">+</span></summary><p>{group.description}</p><ul className="technology-list">{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>{visibleProjects.filter(project => group.relatedProjects?.includes(project.slug)).map(project => <Link key={project.slug} className="text-link skill-project" href={`/projects/${project.slug}`}>{project.title} ↗</Link>)}</details>)}</div></div></Reveal>
            <Reveal><div className="about-block education-block"><p className="eyebrow">Education</p>{education.map((item) => <div className="education-entry" key={item.institution}><div><h3>{item.qualification}</h3><p>{item.institution}</p></div><span>{item.period}</span></div>)}</div></Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
