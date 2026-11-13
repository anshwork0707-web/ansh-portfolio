"use client";

import { useId, useState } from "react";
import type { Certificate } from "@/types/portfolio";
import { CertificateGallery } from "./certificate-gallery";

export function CertificateArchive({ certificates }: { certificates: readonly Certificate[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const searchId = useId();
  const categoryId = useId();
  const visible = certificates.filter((certificate) => certificate.publicationStatus !== "draft");
  const categories = [...new Set(visible.map((certificate) => certificate.category))];
  const filtered = visible.filter((certificate) => (category === "all" || certificate.category === category) &&
    `${certificate.title} ${certificate.issuer} ${certificate.category} ${certificate.description ?? ""}`.toLowerCase().includes(query.trim().toLowerCase()));

  return <div className="certificate-archive">
    <div className="certificate-filters">
      <div><label htmlFor={searchId}>Search the archive</label><input id={searchId} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title, topic, or issuer" /></div>
      <div><label htmlFor={categoryId}>Category</label><select id={categoryId} value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All categories</option>{categories.map((value) => <option key={value} value={value}>{value}</option>)}</select></div>
      {(query || category !== "all") && <button type="button" className="certificate-control" onClick={() => { setQuery(""); setCategory("all"); }}>Clear filters</button>}
    </div>
    <p className="certificate-result-count" role="status">{filtered.length} {filtered.length === 1 ? "record" : "records"}{filtered.some((certificate) => certificate.publicationStatus === "sample") && " · includes labeled layout previews"}</p>
    <CertificateGallery key={`${query}:${category}`} certificates={filtered} />
  </div>;
}
