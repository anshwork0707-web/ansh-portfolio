"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { scheduleScrollUpdate, subscribeToStoryProgress } from "@/components/motion/project-scroll";
import type { SceneInput, SceneMode } from "./scene-timeline";
import { DronePoster } from "./drone-poster";

const SceneCanvas = dynamic(() => import("@/components/motion/scroll-scene-canvas").then((module) => module.ScrollSceneCanvas), {
  ssr: false,
  loading: () => null,
});

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error) {
    if (process.env.NODE_ENV === "development") console.warn("Decorative scene unavailable:", error);
    this.props.onFailure();
  }
  render() { return this.state.failed ? null : this.props.children; }
}

export function ScrollScene({ mode = "hero" }: { mode?: SceneMode }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const input = useRef<SceneInput>({ progress: 0, pointer: [0, 0], compact: true, active: false, modelReady: false });
  const [enabled, setEnabled] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(false);
  const [compact, setCompact] = useState(true);
  const onReady = useCallback(() => setReady(true), []);
  const onModelReady = useCallback(() => {
    input.current.modelReady = true;
  }, []);
  const onFailure = useCallback(() => { input.current.active = false; setFailed(true); setReady(false); }, []);
  const onInvalidate = useCallback((invalidate?: () => void) => { input.current.invalidate = invalidate; }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const motion = input.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const desktop = window.matchMedia("(min-width: 1024px) and (min-height: 700px)");
    const fine = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const hero = mode === "hero" ? host.closest<HTMLElement>(".hero") : null;
    const sticky = hero?.querySelector<HTMLElement>(".hero-inner");
    let visible = false;
    let requested = false;
    const resetPointer = () => {
      motion.pointer = [0, 0];
      if (motion.active) motion.invalidate?.();
    };
    const updatePolicy = () => {
      const eligible = !reduced.matches;
      motion.compact = !desktop.matches;
      motion.active = visible && !document.hidden && eligible && !failed;
      setCompact(motion.compact);
      setActive(motion.active);
      if (motion.active) requested = true;
      if (!eligible) {
        requested = false;
        setReady(false);
        motion.modelReady = false;
      }
      setEnabled(eligible && requested);
      resetPointer();
      scheduleScrollUpdate();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePolicy();
    });
    observer.observe(host);
    const unsubscribe = subscribeToStoryProgress(hero ?? host, (progress) => {
      motion.progress = progress;
      host.style.setProperty("--assembly-lift", `${progress * 10}px`);
      host.dataset.progress = progress.toFixed(4);
      if (motion.active) motion.invalidate?.();
    }, sticky ?? undefined);
    const onPointerMove = (event: PointerEvent) => {
      if (mode !== "hero" || !fine.matches || !motion.active || event.pointerType === "touch") return;
      const bounds = host.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
      const y = (event.clientY - bounds.top) / bounds.height * 2 - 1;
      const next: [number, number] = Math.abs(x) <= 1 && Math.abs(y) <= 1 ? [x, y] : [0, 0];
      if (next[0] === motion.pointer[0] && next[1] === motion.pointer[1]) return;
      motion.pointer = next;
      motion.invalidate?.();
    };
    const queries = [reduced, desktop, fine];
    queries.forEach((query) => query.addEventListener("change", updatePolicy));
    document.addEventListener("visibilitychange", updatePolicy);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", resetPointer);
    document.documentElement.addEventListener("pointerleave", resetPointer);
    return () => {
      motion.active = false;
      observer.disconnect();
      unsubscribe();
      queries.forEach((query) => query.removeEventListener("change", updatePolicy));
      document.removeEventListener("visibilitychange", updatePolicy);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", resetPointer);
      document.documentElement.removeEventListener("pointerleave", resetPointer);
    };
  }, [mode, failed]);

  return (
    <div ref={hostRef} className={`scroll-scene scroll-scene--${mode}`} aria-hidden="true" data-webgl={failed ? "failed" : enabled ? ready ? "ready" : "loading" : "fallback"}>
      <DronePoster />
      {enabled && !failed && <SceneBoundary onFailure={onFailure}>
        <SceneCanvas input={input} active={active} compact={compact} onModelReady={onModelReady} onReady={onReady} onFailure={onFailure} onInvalidate={onInvalidate} />
      </SceneBoundary>}
    </div>
  );
}
