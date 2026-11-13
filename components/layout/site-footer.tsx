import Link from "next/link";
import { profile } from "@/content/profile";
import { Arrow } from "@/components/ui/arrow";
import { Reveal } from "@/components/motion/reveal";
import { SocialLinks } from "@/components/ui/social-links";
import { navigation } from "@/content/navigation";

export function SiteFooter() {
  return (
    <footer id="footer" className="site-footer">
      <div className="shell">
        <Reveal><div className="footer-main"><div><p className="eyebrow">ANSH GOYAL / ENGINEERING</p></div><SocialLinks /></div></Reveal>
        <nav className="footer-navigation" aria-label="Footer navigation">{navigation.map((item) => <Link className="text-link" href={item.href} key={item.href}>{item.label}</Link>)}<a className="text-link" href={`mailto:${profile.email}`}>Email Ansh ↗</a></nav>
        <Reveal><div className="footer-bottom"><p>© 2026 {profile.name}</p><Link className="text-link" href="/#introduction">Back to top<Arrow /></Link></div></Reveal>
      </div>
    </footer>
  );
}
