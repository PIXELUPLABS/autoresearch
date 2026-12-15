"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __arMotion?: boolean;
  }
}

const SELECTOR = "[data-reveal],[data-draw]";

/**
 * Marks `[data-reveal]` / `[data-draw]` elements `data-inview` once they
 * scroll into view (once only). Elements already scrolled past (anchor
 * jumps, restored scroll, fast flings) are marked too.
 * Mounted last in the page tree so it runs only after the page hydrated:
 * the attributes it adds would otherwise fail React's hydration check.
 * Also gives every stroked path inside a `[data-draw]` figure
 * `pathLength="1"` so CSS can draw it in; [draw] a stroked path that is
 * also filled (a box) gets `data-fill`, so its fill fades in after the
 * outline (was: only stroke-only paths drew; boxes popped in).
 * [hover] Once a figure's intro has finished it gets `data-drawn`: the
 * diagram hover touches in motion.css only apply from then on.
 */
export function MotionObserver() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-motion")) return;
    window.__arMotion = true;

    document.querySelectorAll<SVGPathElement>("[data-draw] path").forEach((path) => {
      const fill = path.getAttribute("fill");
      const stroke = path.getAttribute("stroke") ?? path.closest("[stroke]")?.getAttribute("stroke");
      if (!stroke || stroke === "none") return;
      if (!path.hasAttribute("pathLength")) path.setAttribute("pathLength", "1");
      if (fill && fill !== "none") path.setAttribute("data-fill", "");
    });

    const settle = (el: Element) => {
      if (!el.hasAttribute("data-draw")) return;
      // Two frames, so the intro's CSS animations exist before we wait on them
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const intro = el
            .getAnimations({ subtree: true })
            .filter((a) => a.effect?.getComputedTiming().iterations !== Infinity);
          Promise.allSettled(intro.map((a) => a.finished)).then(() => el.setAttribute("data-drawn", ""));
        }),
      );
    };
    const show = (el: Element) => {
      el.setAttribute("data-inview", "");
      settle(el);
    };

    const observers = new Map<string, IntersectionObserver>();
    const observerFor = (line: string) => {
      let io = observers.get(line);
      if (!io) {
        io = new IntersectionObserver(
          (entries, self) => {
            for (const entry of entries) {
              const passed = entry.boundingClientRect.bottom < 0;
              if (entry.isIntersecting || passed) {
                show(entry.target);
                self.unobserve(entry.target);
              }
            }
          },
          { rootMargin: `0px 0px -${line}% 0px` },
        );
        observers.set(line, io);
      }
      return io;
    };

    const pending = new Set<Element>();
    document.querySelectorAll(SELECTOR).forEach((el) => {
      if (el.hasAttribute("data-inview")) return;
      pending.add(el);
      observerFor(el.getAttribute("data-reveal-line") ?? "8").observe(el);
    });

    // A jump (anchor link, fast fling) can carry an element from below the
    // viewport to above it without it ever intersecting: reveal those too.
    let frame = 0;
    const sweep = () => {
      frame = 0;
      for (const el of pending) {
        if (el.hasAttribute("data-inview")) pending.delete(el);
        else if (el.getBoundingClientRect().bottom < 0) {
          show(el);
          pending.delete(el);
        }
      }
      if (!pending.size) window.removeEventListener("scroll", onScroll);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(sweep);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observers.forEach((io) => io.disconnect());
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
