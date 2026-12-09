import Link from "next/link";
import { ScrollScene } from "@/components/motion/scroll-scene";
import { profile, heroSocials } from "@/content/profile";
import { Arrow } from "@/components/ui/arrow";
import { SocialLinks } from "@/components/ui/social-links";

export function Hero() {
  return <section id="introduction" className="hero cinematic-hero" aria-labelledby="hero-title" suppressHydrationWarning>
    <div className="hero-atmosphere" aria-hidden="true"><div className="atmosphere-orb orb-one" /><div className="atmosphere-orb orb-two" /><div className="atmosphere-grid" /><div className="atmosphere-orbit" /><div className="hero-background-drone"><ScrollScene mode="hero" /></div></div>
    <div className="flight-stream" aria-hidden="true"><i /><i /><i /></div>
    <div className="shell hero-inner">
      <div className="hero-copy">
        <p className="hero-personal-tag"><span className="studio-signal" />{profile.title}</p>
        <h1 id="hero-title" className="hero-title"><span className="hero-line"><span>{profile.name}</span></span><span className="hero-line hero-line-muted"><span>Software &amp; <em>robotics</em></span></span></h1>
        <p className="cinematic-introduction">{profile.introduction}<br className="desktop-break" /><span>AI, software, and a little obsession with things that fly.</span></p>
        <div className="hero-actions"><div className="hero-ctas"><a className="button button-primary magnetic-button" href="#projects">Explore my work<Arrow /></a><Link className="button button-secondary magnetic-button" href="/projects">All projects<Arrow /></Link></div><SocialLinks links={heroSocials} /></div>
        <div className="hero-specialties" aria-label="Areas of focus"><span>AI &amp; machine learning</span><span>Software engineering</span><span>IoT &amp; robotics</span></div>
      </div>
      <div className="hero-bottom"><span className="hero-location">{profile.location}</span><a className="scroll-cue" href="#projects"><span className="scroll-cue-line" aria-hidden="true" />View projects<Arrow direction="down" /></a></div>
    </div>
  </section>;
}
