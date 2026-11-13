import type { Certificate } from "@/types/portfolio";

export const certificates: readonly Certificate[] = [
  ...Array.from({ length: 6 }, (_, index) => {
    const number = index + 1;
    return {
      id: `certificate-${number}`,
      slug: `certificate-${number}`,
      publicationStatus: "published" as const,
      title: `Certificate ${number}`,
      category: "Certificate",
      issuer: "Certificate document",
      description: "Certificate document provided for the learning archive.",
      image: `/certificates/certificate-${number}.webp`,
      date: null,
      credentialId: null,
      credentialUrl: null,
      pdf: `/certificates/certificate-${number}.pdf`,
      publicCredentialId: false,
      selected: true,
      displayOrder: number,
    };
  }),
];

export const visibleCertificates = certificates
  .filter((certificate) => certificate.publicationStatus !== "draft")
  .toSorted((a, b) => (a.displayOrder ?? Infinity) - (b.displayOrder ?? Infinity));

export function getCertificate(slug: string) {
  return visibleCertificates.find((certificate) => certificate.slug === slug);
}
