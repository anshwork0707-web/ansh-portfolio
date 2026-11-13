import Link from "next/link";

export default function NotFound() {
  return <div className="shell cv-page"><p className="eyebrow">404 / NOT IN THE ARCHIVE</p><div className="cv-page-heading"><h1>Not here. Yet.</h1><p>This page is unavailable or has not been published.</p></div><Link className="button button-primary" href="/projects">Explore the work ↗</Link></div>;
}
