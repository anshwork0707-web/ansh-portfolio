import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";
import { projects } from "@/content/projects";
import { certificates } from "@/content/certificates";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const paths = ["/", "/services", "/projects", "/certificates", "/cv", ...projects.filter((project) => project.publicationStatus === "published" && !project.previewCopy).map((project) => `/projects/${project.slug}`), ...certificates.filter((certificate) => certificate.publicationStatus === "published").map((certificate) => `/certificates/${certificate.slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
