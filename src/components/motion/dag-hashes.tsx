"use client";

import { useEffect } from "react";

/** When each tier re-rolls in a cycle (ms after hover): as the hover trace reaches it. */
const TIER_AT = [150, 1350, 2250];
/** Matches the trace's cycle (ar-trace, 3s in motion.css) */
const CYCLE = 3000;
const SCRAMBLE = 320;
const FRAME = 45;
const HEX = "0123456789abcdef";

/**
 * [hover] DAG tile: while hovered, the node hashes are recomputed top-down in step with the
 * trace: each one scrambles briefly and settles on a new value, root first, then the tier below,
 * then the leaves, every 3s. On leave they scramble back to their designed values. Only once the
 * figure has drawn in; mouse only; off under reduced motion.
 */
export function DagHashes() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const labels = [...document.querySelectorAll<HTMLElement>("[data-hash]")];
    const host = labels[0]?.closest<HTMLElement>("[data-hover-host]");
    const box = host?.querySelector<HTMLElement>("[data-draw]");
    if (!host || !box) return;
    const original = new Map(labels.map((l) => [l, l.textContent ?? ""]));
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
      const t = window.setTimeout(() => {
        timers.delete(t);
        fn();
      }, ms);
      timers.add(t);
    };
    const randomHash = () => "#" + Array.from({ length: 4 }, () => HEX[Math.floor(Math.random() * 16)]).join("");

    const scramble = (el: HTMLElement, to: string) => {
      const steps = Math.round(SCRAMBLE / FRAME);
      for (let i = 1; i <= steps; i++) {
        later(() => {
          // Characters settle left to right
          const settled = Math.floor((i / steps) * 4);
          el.textContent = "#" + [...to.slice(1)].map((ch, j) => (j < settled ? ch : HEX[Math.floor(Math.random() * 16)])).join("");
          if (i === steps) el.textContent = to;
        }, i * FRAME);
      }
    };

    let cycle = 0;
    const run = () => {
      TIER_AT.forEach((at, tier) =>
        later(() => labels.filter((l) => l.dataset.hash === String(tier)).forEach((l) => scramble(l, randomHash())), at),
      );
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduce.matches || !box.hasAttribute("data-drawn") || cycle) return;
      run();
      cycle = window.setInterval(run, CYCLE);
    };
    const onLeave = () => {
      clearInterval(cycle);
      cycle = 0;
      timers.forEach(clearTimeout);
      timers.clear();
      labels.forEach((l) => {
        const to = original.get(l) ?? "";
        if (l.textContent !== to) scramble(l, to);
      });
    };

    host.addEventListener("pointerenter", onEnter);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      clearInterval(cycle);
      timers.forEach(clearTimeout);
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
