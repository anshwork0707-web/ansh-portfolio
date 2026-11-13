"use client";

import Image from "next/image";
import { useState } from "react";

export const certificateFallback = "/images/certificates/document-unavailable.svg";

export function CertificateImage({ src, alt, sizes, onDimensions, onUnavailable }: {
  src: string | null;
  alt: string;
  sizes: string;
  onDimensions?: (width: number, height: number) => void;
  onUnavailable?: () => void;
}) {
  const [failed, setFailed] = useState<string | null>(null);
  const source = src && failed !== src ? src : certificateFallback;
  if (source.endsWith(".pdf")) {
    return <iframe src={source} title={alt} className="certificate-pdf-preview" onError={() => { setFailed(source); onUnavailable?.(); }} />;
  }
  return <Image src={source} alt={source === certificateFallback ? "Document preview unavailable. Record details remain available below." : alt} fill sizes={sizes} unoptimized
    onLoad={(event) => onDimensions?.(event.currentTarget.naturalWidth, event.currentTarget.naturalHeight)}
    onError={() => { if (src && source !== certificateFallback) { setFailed(src); onUnavailable?.(); } }} />;
}
