import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCertificate, visibleCertificates } from "@/content/certificates";
import { siteUrl } from "@/content/site";
import { CertificateGallery, SampleLabel } from "@/components/certificates/certificate-gallery";

type Props = { params: Promise<{ slug: string }> };

// Wait for the complete static result (including unknown-slug 404s), not a streamed fallback.
// dynamicParams is unsupported with Cache Components; keep at least one public static record.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return visibleCertificates.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const certificate = getCertificate((await params).slug);
  if (!certificate) notFound();
  const sample = certificate.publicationStatus === "sample";
  return {
    title: `${certificate.title}${sample ? " — Sample layout preview" : " — Certificate"}`,
    description: certificate.description ?? `${certificate.title} — ${certificate.issuer}`,
    ...(siteUrl ? { alternates: { canonical: new URL(`/certificates/${certificate.slug}`, siteUrl).href } } : {}),
    ...(sample ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title: `${certificate.title}${sample ? " — Sample layout preview" : ""}`, description: certificate.description },
  };
}

export default async function CertificateDetailPage({ params }: Props) {
  const certificate = getCertificate((await params).slug);
  if (!certificate) notFound();
  const sample = certificate.publicationStatus === "sample";

  return <div className="certificates-page certificate-detail-page"><div className="shell">
    <Link className="text-link" href="/certificates">← All certificates</Link>
    <header className="certificate-detail-heading"><p className="eyebrow">LEARNING RECORD / {certificate.category}</p>
      {sample && <SampleLabel />}
      <h1>{certificate.title}</h1><p className="project-summary">{certificate.description}</p>
    </header>
    <div className="certificate-detail-layout">
      <section aria-label="Document preview"><CertificateGallery certificates={[certificate]} /><p className="certificate-viewer-hint">Select the document to open the zoomable viewer.</p></section>
      <section className="certificate-record-details" aria-labelledby="record-details-title"><h2 id="record-details-title">About this record</h2>
        {sample && <p className="certificate-sample-note">Sample / layout preview. This is an original editorial illustration, not an authentic certificate or a claim of course completion. Verified details will be published only when available.</p>}
        <dl><div><dt>Status</dt><dd>{sample ? "Sample / layout preview" : "Published record"}</dd></div><div><dt>Category</dt><dd>{certificate.category}</dd></div><div><dt>Issuer</dt><dd>{certificate.issuer || "Not supplied"}</dd></div>
          <div><dt>Issued</dt><dd>{certificate.date ?? (sample ? "Not applicable — layout preview" : "Not supplied")}</dd></div>
          {certificate.publicCredentialId && certificate.credentialId && <div><dt>Public credential ID</dt><dd>{certificate.credentialId}</dd></div>}
        </dl>
        <div className="certificate-detail-links">
          {!sample && certificate.credentialUrl && <a className="text-link" href={certificate.credentialUrl} target="_blank" rel="noopener noreferrer">Verify with issuer ↗<span className="sr-only"> (new tab)</span></a>}
          {certificate.pdf && <a className="text-link" href={certificate.pdf} target="_blank" rel="noopener noreferrer">Open PDF ↗<span className="sr-only"> (new tab)</span></a>}
        </div>
      </section>
    </div>
  </div></div>;
}
