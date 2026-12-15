"use client";

import { useEffect } from "react";
import { FAN_ORIGIN, INITIAL_STATES, candidateLabel, type CandidateState } from "./candidates-figure";

/** When the loop takes over: after the intro has drawn the fan and popped the candidates. */
const START = 1250;
/** One candidate moves on per step. */
const STEP = 1900;
/** How long a search runs before it is checked or rejected. */
const SEARCH = 1500;
/** Odds that a search is checked rather than rejected. */
const CHECKED = 0.65;
/** How long the loop waits after a click before it carries on. */
const HOLD = 5000;
/** The output line's draw time (motion.css), for the theorem's landing pulse. */
const LINE_DRAW = 1100;
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Runs the hero figure's proof search, quietly and continuously, and lets
 * visitors take part:
 *
 * - Loop: every step one candidate that is not checked moves on (waiting →
 *   searching → checked or rejected → waiting). Starting a search sends a dot
 *   down its fan line; a checked line draws to the theorem, which pulses when
 *   it lands. When the pool runs low, a checked candidate goes back to waiting.
 * - Click or Enter/Space on a candidate runs a new search on it; on the
 *   theorem, re-runs the whole search. The loop holds off for a few seconds.
 * - The legend counts follow the candidates.
 *
 * Shared state across every `[data-hero-figure]` (desktop and phone bands).
 * The loop pauses off-screen and in background tabs, and only runs when the
 * motion boot script set `data-motion` (not under reduced motion); clicks
 * always work, without the moving extras when motion is reduced.
 */
