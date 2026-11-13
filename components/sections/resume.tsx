import Link from "next/link";
import { resume } from "@/content/resume";
import { Reveal } from "@/components/motion/reveal";
import { Arrow } from "@/components/ui/arrow";

export function ResumeSection() {
  return (
    <section id="resume" className="section section-resume" aria-labelledby="resume-title">
      <div className="shell">
        <Reveal><div className="resume-panel"><div className="resume-copy"><p className="eyebrow">07 / Curriculum vitae</p><h2 id="resume-title">A closer look<br />at the builder.</h2><p>{resume.introduction}</p></div><div className="resume-actions">{resume.viewUrl ? <a className="button button-primary" href={resume.viewUrl} target="_blank" rel="noopener noreferrer">View CV<Arrow /></a> : <Link className="button button-primary" href="/cv">View profile<Arrow /></Link>}{resume.downloadUrl ? <a className="button button-secondary" href={resume.downloadUrl} download>{resume.sample ? "Download preview PDF" : "Download PDF"}<Arrow direction="down" /></a> : <span className="project-summary">PDF not yet available.</span>}<span className="eyebrow resume-status"><span className="resume-status-dot" />{resume.status}</span></div><span className="resume-watermark" aria-hidden="true">CV</span></div></Reveal>
      </div>
    </section>
  );
}
