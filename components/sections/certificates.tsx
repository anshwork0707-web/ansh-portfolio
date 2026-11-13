import Link from "next/link";
import { visibleCertificates } from "@/content/certificates";
import { CertificateDeck } from "@/components/motion/scroll-sequences";
import { Reveal } from "@/components/motion/reveal";
import { Arrow } from "@/components/ui/arrow";
import { SectionHeading } from "@/components/ui/section-heading";

export function CertificatesSection() {
  const selected = visibleCertificates.filter((certificate) => certificate.selected).slice(0, 6);
  return (
    <section id="certificates" className="section section-certificates" aria-labelledby="certificates-title">
      <div className="shell">
        <Reveal><div className="work-heading-row"><SectionHeading index="04" eyebrow="Credentials" title="Learning, put to work." id="certificates-title" /><p className="section-aside">A growing record of study<br className="desktop-break" /> and applied learning.</p></div></Reveal>
        <CertificateDeck items={selected} />
        <div className="section-action"><Link className="text-link" href="/certificates">View all certificates<Arrow /></Link></div>
      </div>
    </section>
  );
}
