"use client";

import { useEffect } from "react";

/** Letters the label scrambles through: the brand name, as on ultra.sh. */
const CHARS = "AUTORESEARCH";
/** Time for the label to resolve fully, left to right (linear). */
const DURATION = 800;
/** How often the unresolved letters change. */
const TICK = 42;

const running = new WeakMap<HTMLElement, number>();

function scramble(el: HTMLElement) {
  const text = (el.dataset.scrambleOriginal ??= el.textContent ?? "");
  cancelAnimationFrame(running.get(el) ?? 0);

  const start = performance.now();
  let lastTick = -TICK;
  const frame = (now: number) => {
    const t = now - start;
    if (t >= DURATION) {
      el.textContent = text;
      running.delete(el);
      return;
    }
    if (t - lastTick >= TICK) {
      lastTick = t;
      const revealed = Math.floor((t / DURATION) * text.length);
      let out = text.slice(0, revealed);
      for (let i = revealed; i < text.length; i++) {
        out += text[i] === " " ? " " : CHARS[(Math.random() * CHARS.length) | 0];
      }
      el.textContent = out;
    }
    running.set(el, requestAnimationFrame(frame));
  };
  running.set(el, requestAnimationFrame(frame));
}

function play(target: EventTarget | null) {
  if (!(target instanceof Element)) return;
  const button = target.closest<HTMLElement>("[data-scramble]");
  if (!button) return;
  button.querySelectorAll<HTMLElement>("[data-scramble-text]").forEach(scramble);
}

/**
 * Plays the scramble on `[data-scramble]` buttons (see `ScrambleText`) on
 * hover with a fine pointer from 700px up, and on keyboard focus. Off under
 * `prefers-reduced-motion`. Mounted once in the root layout.
 */
export function ScrambleHover() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hover = window.matchMedia("(pointer: fine) and (min-width: 700px)");

    const onOver = (e: PointerEvent) => {
      if (reduce.matches || !hover.matches || e.pointerType !== "mouse") return;
      const button = (e.target as Element | null)?.closest?.("[data-scramble]");
      // Only when the pointer enters the button, not when it moves between its children.
      if (!button || (e.relatedTarget instanceof Node && button.contains(e.relatedTarget))) return;
      play(button);
    };
    const onFocus = (e: FocusEvent) => {
      if (reduce.matches) return;
      if (e.target instanceof Element && e.target.matches(":focus-visible")) play(e.target);
    };

    document.addEventListener("pointerover", onOver);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("focusin", onFocus);
    };
  }, []);

  return null;
}
