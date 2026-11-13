import type { Metadata } from "next";
import Link from "next/link";
import { visibleCertificates } from "@/content/certificates";
import { CertificateArchive } from "@/components/certificates/certificate-archive";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Certificates",
  description: "Ansh Goyal’s learning archive and certificate documents.",
};

export default function CertificatesPage() {
  return (
    <div className="certificates-page">
      <div className="shell">
        <Reveal className="certificate-page-reveal"><div className="certificates-page-heading"><Link className="text-link" href="/#certificates">← Back to portfolio</Link><p className="eyebrow">LEARNING ARCHIVE · {String(visibleCertificates.length).padStart(2, "0")}</p><h1>Certificates &amp;<br /><span>credentials.</span></h1><p className="project-summary">A place for continued learning and the records behind it. Explore each document, inspect the details, and follow verification links when available.</p></div></Reveal>
        <Reveal className="certificate-gallery-reveal"><CertificateArchive certificates={visibleCertificates} /></Reveal>
      </div>
    </div>
  );
}
