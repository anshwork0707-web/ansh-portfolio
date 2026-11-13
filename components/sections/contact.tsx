import { profile } from "@/content/profile";
import { Reveal } from "@/components/motion/reveal";
import { Arrow } from "@/components/ui/arrow";
import { SocialLinks } from "@/components/ui/social-links";
import { CopyEmail } from "@/components/ui/copy-email";

export function ContactSection() {
  return (
    <section id="contact" className="section section-contact" aria-labelledby="contact-title">
      <div className="shell contact-layout">
        <Reveal><div className="contact-copy"><p className="eyebrow">08 / Contact</p><h2 id="contact-title">Your next idea.<br />Let’s build it.</h2><p className="contact-intro">For project collaborations, engineering opportunities, or questions about a build, email me.</p><a className="contact-email text-link" href={`mailto:${profile.email}`}>{profile.email}<Arrow /></a>{profile.phone && <a className="contact-email text-link" href={`tel:${profile.phone}`}>{profile.phone}<Arrow /></a>}<CopyEmail email={profile.email} /></div></Reveal>
        <Reveal><div className="contact-socials"><p className="eyebrow">Based in</p><p>{profile.location}</p>{profile.socials.some((social) => social.href) && <SocialLinks />}<span className="contact-mark" aria-hidden="true">↗</span></div></Reveal>
      </div>
    </section>
  );
}
