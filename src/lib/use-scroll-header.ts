"use client";

import { useEffect, useState } from "react";

/** "top": resting over the hero · "pinned": shown while scrolled · "hidden": tucked away. */
export type HeaderState = "top" | "pinned" | "hidden";

/** Within this many px of the top the header rests transparent over the hero. */
const TOP_ZONE = 8;
/** Never hide before this depth, so the hero's own header never slides away early. */
const HIDE_AFTER = 120;
/** Px of travel in one direction before the header reacts (ignores trackpad jitter). */
const HIDE_TOLERANCE = 10;
const SHOW_TOLERANCE = 6;

/**
 * Hide-on-scroll-down, show-on-scroll-up. Reads scroll once per frame and
 * only re-renders when the state actually changes.
 */
export function useScrollHeader(): HeaderState {
  const [state, setState] = useState<HeaderState>("top");

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let travel = 0;
    let frame = 0;
    let current: HeaderState = "top";

    const set = (next: HeaderState) => {
      if (next !== current) {
        current = next;
        setState(next);
      }
    };

    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const dy = y - lastY;
      lastY = y;
      if (y <= TOP_ZONE) {
        travel = 0;
        return set("top");
      }
      // Restart the count whenever the direction flips.
      travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;
      if (travel > HIDE_TOLERANCE && y > HIDE_AFTER) set("hidden");
      else if (travel < -SHOW_TOLERANCE) set("pinned");
      else if (current === "top") set("pinned");
    };

    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // sync a restored scroll position on the first frame
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return state;
}
