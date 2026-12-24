"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/content/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = navigation.map(({ section }) => document.getElementById(section)).filter((section): section is HTMLElement => Boolean(section));
    let frame = 0;
    const update = () => {
      frame = 0;
      const current = sections.map((section) => ({ id: section.id, top: section.getBoundingClientRect().top }))
        .filter((section) => section.top <= window.innerHeight * .4).sort((a, b) => b.top - a.top)[0];
      setActive(current?.id ?? "");
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return <header className="site-header">
    <div className="shell header-inner">
      <Link className="wordmark" href="/#introduction" aria-label="Ansh — back to introduction" onClick={() => setOpen(false)}><span className="ag-mark" aria-hidden="true"><svg viewBox="0 0 36 28" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round"><path d="M3 22 12 5l9 17M7 16h10M30 8a9 9 0 1 0 1 12v-6h-7" /></svg></span><span>ANSH</span><span className="wordmark-suffix">/ ENGINEERING</span></Link>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav id="primary-navigation" className={open ? "navigation-open" : ""} aria-label="Primary navigation" onKeyDown={(event) => { if (event.key === "Escape") { setOpen(false); document.querySelector<HTMLButtonElement>(".menu-toggle")?.focus(); } }}>
        <ul className="navigation-list">{navigation.map((item) => <li key={item.href}><Link className="nav-link" href={item.href} aria-current={pathname === "/" && active === item.section ? "location" : undefined} onClick={() => setOpen(false)}>{item.label}</Link></li>)}<li><Link className="nav-link nav-cv" href="/cv" onClick={() => setOpen(false)}>CV ↗</Link></li></ul>
      </nav>
    </div>
  </header>;
}
