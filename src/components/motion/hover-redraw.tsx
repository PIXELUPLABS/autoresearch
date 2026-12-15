"use client";

import { useEffect } from "react";

/**
 * [hover] Diagrams re-trace themselves under the pointer: hovering a
 * `[data-redraw]` host replays the drawing of every `[data-draw]` figure in it
 * (the host itself included). Strokes run along their length again, a little
 * staggered; box fills and solid shapes fade back in once their outlines are
 * down. Same motion language as the scroll intro (motion.css), only quicker.
 *
 * Mouse only, once per entry, never while a figure is still drawing in, and
 * not at all under reduced motion (the boot script then leaves `data-motion`
 * unset). Uses one delegated listener for the whole page.
 */
const DRAW_EASE = "cubic-bezier(0.5, 0, 0.15, 1)";
const FADE_EASE = "cubic-bezier(0.4, 0, 0.2, 1)";

function redraw(fig: Element) {
  if (!fig.hasAttribute("data-inview")) return;
  // Still drawing in from the scroll reveal, or mid re-trace
  if (fig.getAnimations({ subtree: true }).some((a) => a.playState === "running")) return;

  const strokes = [...fig.querySelectorAll<SVGPathElement>("path[pathLength]")];
  const step = Math.min(40, 360 / Math.max(1, strokes.length));
  strokes.forEach((path, i) => {
    path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
      duration: 650,
      delay: i * step,
      easing: DRAW_EASE,
      fill: "backwards",
    });
    if (path.hasAttribute("data-fill")) {
      const to = getComputedStyle(path).fillOpacity;
      path.animate([{ fillOpacity: 0 }, { fillOpacity: to }], {
        duration: 350,
        delay: i * step + 380,
        easing: FADE_EASE,
        fill: "backwards",
      });
    }
  });
  fig.querySelectorAll<SVGPathElement>("path:not([pathLength])").forEach((path, i) => {
    const to = getComputedStyle(path).opacity;
    path.animate([{ opacity: 0 }, { opacity: to }], {
      duration: 350,
      delay: 300 + i * 30,
      easing: FADE_EASE,
      fill: "backwards",
    });
  });
}

export function HoverRedraw() {
  useEffect(() => {
    if (!document.documentElement.hasAttribute("data-motion")) return;

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const host = (e.target as Element | null)?.closest?.("[data-redraw]");
      if (!host) return;
      // Moving between the host's own children is not a new entry
      const from = e.relatedTarget as Node | null;
      if (from && host.contains(from)) return;
      if (host.hasAttribute("data-draw")) redraw(host);
      host.querySelectorAll("[data-draw]").forEach(redraw);
    };

    document.addEventListener("pointerover", onOver, { passive: true });
    return () => document.removeEventListener("pointerover", onOver);
  }, []);

  return null;
}
