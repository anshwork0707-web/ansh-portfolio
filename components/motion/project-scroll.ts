import { sceneProgress } from "./scene-timeline";

type Subscription = { update: (progress: number) => void; sticky?: HTMLElement };
const subscribers = new Map<HTMLElement, Subscription>();
let animationFrame = 0;
let preferences: MediaQueryList | null = null;
let resizeObserver: ResizeObserver | null = null;

function renderScrollOffsets() {
  animationFrame = 0;
  if (document.hidden) return;
  const measurements = Array.from(subscribers, ([element, subscription]) => {
    const bounds = element.getBoundingClientRect();
    const sticky = subscription.sticky;
    const style = sticky ? getComputedStyle(sticky) : null;
    const pinned = style?.position === "sticky";
    const progress = preferences?.matches ? 0 : sceneProgress(
      bounds.top, bounds.height, window.innerHeight,
      pinned ? sticky!.offsetHeight : 0, pinned ? parseFloat(style!.top) || 0 : 0,
    );
    return { subscription, progress };
  });
  for (const { subscription, progress } of measurements) subscription.update(progress);
}

export function scheduleScrollUpdate() {
  if (!animationFrame) animationFrame = window.requestAnimationFrame(renderScrollOffsets);
}

function subscribe(element: HTMLElement, subscription: Subscription) {
  subscribers.set(element, subscription);
  if (subscribers.size === 1) {
    preferences = window.matchMedia("(prefers-reduced-motion: reduce)");
    window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
    window.addEventListener("resize", scheduleScrollUpdate, { passive: true });
    window.addEventListener("pageshow", scheduleScrollUpdate);
    document.addEventListener("visibilitychange", scheduleScrollUpdate);
    preferences.addEventListener("change", scheduleScrollUpdate);
    resizeObserver = new ResizeObserver(scheduleScrollUpdate);
    resizeObserver.observe(document.body);
    void document.fonts.ready.then(scheduleScrollUpdate);
  }
  resizeObserver?.observe(element);
  if (subscription.sticky) resizeObserver?.observe(subscription.sticky);
  scheduleScrollUpdate();
  return () => {
    subscribers.delete(element);
    resizeObserver?.unobserve(element);
    if (subscription.sticky) resizeObserver?.unobserve(subscription.sticky);
    if (subscribers.size === 0) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      window.removeEventListener("scroll", scheduleScrollUpdate);
      window.removeEventListener("resize", scheduleScrollUpdate);
      window.removeEventListener("pageshow", scheduleScrollUpdate);
      document.removeEventListener("visibilitychange", scheduleScrollUpdate);
      preferences?.removeEventListener("change", scheduleScrollUpdate);
      preferences = null;
      resizeObserver?.disconnect();
      resizeObserver = null;
    }
  };
}

export function subscribeToProjectScroll(frame: HTMLElement) {
  const unsubscribe = subscribe(frame, { update: (progress) => {
    if (preferences?.matches) frame.style.removeProperty("--scroll-shift");
    else frame.style.setProperty("--scroll-shift", `${((.5 - progress) * 12).toFixed(2)}px`);
  } });
  return () => { unsubscribe(); frame.style.removeProperty("--scroll-shift"); };
}

export function subscribeToStoryProgress(element: HTMLElement, update: (progress: number) => void, sticky?: HTMLElement) {
  return subscribe(element, { update, sticky });
}
