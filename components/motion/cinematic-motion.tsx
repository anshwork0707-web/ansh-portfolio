"use client";

import { useEffect, useRef } from "react";
import { observePortfolioScroll } from "./portfolio-scroll";
import { usePathname } from "next/navigation";

export function CinematicMotion() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  useEffect(() => {
    const routeMotion = matchMedia("(prefers-reduced-motion: no-preference)");
    const transition = previousPath.current !== pathname && routeMotion.matches
      ? document.querySelector("main")?.animate([{ opacity: .65 }, { opacity: 1 }], {
          duration: 320, easing: "ease-out",
        })
      : undefined;
    previousPath.current = pathname;
    const cancelTransition = () => transition?.cancel();
    routeMotion.addEventListener("change", cancelTransition);
    const stopScrollMotion = observePortfolioScroll();
    const preference = matchMedia("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)");
    const hero = document.querySelector<HTMLElement>(".cinematic-hero");
    const header = document.querySelector<HTMLElement>(".site-header");
    const buttons = Array.from(document.querySelectorAll<HTMLElement>(".magnetic-button"));
    const ambient = Array.from(document.querySelectorAll<HTMLElement>(".cinematic-hero, .discipline-marquee"));
    const visible = new Set<HTMLElement>();
    const syncAmbient = () => ambient.forEach(element => { element.dataset.motionActive = String(visible.has(element) && !document.hidden); });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) visible.add(entry.target as HTMLElement); else visible.delete(entry.target as HTMLElement); });
      syncAmbient();
    });
    ambient.forEach(element => observer.observe(element));
    document.addEventListener("visibilitychange", syncAmbient);
    let pointerFrame = 0;
    let scrollFrame = 0;
    let pointerX = 50, pointerY = 40;
    const renderPointer = () => {
      pointerFrame = 0;
      hero?.style.setProperty("--pointer-x", `${pointerX}%`);
      hero?.style.setProperty("--pointer-y", `${pointerY}%`);
    };
    const moveHero = (event: PointerEvent) => {
      if (!preference.matches || !hero || event.pointerType !== "mouse") return;
      const bounds = hero.getBoundingClientRect();
      pointerX = (event.clientX - bounds.left) / bounds.width * 100;
      pointerY = (event.clientY - bounds.top) / bounds.height * 100;
      if (!pointerFrame) pointerFrame = requestAnimationFrame(renderPointer);
    };
    const reset = () => {
      cancelAnimationFrame(pointerFrame); pointerFrame = 0;
      hero?.style.removeProperty("--pointer-x"); hero?.style.removeProperty("--pointer-y");
      buttons.forEach(button => button.style.removeProperty("translate"));
    };
    const moveButton = (event: PointerEvent) => {
      if (!preference.matches || event.pointerType !== "mouse") return;
      const button = event.currentTarget as HTMLElement;
      const bounds = button.getBoundingClientRect();
      button.style.translate = `${(event.clientX - bounds.left - bounds.width / 2) * .1}px ${(event.clientY - bounds.top - bounds.height / 2) * .12}px`;
    };
    const leaveButton = (event: PointerEvent) => (event.currentTarget as HTMLElement).style.removeProperty("translate");
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".featured-gallery-card"));
    const updateHeader = () => {
      scrollFrame = 0;
      if (header) header.dataset.scrolled = String(scrollY > 32);
      if (!routeMotion.matches) return;
      const height = innerHeight;
      const positions = cards.map(card => card.parentElement!.getBoundingClientRect().top);
      const clamp = (value: number) => Math.max(0, Math.min(1, value));
      cards.forEach((card, index) => {
        const top = positions[index];
        if (top > height + 80) return;
        const arrival = clamp((top - height * .16) / (height * .84));
        const overlap = clamp(1 - ((positions[index + 1] ?? height * 2) - height * .12) / (height * .67));
        card.style.setProperty("--arrival", (arrival * 48).toFixed(2) + "px");
        card.style.setProperty("--depth", (1 - arrival * .055 - overlap * .06).toFixed(4));
        card.style.setProperty("--zoom", (1 + arrival * .08).toFixed(4));
      });
    };
    const onScroll = () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateHeader); };
    hero?.addEventListener("pointermove", moveHero, { passive: true });
    hero?.addEventListener("pointerleave", reset);
    buttons.forEach(button => { button.addEventListener("pointermove", moveButton, { passive: true }); button.addEventListener("pointerleave", leaveButton); });
    preference.addEventListener("change", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    routeMotion.addEventListener("change", onScroll);
    updateHeader();
    return () => {
      routeMotion.removeEventListener("change", cancelTransition);
      cancelTransition();
      window.removeEventListener("resize", onScroll);
      routeMotion.removeEventListener("change", onScroll);
      stopScrollMotion();
      reset(); cancelAnimationFrame(scrollFrame);
      observer.disconnect(); document.removeEventListener("visibilitychange", syncAmbient);
      ambient.forEach(element => { delete element.dataset.motionActive; });
      hero?.removeEventListener("pointermove", moveHero); hero?.removeEventListener("pointerleave", reset);
      buttons.forEach(button => { button.removeEventListener("pointermove", moveButton); button.removeEventListener("pointerleave", leaveButton); });
      preference.removeEventListener("change", reset); window.removeEventListener("blur", reset); window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);
  return null;
}
