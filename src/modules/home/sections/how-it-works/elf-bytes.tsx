"use client";

import { useEffect, useRef } from "react";
import { reveal } from "@/lib/motion";
import { elfBytes } from "./steps";

/*
 * The ELF header bytes keep re-rolling while hovered: every TICK ms a few random
 * bytes flicker to random hex in periwinkle (the shuffle-hover colour) and settle
 * back after HOLD ms. Leaving the box restores every byte. Mouse only; off under
 * prefers-reduced-motion.
 */
const COLOR = "#7d89bf";
const TICK = 90;
const HOLD = 180;
const HEX = "0123456789ABCDEF";

const randomByte = () => HEX[(Math.random() * 16) | 0] + HEX[(Math.random() * 16) | 0];

export function ElfBytes({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const bytes = [...el.querySelectorAll<HTMLElement>("[data-byte]")];
    const timers = new Set<number>();
    let interval = 0;

    const restore = (b: HTMLElement) => {
      b.textContent = b.dataset.byte ?? "";
      b.style.color = "";
    };
    const tick = () => {
      const n = 2 + ((Math.random() * 3) | 0);
      for (let i = 0; i < n; i++) {
        const b = bytes[(Math.random() * bytes.length) | 0];
        b.textContent = randomByte();
        b.style.color = COLOR;
        const t = window.setTimeout(() => {
          timers.delete(t);
          restore(b);
        }, HOLD);
        timers.add(t);
      }
    };
    const stop = () => {
      clearInterval(interval);
      interval = 0;
      timers.forEach(clearTimeout);
      timers.clear();
      bytes.forEach(restore);
    };
    const onEnter = (e: PointerEvent) => {
      if (reduce.matches || e.pointerType !== "mouse" || interval) return;
      tick();
      interval = window.setInterval(tick, TICK);
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", stop);
    return () => {
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", stop);
      stop();
    };
  }, []);

  return (
    <div ref={root} className={className}>
      {elfBytes.map((row, i) => (
    <p key={row} className="text-label w-fit whitespace-nowrap text-ink [--steps:23]" {...reveal("type", 200 + i * 260)}>
      {row.split(" ").map((byte, j) => (
        <span key={j}>
          {j > 0 && " "}
          <span data-byte={byte} className="transition-colors duration-150">
            {byte}
          </span>
        </span>
      ))}
    </p>
      ))}
    </div>
  );
}
