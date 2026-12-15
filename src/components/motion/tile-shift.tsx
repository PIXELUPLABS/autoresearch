"use client";

import { useEffect } from "react";

/**
 * [hover] The Why it matters tiles lean a few px toward the pointer: sets `--sx` / `--sy`
 * (-1…1, from the figure's centre) on each `[data-hover-host="tile"]`; motion.css turns them
 * into a 6px translate on the figure. Mouse only, off under reduced motion, back to 0 on leave.
 */
export function TileShift() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hosts = [...document.querySelectorAll<HTMLElement>('[data-hover-host="tile"]')];
    let frame = 0;
    const clamp = (n: number) => Math.max(-1, Math.min(1, n));

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduce.matches) return;
      const host = e.currentTarget as HTMLElement;
      const box = host.querySelector<HTMLElement>("[data-draw]");
      if (!box) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = box.getBoundingClientRect();
        host.style.setProperty("--sx", clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2)).toFixed(3));
        host.style.setProperty("--sy", clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2)).toFixed(3));
      });
    };
    const onLeave = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      const host = e.currentTarget as HTMLElement;
      host.style.setProperty("--sx", "0");
      host.style.setProperty("--sy", "0");
    };

    hosts.forEach((h) => {
      h.addEventListener("pointermove", onMove);
      h.addEventListener("pointerleave", onLeave);
    });
    return () => {
      cancelAnimationFrame(frame);
      hosts.forEach((h) => {
        h.removeEventListener("pointermove", onMove);
        h.removeEventListener("pointerleave", onLeave);
      });
    };
  }, []);

  return null;
}
