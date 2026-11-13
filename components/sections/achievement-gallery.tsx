"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { useRef, useState } from "react";
import type { Achievement } from "@/types/portfolio";

export function AchievementGallery({ items }: { items: readonly Achievement[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const photos = items.filter(item => item.image);
  const selected = photos[current];

  function show(id: string) {
    setCurrent(photos.findIndex(item => item.id === id));
    setOpen(true);
    dialog.current?.showModal();
  }

  function step(direction: number) {
    setCurrent(index => (index + direction + photos.length) % photos.length);
  }

  return <>
    <div className="achievement-list">
      {items.map(item => <Reveal key={item.id}><article className="achievement-entry">
        {item.image && <button type="button" className="achievement-photo" onClick={() => show(item.id)} aria-label={`View photograph for ${item.title}`}>
          <Image className="achievement-image" src={item.image} alt={item.alt || item.title} width={item.id === "build-story-preview" ? 1200 : 1536} height={item.id === "build-story-preview" ? 1600 : 1024} sizes="(max-width:760px) 90vw, 45vw" />
        </button>}
        <div>
          <p className="eyebrow">{[item.category, item.year].filter(Boolean).join(" · ")}</p>
          <h3>{item.title}</h3>
          <p className="achievement-organization">{item.organization}</p>
          <p className="project-summary">{item.description}</p>
          {item.link && <a className="text-link" href={item.link}>View evidence ↗</a>}
        </div>
      </article></Reveal>)}
    </div>
    {selected && selected.image && <dialog className="evidence-dialog" ref={dialog} onClose={() => setOpen(false)} aria-labelledby="evidence-title"
      onKeyDown={event => { if (event.key === "ArrowRight") step(1); if (event.key === "ArrowLeft") step(-1); }}>
      <header><h3 id="evidence-title">{selected.title}</h3><button type="button" onClick={() => dialog.current?.close()}>Close</button></header>
      {open && <Image src={selected.image} alt={selected.alt || selected.title} width={1600} height={1000} sizes="90vw" />}
      <p>{selected.description}</p>
      {photos.length > 1 && <footer><button type="button" onClick={() => step(-1)}>← Previous</button><span aria-live="polite">{current + 1} / {photos.length}</span><button type="button" onClick={() => step(1)}>Next →</button></footer>}
    </dialog>}
  </>;
}