export function FigureLoop() {
  useEffect(() => {
    const figures = [...document.querySelectorAll<SVGSVGElement>("svg[data-hero-figure]")];
    if (!figures.length) return;
    const motion = document.documentElement.hasAttribute("data-motion");

    const states: CandidateState[] = [...INITIAL_STATES];
    const timers = new Map<number, number>();
    let holdUntil = 0;
    const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
    const visibleFigure = () => figures.find((f) => f.getBoundingClientRect().width > 0);

    // [lines] The output lines turn from white to indigo where the ink panel ends. The panel sits
    // on the column grid and the figure scales with the band, so a fixed clip edge landed 15–24px
    // inside the panel (indigo on ink). Move the clip edge to the panel's real edge.
    const syncEdges = () => {
      for (const fig of figures) {
        const band = fig.closest<HTMLElement>(".ar-hero-figure.frame");
        const panel = band?.querySelector<HTMLElement>(":scope > .bg-ink");
        const box = fig.parentElement;
        const width = fig.getBoundingClientRect().width;
        const vb = fig.viewBox.baseVal;
        if (!band || !panel || !box || !width || !vb?.width) continue;
        const edge = vb.x + ((panel.offsetLeft + panel.offsetWidth - box.offsetLeft) * vb.width) / width;
        fig.querySelector('clipPath[id$="-ink"] rect')?.setAttribute("width", String(2000 + edge));
        fig.querySelector('clipPath[id$="-paper"] rect')?.setAttribute("x", String(edge));
      }
    };
    syncEdges();
    const edgeObserver = new ResizeObserver(syncEdges);
    figures.forEach((f) => edgeObserver.observe(f));

    const paintRow = (i: number) =>
      figures.forEach((fig) => {
        const row = fig.querySelector(`[data-row="${i}"]`);
        row?.setAttribute("data-s", states[i]);
        row?.setAttribute("aria-label", candidateLabel(i, states[i]));
        fig.querySelector(`[data-out="${i}"]`)?.setAttribute("data-on", states[i] === "v" ? "1" : "0");
      });

    const paintCounts = () => {
      for (const key of ["v", "x", "r"] as const) {
        const n = String(states.filter((s) => s === key).length);
        document.querySelectorAll(`[data-count="${key}"]`).forEach((el) => (el.textContent = n));
      }
    };

    /** A dot runs from the binary down the candidate's fan line. */
    const signal = (i: number) => {
      if (!motion) return;
      const fig = visibleFigure();
      const dot = fig?.querySelector<SVGCircleElement>(`[data-signal="${i}"]`);
      const row = fig?.querySelector<SVGGElement>(`[data-row="${i}"]`);
      if (!dot || !row) return;
      const top = row.transform.baseVal.getItem(0).matrix.f;
      const dx = 544 - FAN_ORIGIN.x;
      const dy = top + 12 - FAN_ORIGIN.y;
      dot.animate(
        [
          { transform: "translate(0px, 0px)", opacity: 0 },
          { opacity: 0.95, offset: 0.15 },
          { opacity: 0.95, offset: 0.8 },
          { transform: `translate(${dx}px, ${dy}px)`, opacity: 0 },
        ],
        { duration: 750, easing: EASE_OUT },
      );
    };

    /** The theorem's core gives a soft pulse when a checked line lands. */
    const land = () => {
      if (!motion) return;
      visibleFigure()
        ?.querySelector<SVGPathElement>('[data-part="core"] path')
        ?.animate([{ transform: "scale(1)" }, { transform: "scale(1.22)", offset: 0.35 }, { transform: "scale(1)" }], {
          duration: 650,
          easing: "cubic-bezier(0.37, 0, 0.63, 1)",
          composite: "replace",
        });
    };

    const set = (i: number, s: CandidateState) => {
      const was = states[i];
      states[i] = s;
      paintRow(i);
      paintCounts();
      if (s === "r") signal(i);
      if (s === "v" && was !== "v") window.setTimeout(land, motion ? LINE_DRAW * 0.85 : 0);
    };

    /** Search candidate i, then check or reject it (or force an outcome). */
    const search = (i: number, outcome?: CandidateState, delay = 0) => {
      window.clearTimeout(timers.get(i));
      const begin = () => {
        set(i, "r");
        timers.set(
          i,
          window.setTimeout(() => {
            timers.delete(i);
            set(i, outcome ?? (Math.random() < CHECKED ? "v" : "x"));
          }, SEARCH),
        );
      };
      if (delay) timers.set(i, window.setTimeout(begin, delay));
      else begin();
    };

    const step = () => {
      if (performance.now() < holdUntil) return;
      const idle = states.flatMap((s, i) => (timers.has(i) ? [] : [i]));
      const open = idle.filter((i) => states[i] !== "v");
      if (open.length + timers.size < 2) {
        const checked = idle.filter((i) => states[i] === "v");
        if (checked.length) set(pick(checked), "n");
        return;
      }
      if (!open.length) return;
      const i = pick(open);
      if (states[i] === "x") set(i, "n");
      else search(i); // waiting or searching: run (or finish) the search
    };

    /** Re-run everything: all back to waiting, then searched one by one. */
    const rerun = () => {
      timers.forEach((t) => window.clearTimeout(t));
      timers.clear();
      holdUntil = performance.now() + 8000;
      const outcomes: CandidateState[] = ["v", "v", "v", "x", Math.random() < 0.5 ? "v" : "x"].sort(
        () => Math.random() - 0.5,
      ) as CandidateState[];
      states.forEach((_, i) => set(i, "n"));
      states.forEach((_, i) => search(i, outcomes[i], 700 + i * 260));
    };

    // Clicks and keys
    const activate = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      const row = target.closest<SVGGElement>("[data-hero-figure] [data-row]");
      if (row) {
        const i = Number(row.dataset.row);
        holdUntil = performance.now() + HOLD;
        if (states[i] === "r" && timers.has(i)) return true; // already searching
        search(i);
        return true;
      }
      if (target.closest("[data-hero-figure] [data-theorem]")) {
        rerun();
        return true;
      }
      return false;
    };
    const onClick = (e: MouseEvent) => activate(e.target);
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "Enter" || e.key === " ") && activate(e.target)) e.preventDefault();
    };

    // Hover: light up a candidate's lines
    const onOver = (e: PointerEvent) => {
      const row = (e.target as Element | null)?.closest?.("[data-hero-figure] [data-row]");
      figures.forEach((fig) =>
        fig.querySelectorAll("[data-hot]").forEach((el) => {
          if (!row || el.getAttribute("data-hot") !== row.getAttribute("data-row")) el.removeAttribute("data-hot");
        }),
      );
      if (!row) return;
      const i = row.getAttribute("data-row")!;
      row.closest("svg[data-hero-figure]")
        ?.querySelectorAll(`[data-fan="${i}"], [data-out="${i}"]`)
        .forEach((el) => el.setAttribute("data-hot", i));
    };

    figures.forEach((fig) => {
      fig.addEventListener("click", onClick);
      fig.addEventListener("keydown", onKey);
      fig.addEventListener("pointerover", onOver);
      fig.addEventListener("pointerleave", onOver);
    });

    // The loop
    let interval = 0;
    let start = 0;
    const onScreen = new Set<Element>(figures);
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target))),
    );
    if (motion) {
      figures.forEach((fig) => io.observe(fig));
      start = window.setTimeout(() => {
        figures.forEach((fig) => fig.setAttribute("data-live", ""));
        interval = window.setInterval(() => {
          if (onScreen.size && !document.hidden) step();
        }, STEP);
      }, START);
    }

    return () => {
      edgeObserver.disconnect();
      window.clearTimeout(start);
      window.clearInterval(interval);
      timers.forEach((t) => window.clearTimeout(t));
      io.disconnect();
      figures.forEach((fig) => {
        fig.removeEventListener("click", onClick);
        fig.removeEventListener("keydown", onKey);
        fig.removeEventListener("pointerover", onOver);
        fig.removeEventListener("pointerleave", onOver);
      });
    };
  }, []);

  return null;
}
