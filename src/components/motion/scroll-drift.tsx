"use client";

import { useEffect } from "react";

/**
 * Scroll drift for staggered cards (after webisoft.com/advisory's card grid):
 * every `[data-drift="<px>"]` element sits that many px lower while its top is
 * at the bottom of the viewport, and slides up linearly to its own place as
 * its top travels to the top of the viewport. Different amounts per column
 * make the columns travel at different speeds and close up as they rise.
 *
 * [drift] Vertical drift is for the three-card rows (Why it matters, Team) and,
 * at about 32px, the lavender cards that float across a panel edge (the Limits
 * card, the Trust terminal). It was tried on other blocks and pulled them off
 * the lines they share with their neighbours. The cloud plates at the frame edges drift sideways instead
 * (`data-drift-x`): they sit that many px further out and slide in to their
 * place, so they never move over the text beside them.
 *
 * From 1024px up only (where the cards are staggered), and only when the
 * motion boot script set `data-motion` (off under reduced motion). Mounted
 * next to the elements it drives.
 */
export function ScrollDrift() {
  useEffect(() => {
    if (!document.documentElement.hasAttribute("data-motion")) return;
    const els = [...document.querySelectorAll<HTMLElement>("[data-drift],[data-drift-x]")];
    if (!els.length) return;
    const wide = window.matchMedia("(min-width: 1024px)");

    const offsets = new Map<HTMLElement, number>();
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of els) {
        if (!wide.matches) {
          if (offsets.get(el)) el.style.transform = "";
          offsets.set(el, 0);
          continue;
        }
        const sideways = el.dataset.driftX !== undefined;
        const amount = Number(sideways ? el.dataset.driftX : el.dataset.drift) || 0;
        // Its top as laid out, without the (vertical) drift it currently has
        const top = el.getBoundingClientRect().top - (sideways ? 0 : (offsets.get(el) ?? 0));
        const offset = amount * Math.min(1, Math.max(0, top / vh));
        if (offset !== offsets.get(el)) {
          const px = offset.toFixed(2);
          el.style.transform = offset ? (sideways ? `translate3d(${px}px, 0, 0)` : `translate3d(0, ${px}px, 0)`) : "";
          offsets.set(el, offset);
        }
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    wide.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      wide.removeEventListener("change", schedule);
      els.forEach((el) => (el.style.transform = ""));
    };
  }, []);

  return null;
}
