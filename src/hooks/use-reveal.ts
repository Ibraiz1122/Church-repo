import { useEffect } from "react";

// Blocks that rise gently into view the first time they are scrolled to.
const REVEAL_SELECTOR = [
  ".section-heading",
  ".first-visit__steps li",
  ".story-section__image",
  ".story-section__copy",
  ".ministry-explorer__intro",
  ".ministry-explorer__frame",
  ".ministry-explorer__tabs",
  ".giving-use",
  ".event-row",
  ".scripture-section > *",
  ".about-story__image",
  ".about-story__copy",
  ".beliefs-list details",
  ".leader-card",
  ".about-closing > *",
  ".ministry-detail__image",
  ".ministry-detail__copy",
  ".bank-card",
  ".impact-card",
  ".assurances li",
  ".other-ways__grid li",
  ".offertory-prayer",
  ".contact-form-area",
  ".contact-details",
].join(", ");

const STAGGER_MS = 90;
const MAX_STAGGER_STEPS = 5;

/**
 * Scroll reveal for the page inside `root`. Runs again whenever `key` changes (the pathname).
 * Anything already on screen when the page opens is left alone, so the first paint never
 * flashes; everything further down fades up once, the first time it scrolls into view.
 */
export function useReveal(root: () => HTMLElement | null, key: string) {
  useEffect(() => {
    const container = root();
    if (!container || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = Array.from(container.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    const pending = elements.filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight * 0.92,
    );

    // Siblings revealed together arrive one after another.
    const siblingIndex = new Map<Element, number>();
    for (const element of pending) {
      const parent = element.parentElement;
      const index = parent ? (siblingIndex.get(parent) ?? 0) : 0;
      if (parent) siblingIndex.set(parent, index + 1);
      element.style.setProperty(
        "--reveal-delay",
        `${Math.min(index, MAX_STAGGER_STEPS) * STAGGER_MS}ms`,
      );
      element.classList.add("reveal-pending");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          element.classList.remove("reveal-pending");
          element.classList.add("reveal-run");
          observer.unobserve(element);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    pending.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      pending.forEach((element) => element.classList.remove("reveal-pending"));
    };
  }, [root, key]);
}
