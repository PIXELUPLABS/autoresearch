"use client";

import { useEffect } from "react";

/*
 * Letter shuffle on button hover, after sui.io's footer links: on each hover a
 * random 2…(n − 2) of the label's letters flicker, one after another, through
 * random glyphs in periwinkle, then settle on their own letter.
 */

/** Glyphs a letter flickers through (the label is uppercased by CSS). */
const GLYPHS = "abcdefghijklmnopqrstuvwxyz!@#$%^&*-_+=;:,";
/** Flicker colour: periwinkle. */
const COLOR = "#7d89bf";
/** Delay between one letter's start and the next. [motion] sped up: was 40. */
const STAGGER = 18;
/** Each flicker: fades in over FADE ms, then holds; FLICKERS of them per letter. [motion] sped up: was 30 / 60 / 4. */
const FADE = 15;
const CYCLE = 35;
const FLICKERS = 3;

const running = new WeakMap<HTMLElement, number>();
const pick = <T,>(list: ArrayLike<T>) => list[(Math.random() * list.length) | 0];

function shuffle(label: HTMLElement) {
  const chars = [...label.querySelectorAll<HTMLElement>("[data-char]")];
  if (chars.length < 3) return;

  cancelAnimationFrame(running.get(label) ?? 0);
  chars.forEach(reset);

  // A random subset in a random order, as gsap.utils.shuffle(...).slice(0, n).
  const order = [...chars].sort(() => Math.random() - 0.5);
  const picked = order.slice(0, 2 + Math.round(Math.random() * (chars.length - 4)));
  const glyphs = picked.map(() => Array.from({ length: FLICKERS }, () => pick(GLYPHS)));

  const start = performance.now();
  const end = (picked.length - 1) * STAGGER + FLICKERS * CYCLE;
  const frame = (now: number) => {
    const t = now - start;
    picked.forEach((el, k) => {
      const local = t - k * STAGGER;
      if (local < 0) return;
      const i = Math.floor(local / CYCLE);
      if (i >= FLICKERS) return reset(el);
      el.textContent = glyphs[k][i];
      el.style.color = COLOR;
      el.style.opacity = String(Math.min(1, (local - i * CYCLE) / FADE));
    });
    if (t < end) running.set(label, requestAnimationFrame(frame));
    else running.delete(label);
  };
  running.set(label, requestAnimationFrame(frame));
}

function reset(el: HTMLElement) {
  el.textContent = el.dataset.char ?? "";
  el.style.color = "";
  el.style.opacity = "";
}

function play(target: Element) {
  const button = target.closest<HTMLElement>("[data-shuffle]");
  button?.querySelectorAll<HTMLElement>("[data-shuffle-text]").forEach(shuffle);
}

/**
 * Plays the shuffle on `[data-shuffle]` buttons (see `ShuffleText`) on hover
 * with a fine pointer, and on keyboard focus. Off under
 * `prefers-reduced-motion`. Mounted once in the root layout.
 */
export function ShuffleHover() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onOver = (e: PointerEvent) => {
      if (reduce.matches || e.pointerType !== "mouse" || !(e.target instanceof Element)) return;
      const button = e.target.closest("[data-shuffle]");
      // Only when the pointer enters the button, not when it moves between its letters.
      if (!button || (e.relatedTarget instanceof Node && button.contains(e.relatedTarget))) return;
      play(button);
    };
    const onFocus = (e: FocusEvent) => {
      if (!reduce.matches && e.target instanceof Element && e.target.matches(":focus-visible")) play(e.target);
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
