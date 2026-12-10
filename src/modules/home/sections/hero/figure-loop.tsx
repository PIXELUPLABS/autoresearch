"use client";

import { useEffect } from "react";
import { INITIAL_STATES, type CandidateState } from "./candidates-figure";

/** When the loop takes over: after the intro has drawn the fan and popped the candidates. */
const START = 1250;
/** One candidate changes state per step. */
const STEP = 1700;
/** Odds that a finished search is checked rather than rejected. */
const CHECKED = 0.62;

/**
 * Keeps the hero figure's proof search running, as a quiet continuous loop:
 * every step one candidate that is not checked moves on (waiting → searching
 * → checked or rejected → waiting); checked ones keep their line to the
 * theorem until the pool runs low, when one is sent back to waiting. Applies
 * to every `[data-hero-figure]` (desktop and phone bands) with one shared
 * state. Pauses off-screen and in background tabs; off under reduced motion
 * (only runs when the motion boot script set `data-motion`).
 */
export function FigureLoop() {
  useEffect(() => {
    if (!document.documentElement.hasAttribute("data-motion")) return;
    const figures = [...document.querySelectorAll<SVGSVGElement>("svg[data-hero-figure]")];
    if (!figures.length) return;

    const states: CandidateState[] = [...INITIAL_STATES];
    const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

    const paint = () =>
      figures.forEach((fig) =>
        states.forEach((s, i) => {
          fig.querySelector(`[data-row="${i}"]`)?.setAttribute("data-s", s);
          fig.querySelector(`[data-out="${i}"]`)?.setAttribute("data-on", s === "v" ? "1" : "0");
        }),
      );

    const step = () => {
      const open = states.flatMap((s, i) => (s === "v" ? [] : [i]));
      if (open.length < 2) {
        states[pick(states.flatMap((s, i) => (s === "v" ? [i] : [])))] = "n";
      } else {
        const i = pick(open);
        states[i] = states[i] === "n" ? "r" : states[i] === "r" ? (Math.random() < CHECKED ? "v" : "x") : "n";
      }
      paint();
    };

    const onScreen = new Set<Element>(figures);
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target))),
    );
    figures.forEach((fig) => io.observe(fig));

    let interval = 0;
    const start = window.setTimeout(() => {
      figures.forEach((fig) => fig.setAttribute("data-live", ""));
      interval = window.setInterval(() => {
        if (onScreen.size && !document.hidden) step();
      }, STEP);
    }, START);

    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
      io.disconnect();
    };
  }, []);

  return null;
}
