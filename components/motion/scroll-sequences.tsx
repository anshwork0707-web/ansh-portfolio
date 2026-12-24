"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ProjectVisual } from "@/components/projects/project-visual";
import type { Certificate, Experience, Project } from "@/types/portfolio";

function useSequence(count: number) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    let target = 0;
    let displayed = 0;
    let lastTime = 0;
    let dirty = true;

    function draw(time: number) {
      frame = 0;
      const container = track.current;
      const panel = stage.current;
      if (!container || !panel) return;
      if (dirty) {
        dirty = false;
        const style = getComputedStyle(panel);
        if (style.position !== "sticky") return;
        const travel = Math.max(1, container.offsetHeight - panel.offsetHeight);
        const fraction = (parseFloat(style.top) - container.getBoundingClientRect().top) / travel;
        target = Math.min(1, Math.max(0, fraction)) * Math.max(0, count - 1);
      }
      const elapsed = lastTime ? Math.min(64, time - lastTime) : 16;
      lastTime = time;
      displayed += (target - displayed) * (1 - Math.exp(-elapsed / 72));
      if (Math.abs(target - displayed) < .001) displayed = target;
      setProgress(displayed);
      if (displayed !== target) frame = requestAnimationFrame(draw);
      else lastTime = 0;
    }
    const schedule = () => {
      dirty = true;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const observer = new ResizeObserver(schedule);
    if (track.current) observer.observe(track.current);
    if (stage.current) observer.observe(stage.current);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, [count]);
  function select(index: number) {
    if (!track.current || !stage.current) return;
    if (getComputedStyle(stage.current).position !== "sticky") { setProgress(index); return; }
    const top = track.current.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(stage.current).top);
    window.scrollTo({top: top + index / Math.max(1, count - 1) * (track.current.offsetHeight - stage.current.offsetHeight), behavior:"smooth"});
  }
  return { track, stage, progress, select, active: Math.round(progress) };
}

export function CertificateDeck({ items }: { items: readonly Certificate[] }) {
  const { track, stage, progress, active, select } = useSequence(items.length);
  if (!items.length) return <p>Credentials will appear here as they are added.</p>;
  const current = items[active];
  return <div className="sequence-track" ref={track} style={{ "--steps": items.length - 1 } as React.CSSProperties}>
    <div ref={stage} className="sequence-stage credential-stage">
      <div className="credential-window">
        {items.map((item, i) => <div key={item.id} aria-hidden={i !== active} className="credential-sheet" style={{
          transform: i === 0 ? undefined : `translateY(${Math.min(1,Math.max(0,i-progress))*104}%) rotate(${Math.min(1,Math.max(0,i-progress))*5}deg)`
        }}>{item.image && <Image src={item.image} alt={item.title} fill sizes="(max-width:760px) 88vw, 850px" />}</div>)}
      </div>
      <div className="deck-toolbar"><button className="deck-icon" onClick={()=>select((active+1)%items.length)} aria-label="Show next certificate"><i/><i/><i/><i/></button>
        <Link href={`/certificates/${current.slug}`}>{current.title} ↗</Link>
        <div className="deck-nav"><button disabled={active===0} onClick={()=>select(active-1)} aria-label="Previous certificate">←</button><span>{active+1} / {items.length}</span><button disabled={active===items.length-1} onClick={()=>select(active+1)} aria-label="Next certificate">→</button></div>
      </div>
    </div>
  </div>;
}

export function ExperienceStory({ items }: { items: readonly Experience[] }) {
  const { track, stage, progress, active, select } = useSequence(items.length);
  if (!items.length) return null;
  return <div className="sequence-track" ref={track} style={{ "--steps": items.length-1 } as React.CSSProperties}><div className="sequence-stage experience-story" ref={stage}>
    <div><p className="eyebrow">Experience &amp; leadership</p><h2 id="experience-title">Good work is a team effort.</h2>
      <div className="story-number">{String(active+1).padStart(2,"0")}</div>
      <div className="deck-nav">{items.map((item,i)=><button key={item.id} aria-pressed={active===i} aria-label={`Show ${item.title}`} onClick={()=>select(i)}>{i+1}</button>)}</div>
    </div>
    <div className="story-panels">{items.map((item,i)=>{
      const distance=i-progress, visibility=Math.max(0,1-Math.abs(distance));
      return <article key={item.id} aria-hidden={active!==i} style={{opacity:visibility,transform:`translateY(${distance*72}%)`}}>
        <p className="eyebrow">{item.organization} · {item.period}</p>
        <h3>{item.title.split(" ").map((word,n)=><span key={n} style={{transform:`translateY(${(1-visibility)*(16+n*5)}px)`}}>{word} </span>)}</h3>
        <p style={{transform:`translateY(${(1-visibility)*40}px)`}}>{item.description}</p>
      </article>;
    })}</div>
  </div></div>;
}

export function ExplorationDeck({ items }: { items: readonly Project[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function select(index: number, instant = false) {
    const node = rail.current;
    const card = node?.children[index] as HTMLElement | undefined;
    if (!node || !card) return;
    node.scrollTo({
      left: card.offsetLeft - (node.clientWidth - card.offsetWidth) / 2,
      behavior: instant || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  useEffect(() => {
    if (items.length > 2) select(1, true);
  }, [items.length]);

  function syncSelection() {
    const node = rail.current;
    if (!node) return;
    const center = node.scrollLeft + node.clientWidth / 2;
    let closest = 0;
    let distance = Infinity;
    Array.from(node.children).forEach((child, index) => {
      const card = child as HTMLElement;
      const delta = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
      if (delta < distance) { closest = index; distance = delta; }
    });
    setActive(closest);
  }

  if (!items.length) return null;
  const current = items[active];
  return <div className="work-carousel" role="region" aria-label="Further explorations carousel"
    onKeyDown={event => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      select(Math.max(0, Math.min(items.length - 1, active + (event.key === "ArrowLeft" ? -1 : 1))));
    }}>
    <div className="work-rail" ref={rail} onScroll={syncSelection} tabIndex={0} aria-label="Scroll through projects">
      {items.map((item, index) => <article key={item.id} className="work-slide">
        <Link className="work-slide-face" data-side={index < active ? "left" : index > active ? "right" : "center"}
          href={item.liveDemo ?? `/projects/${item.slug}`} onFocus={() => select(index, true)}>
          <ProjectVisual project={item} />
          <div className="work-slide-copy"><p className="eyebrow">{item.category}</p><h4>{item.title}</h4><p>{item.description}</p></div>
        </Link>
      </article>)}
    </div>
    <div className="work-carousel-controls">
      <div className="work-pagination">{items.map((item, index) => <button key={item.id} aria-label={`Show ${item.title}`} aria-pressed={index === active} onClick={() => select(index)} />)}</div>
      <div className="work-arrows"><button aria-label="Previous exploration" disabled={active === 0} onClick={() => select(active - 1)}>‹</button><button aria-label="Next exploration" disabled={active === items.length - 1} onClick={() => select(active + 1)}>›</button></div>
    </div>
    <Link className="work-story-link" href={`/projects/${current.slug}`}>Explore {current.title} →</Link>
  </div>;
}
