"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ProjectMedia } from "@/types/portfolio";

export function GalleryViewer({ items }: { items: readonly ProjectMedia[] }) {
  const images = items.filter(item => item.kind !== "pdf");
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const current = images[index];
  function step(distance: number) {
    setIndex(previous => (previous + distance + images.length) % images.length);
  }

  return <section className="system-case-gallery" aria-label="Project gallery">
    <h2>Visual notes</h2>
    <div>{items.map(item => <figure key={item.src}>
      {item.kind === "pdf" ? <a href={item.src}>{item.alt || "Open document"}</a> :
        <button type="button" className="gallery-thumb" aria-label={`Enlarge ${item.alt}`} onClick={() => {
          setIndex(images.indexOf(item));
          setOpen(true); dialog.current?.showModal();
        }}>
          <Image src={item.src} alt={item.alt} width={item.width ?? 1200} height={item.height ?? 750} sizes="(max-width:760px) 90vw, 900px" />
          <span aria-hidden="true">↗</span>
        </button>}
      {item.caption && <figcaption>{item.caption}</figcaption>}
    </figure>)}</div>
    {current && <dialog ref={dialog} onClose={() => setOpen(false)} className="gallery-lightbox" aria-label="Project image viewer" onKeyDown={event => {
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    }}>
      <header><span aria-live="polite">{index + 1} / {images.length}</span><button onClick={() => dialog.current?.close()}>Close</button></header>
      {open && <Image key={current.src} src={current.src} alt={current.alt} width={current.width ?? 1200} height={current.height ?? 750} sizes="95vw" />}
      <footer><button aria-label="Previous image" onClick={() => step(-1)}>←</button><p>{current.caption || current.alt}</p><button aria-label="Next image" onClick={() => step(1)}>→</button></footer>
    </dialog>}
  </section>;
}

