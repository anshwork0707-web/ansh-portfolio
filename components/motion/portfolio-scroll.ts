/** Drives section entrances from native scroll on touch and pointer devices. */
export function observePortfolioScroll() {
  const root = document.querySelector("main");
  if (!root) return () => {};
  const selector = [
    "[data-reveal]", ".projects-index-grid > article",
    ".certificate-record", ".system-case-sections section", ".system-case-gallery figure",
    ".cv-document section", ".certificate-detail-layout > div", ".drone-controls",
    ".projects-index-heading", ".site-footer .footer-navigation",
  ].join(",");
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const tracked = new Set<HTMLElement>();
  const visible = new Set<HTMLElement>();
  const offsets = new WeakMap<HTMLElement, number>();
  const effects = new Map<HTMLElement, { animation: Animation; delay: number }[]>();
  let frame = 0;

  function draw() {
    frame = 0;
    const height = document.documentElement.clientHeight;
    const updates = Array.from(visible, element => {
      const top = element.getBoundingClientRect().top - (offsets.get(element) ?? 0);
      const progress = Math.max(0, Math.min(1, (height - top) / (height * .48)));
      return { element, remaining: (1 - progress) ** 2 };
    });
    for (const { element, remaining } of updates) {
      const offset = remaining * Math.min(78, height * .09);
      offsets.set(element, offset);
      let group = effects.get(element);
      if (!group) {
        group = [];
        const animate = (target: Element, settled: Keyframe, entering: Keyframe, delay = 0) => {
          const animation = target.animate([settled, entering], { duration: 1000, fill: "both" });
          animation.pause();
          group!.push({ animation, delay });
        };
        const card = element.matches(".featured-gallery-card");
        animate(element, { translate: "0 0", opacity: 1 }, {
          translate: "0 min(78px, 9vh)", opacity: card ? .82 : .65,
        });
        if (card) {
          const photo = element.querySelector(".system-visual img");
          const caption = element.querySelector(".featured-gallery-caption");
          animate(element, { transform: "perspective(1200px) rotateX(0deg) scale(1)" },
            { transform: "perspective(1200px) rotateX(8deg) scale(.91)" });
          if (photo) animate(photo, { transform: "scale(1)" }, { transform: "scale(1.13)" });
          if (caption) animate(caption, { translate: "0 0", opacity: 1 }, { translate: "0 18px", opacity: .35 }, .18);
        }
        element.querySelectorAll(".heading-word").forEach((word, index) => {
          animate(word, { translate: "0 0", opacity: 1 }, { translate: "0 .45em", opacity: .25 }, Math.min(index * .06, .3));
        });
        effects.set(element, group);
      }
      for (const { animation, delay } of group) {
        animation.currentTime = 1000 * Math.min(1, remaining / (1 - delay));
      }
    }
  }

  function schedule() {
    if (!frame && !document.hidden && !preference.matches) frame = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const element = entry.target as HTMLElement;
      if (entry.isIntersecting) visible.add(element);
      else visible.delete(element);
    }
    schedule();
  }, { rootMargin: "15% 0px" });

  function register() {
    for (const element of tracked) {
      if (element.isConnected) continue;
      observer.unobserve(element);
      visible.delete(element);
      effects.get(element)?.forEach(({ animation }) => animation.cancel());
      effects.delete(element);
      tracked.delete(element);
    }
    for (const element of document.querySelectorAll<HTMLElement>(selector)) {
      if (tracked.has(element) || element.parentElement?.closest(selector)) continue;
      tracked.add(element);

      observer.observe(element);
    }
    schedule();
  }
  function reset() {
    for (const element of tracked) {
      offsets.delete(element);
      effects.get(element)?.forEach(({ animation }) => animation.cancel());
      effects.delete(element);
    }
    schedule();
  }
  const mutations = new MutationObserver(register);
  mutations.observe(root, { childList: true, subtree: true });
  register();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  document.addEventListener("visibilitychange", schedule);
  preference.addEventListener("change", reset);
  return () => {
    mutations.disconnect();
    observer.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    document.removeEventListener("visibilitychange", schedule);
    preference.removeEventListener("change", reset);
    reset();
    cancelAnimationFrame(frame);

  };
}
