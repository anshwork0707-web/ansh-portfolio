"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener("flight-preference", listener);
  return () => { window.removeEventListener("storage", listener); window.removeEventListener("flight-preference", listener); };
}
function getPreference() {
  try { return localStorage.getItem("ansh-drone-cursor") !== "off"; } catch { return true; }
}
let temporaryPreference: boolean | undefined;
function getSnapshot() { return temporaryPreference ?? getPreference(); }
function getServerSnapshot() { return true; }

export function FlightInterface() {
  const drone = useRef<HTMLDivElement>(null);
  const reticle = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    const node = drone.current;
    const dot = reticle.current;
    if (!node || !dot) return;
    const policy = matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let touchTimer: ReturnType<typeof setTimeout> | undefined;
    const hide = () => {
      clearTimeout(touchTimer);
      node.dataset.visible = "false";
      dot.dataset.visible = "false";
      document.documentElement.classList.remove("flight-cursor-active");
    };
    const move = (event: PointerEvent) => {
      if (!enabled || !policy.matches) { hide(); return; }
      if (event.target instanceof Element && event.target.closest("input, textarea, select, iframe, dialog, [contenteditable=true]")) { hide(); return; }
      const position = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      node.style.transform = `${position} translate(-50%, -50%)`;
      dot.style.transform = position;
      node.dataset.visible = "true";
      dot.dataset.visible = "true";
      const element = event.target instanceof Element ? event.target : null;
      const interactive = Boolean(element?.closest("a, button, summary, select, input, textarea, [role='button']"));
      node.dataset.interactive = String(interactive);
      dot.dataset.interactive = String(interactive);
      if (event.pointerType === "mouse") document.documentElement.classList.add("flight-cursor-active");

    };
    const finishTouch = (event: PointerEvent) => { if (event.pointerType !== "mouse") touchTimer = setTimeout(hide, 450); };
    const keyboard = (event: KeyboardEvent) => { if (event.key === "Tab" || event.key === "Escape") hide(); };
    const visibility = () => { if (document.hidden) hide(); };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    window.addEventListener("pointerup", finishTouch);
    window.addEventListener("pointercancel", finishTouch);
    window.addEventListener("blur", hide);
    window.addEventListener("keydown", keyboard);
    document.documentElement.addEventListener("pointerleave", hide);
    document.addEventListener("visibilitychange", visibility);
    policy.addEventListener("change", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("pointerup", finishTouch);
      window.removeEventListener("pointercancel", finishTouch);
      window.removeEventListener("blur", hide);
      window.removeEventListener("keydown", keyboard);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.removeEventListener("visibilitychange", visibility);
      policy.removeEventListener("change", hide);
    };
  }, [enabled, pathname]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = document.documentElement.scrollHeight - innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${height > 0 ? Math.max(0, Math.min(1, scrollY / height)) : 0})`;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, [pathname]);

  const toggle = () => {
    temporaryPreference = !enabled;
    try { localStorage.setItem("ansh-drone-cursor", enabled ? "off" : "on"); temporaryPreference = undefined; } catch { /* Keep the preference for this visit. */ }
    window.dispatchEvent(new Event("flight-preference"));
  };

  return <>
    <div className="reading-progress" ref={progress} aria-hidden="true" />
    <div className="flight-reticle" ref={reticle} aria-hidden="true" />
    <div className="flight-drone" ref={drone} aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="none"><path d="M18 18 46 46M46 18 18 46" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /><rect x="25" y="22" width="14" height="22" rx="6" fill="#122b32" stroke="currentColor" strokeWidth="1.5" /><path d="m29 29 3-3 3 3" stroke="currentColor" strokeWidth="1.5" /><circle cx="32" cy="38" r="2" fill="currentColor" />{[[16,16],[48,16],[16,48],[48,48]].map(([cx,cy])=><g key={`${cx}-${cy}`}><circle cx={cx} cy={cy} r="10" stroke="currentColor" strokeOpacity=".3" /><g className="flight-propeller" style={{transformOrigin:`${cx}px ${cy}px`}}><ellipse cx={cx} cy={cy} rx="9" ry="2" fill="currentColor" fillOpacity=".75" /><ellipse cx={cx} cy={cy} rx="2" ry="9" fill="currentColor" fillOpacity=".5" /></g><circle cx={cx} cy={cy} r="2" fill="#e8ffff" /></g>)}</svg>
    </div>
    <button className="flight-toggle" type="button" aria-pressed={enabled} onClick={toggle}><span className="studio-signal" />Drone cursor <span>{enabled ? "ON" : "OFF"}</span></button>
  </>;
}
