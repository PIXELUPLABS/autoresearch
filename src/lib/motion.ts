import type { CSSProperties } from "react";

/*
 * Motion helpers. The system has two parts:
 *
 * 1. Load intros (`.ar-intro*` classes): pure CSS keyframes for what is on
 *    screen at first paint (header, hero). They need no JavaScript.
 * 2. Scroll reveals (`data-reveal`, `data-draw`): hidden until
 *    `MotionObserver` marks them `data-inview`. Hidden only while
 *    `<html data-motion>` is set, which the boot script sets before first
 *    paint, and only when the user has not asked for reduced motion.
 *
 * Styles live in `src/app/motion.css`.
 */

/** Stagger delay for an intro or a reveal. */
export const delay = (ms: number) => ({ "--rd": `${ms}ms` }) as CSSProperties;

/** Reveal styles: rise (default), fade, wipe (left to right), type (stepped wipe), pop, grow-y. */
export type RevealKind = "rise" | "fade" | "wipe" | "type" | "pop" | "grow-y";

/**
 * Props for a scroll reveal. Spread them after an element's own `style`
 * only when there is no delay; otherwise merge `delay()` into that style.
 * @param line How far up from the viewport's bottom edge (in %) the element must reach before it reveals.
 */
export function reveal(kind: RevealKind = "rise", ms = 0, line?: number) {
  return {
    "data-reveal": kind,
    ...(line !== undefined && { "data-reveal-line": String(line) }),
    // Only when delayed, so it never clobbers an element's own style prop.
    ...(ms > 0 && { style: delay(ms) }),
  };
}

/**
 * Runs in <head> before first paint: opts the page into reveals, unless the
 * user prefers reduced motion. If the observer never mounts (JS failed),
 * the opt-in is withdrawn so nothing stays hidden.
 */
export const MOTION_BOOT = `(function(){try{var d=document.documentElement;if(!window.matchMedia||matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window))return;d.setAttribute("data-motion","");setTimeout(function(){if(!window.__arMotion)d.removeAttribute("data-motion")},5000)}catch(e){}})();`;
