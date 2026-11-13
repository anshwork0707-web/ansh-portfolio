"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { Certificate } from "@/types/portfolio";
import { Arrow } from "@/components/ui/arrow";
import { CertificateImage, certificateFallback } from "./certificate-image";

export function SampleLabel() {
  return <span className="certificate-sample-label">Sample / layout preview</span>;
}

function DocumentCanvas({ certificate, zoom, onUnavailable }: { certificate: Certificate; zoom: number; onUnavailable: () => void }) {
  const [ratio, setRatio] = useState(1.5);
  return <div className="certificate-document-canvas" style={{ width: `${zoom * 100}%`, aspectRatio: ratio }}>
    <CertificateImage src={certificate.image} alt={certificate.publicationStatus === "sample" ? `${certificate.title}: original editorial layout preview, not an earned credential` : `${certificate.title} document`}
      sizes="(max-width: 760px) 92vw, 1000px" onDimensions={(width, height) => { if (width && height) setRatio(width / height); }} onUnavailable={onUnavailable} />
  </div>;
}

function CertificateViewer({ certificates, initialIndex, onClose }: { certificates: readonly Certificate[]; initialIndex: number; onClose: () => void }) {
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const [unavailable, setUnavailable] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const headingId = useId();
  const helpId = useId();
  const active = certificates[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => { dialog?.close(); document.body.style.overflow = previousOverflow; };
  }, []);

  function reset() {
    setZoom(1);
    scrollRef.current?.scrollTo({ top: 0, left: 0 });
  }

  function navigate(direction: number) {
    setIndex((current) => (current + direction + certificates.length) % certificates.length);
    setUnavailable(false);
    reset();
  }

  function close() {
    dialogRef.current?.close();
    onClose();
  }

  return <dialog ref={dialogRef} className="certificate-dialog certificate-viewer" aria-labelledby={headingId} aria-describedby={helpId} onCancel={(event) => { event.preventDefault(); close(); }} onClose={() => { if (!dialogRef.current?.open) onClose(); }}>
    <div className="certificate-dialog-content">
      <div className="certificate-dialog-heading">
        <div aria-live="polite"><p className="eyebrow">{active.category} · {index + 1} / {certificates.length}</p><h2 id={headingId}>{active.title}</h2>
          {active.publicationStatus === "sample" && <SampleLabel />}
          <p className="certificate-card-meta">{active.issuer}{active.date && ` · ${active.date}`}</p>
        </div>
        <button className="certificate-control" type="button" onClick={close} aria-label="Close certificate viewer">Close ×</button>
      </div>
      <div className="certificate-viewer-controls" role="group" aria-label="Document controls">
        <button className="certificate-control" type="button" onClick={() => navigate(-1)} disabled={certificates.length < 2}>← Previous</button>
        <button className="certificate-control" type="button" onClick={() => setZoom((value) => Math.max(1, value - 0.25))} disabled={zoom <= 1} aria-label="Zoom out">−</button>
        <output aria-live="polite" aria-label="Zoom level">{Math.round(zoom * 100)}%</output>
        <button className="certificate-control" type="button" onClick={() => setZoom((value) => Math.min(3, value + 0.25))} disabled={zoom >= 3} aria-label="Zoom in">+</button>
        <button className="certificate-control" type="button" onClick={reset}>Reset</button>
        <button className="certificate-control" type="button" onClick={() => navigate(1)} disabled={certificates.length < 2}>Next →</button>
      </div>
      <p id={helpId} className="certificate-viewer-hint">Zoom to inspect. Scroll or swipe the document to pan. Press Escape to close.</p>
      <div ref={scrollRef} className="certificate-document-scroll" tabIndex={0} role="region" aria-label="Scrollable certificate document">
        <DocumentCanvas key={active.id} certificate={active} zoom={zoom} onUnavailable={() => setUnavailable(true)} />
      </div>
      <div className="certificate-viewer-links">
        <Link className="text-link" href={`/certificates/${active.slug}`}>Record details<Arrow /></Link>
        <a className="text-link" href={unavailable || !active.image ? certificateFallback : active.image} target="_blank" rel="noopener noreferrer">Open full size ↗<span className="sr-only"> (new tab)</span></a>
        {active.pdf && <a className="text-link" href={active.pdf} target="_blank" rel="noopener noreferrer">Open PDF ↗<span className="sr-only"> (new tab)</span></a>}
        {active.publicationStatus === "published" && active.credentialUrl && <a className="text-link" href={active.credentialUrl} target="_blank" rel="noopener noreferrer">Verify credential ↗<span className="sr-only"> (new tab)</span></a>}
      </div>
      {active.publicCredentialId && active.credentialId && <p className="certificate-card-meta">Credential ID · {active.credentialId}</p>}
    </div>
  </dialog>;
}

export function CertificateGallery({ certificates }: { certificates: readonly Certificate[] }) {
  const visible = certificates.filter((certificate) => certificate.publicationStatus !== "draft");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  if (!visible.length) {
    return <div className="certificate-empty"><span className="certificate-empty-mark" aria-hidden="true">C</span><div><p className="eyebrow">CREDENTIAL ARCHIVE</p><h3>No records to show.</h3><p className="project-summary">Try another search or category. Verified credentials will be shared when available.</p></div></div>;
  }

  return <div className="certificate-gallery">
    <div className="certificate-grid">
      {visible.map((certificate, index) => <article className="certificate-card certificate-record" key={certificate.id}>
        <span className="certificate-card-index">{String(index + 1).padStart(2, "0")} / {certificate.category}</span>
        <button className="certificate-image-trigger" type="button" onClick={(event) => { triggerRef.current = event.currentTarget; setActiveIndex(index); }} aria-haspopup="dialog" aria-label={`View ${certificate.publicationStatus === "sample" ? "sample layout" : "certificate"}: ${certificate.title}`}>
          <span className="certificate-card-mark"><CertificateImage src={certificate.image} alt="" sizes="(max-width: 760px) 90vw, 32vw" /></span>
          <span className="certificate-image-action">Inspect document <span aria-hidden="true">↗</span></span>
        </button>
        {certificate.publicationStatus === "sample" && <SampleLabel />}
        <h3 className="certificate-card-title"><Link href={`/certificates/${certificate.slug}`}>{certificate.title}<Arrow /></Link></h3>
        <p className="certificate-card-meta">{certificate.issuer}{certificate.date && ` · ${certificate.date}`}</p>
      </article>)}
    </div>
    {activeIndex !== null && <CertificateViewer certificates={visible} initialIndex={activeIndex} onClose={() => { setActiveIndex(null); triggerRef.current?.focus(); }} />}
  </div>;
}
