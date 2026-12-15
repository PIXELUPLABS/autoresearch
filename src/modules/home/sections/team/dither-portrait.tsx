"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/*
 * [portrait] Team photo shown as a print: the photo is redrawn on a canvas in
 * eight tones (indigo → periwinkle → lavender) with a 4×4 ordered dither, one
 * dither cell per 2 CSS px.
 * [hover] Hovering the card dissolves the print into the photo: 2–4px particles of
 * the print drop out each at its own random moment (cell noise mixed with coarser block noise,
 * so it goes in loose clumps of particles, not even static), each flashing white
 * just before it goes, while the print still standing fades out with them.
 * Leaving reprints the cells in the same random order, fading back up.
 * Focusing the LinkedIn link does the same. (A circular front from the pointer
 * was tried first and read as a wipe.)
 * Reduced motion: the photo swaps in at once.
 */

const CELL = 2; // CSS px per dither cell (3 and 2.5 were tried; 2 chosen)

/* 4×4 Bayer matrix as thresholds in (0, 1) */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

/* Tone ramp stops: deep indigo → periwinkle #7d89bf → lavender #cbcce8 → pale lavender */
const STOPS: Array<[number, [number, number, number]]> = [
  [0, [30, 32, 52]],
  [0.5, [125, 137, 191]],
  [0.8, [203, 204, 232]],
  [1, [242, 243, 252]],
];

/* Photos land on 10–85% of the ramp (gamma 0.9), so most of the print sits in the
   periwinkle middle tones with dots everywhere, rather than flat ink and white. */
const RANGE: [number, number] = [0.1, 0.85];
const GAMMA = 0.9;

function rampAt(t: number): [number, number, number] {
  for (let i = 1; i < STOPS.length; i++) {
    const [t1, c1] = STOPS[i];
    if (t <= t1) {
      const [t0, c0] = STOPS[i - 1];
      const k = (t - t0) / (t1 - t0);
      return [0, 1, 2].map((j) => Math.round(c0[j] + (c1[j] - c0[j]) * k)) as [number, number, number];
    }
  }
  return STOPS[STOPS.length - 1][1];
}

const TONES = Array.from({ length: 8 }, (_, i) => rampAt(i / 7));

/* Luminance below which `count` pixels fall (from a 256-bin histogram). */
function percentile(hist: Uint32Array, count: number) {
  let seen = 0;
  for (let v = 0; v < 256; v++) {
    seen += hist[v];
    if (seen >= count) return v;
  }
  return 255;
}

function drawPrint(canvas: HTMLCanvasElement, img: HTMLImageElement): ImageData | null {
  const w = Math.max(1, Math.round(canvas.clientWidth / CELL));
  const h = Math.max(1, Math.round(canvas.clientHeight / CELL));
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  // object-fit: cover, centred (matches the <Image> underneath)
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const sw = w / scale;
  const sh = h / scale;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, 0, 0, w, h);

  const frame = ctx.getImageData(0, 0, w, h);
  const px = frame.data;
  const n = w * h;
  const lum = new Float32Array(n);
  const hist = new Uint32Array(256);
  for (let i = 0; i < n; i++) {
    const l = 0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2];
    lum[i] = l;
    hist[l | 0]++;
  }
  // Stretch the 2nd–98th percentile to the full ramp, so every photo uses all eight tones
  const lo = percentile(hist, n * 0.02);
  const hi = Math.max(lo + 1, percentile(hist, n * 0.98));
  const top = TONES.length - 1;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const t = Math.min(1, Math.max(0, (lum[i] - lo) / (hi - lo)));
      const v = (RANGE[0] + (RANGE[1] - RANGE[0]) * t ** GAMMA) * top;
      const base = Math.floor(v);
      const tone = TONES[Math.min(top, base + (v - base > BAYER[(y & 3) * 4 + (x & 3)] ? 1 : 0))];
      px[i * 4] = tone[0];
      px[i * 4 + 1] = tone[1];
      px[i * 4 + 2] = tone[2];
      px[i * 4 + 3] = 255;
    }
  }
  ctx.putImageData(frame, 0, 0);
  return frame;
}

/* [hover] Dissolve: particles are 2×2 dither cells (4px) and about half of them break into single
   cells (2px), so they come in 2–4px (only single cells read as fine noise, 8px as too coarse);
   how long a particle shows the flash colour before it drops out (share of the run), the block size of the
   coarse noise in particles and its weight, and how long a dissolve / reprint takes. */
const PART = 2;
const SPLIT = 0.5;
const FLASH = 0.1;
const RESIDUE = Math.round(0.22 * 255);
const CLUMP = 8;
const CLUMP_MIX = 0.45;
/* Flash colour: white (lime and brand indigo were tried; lime broke the blues, indigo sank into the print) */
const FLASH_INK: [number, number, number] = [255, 255, 255];
const DEVELOP_MS = 380;
const REPRINT_MS = 300;


/** Develops on hover / focus-within of the nearest `group/person` (the team card). */
type Props = {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
};

export function DitherPortrait({ src, alt, sizes, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const host = canvas.closest<HTMLElement>('[class*="group/person"]');
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const img = new window.Image();
    img.decoding = "async";
    let raf = 0;
    let anim = 0;
    let drawnWidth = 0;
    let print: ImageData | null = null;
    let out: ImageData | null = null;

    // Dissolve state: p 0 (print) → 1 (photo); each cell's moment, in 0–1, drawn once per size
    let p = 0;
    let target = 0;
    let last = 0;
    let order: Float32Array | null = null;
    // Each cell takes its particle's moment; each particle mixes its own noise with its clump's
    const makeOrder = (w: number, h: number) => {
      const pw = Math.ceil(w / PART);
      const ph = Math.ceil(h / PART);
      const bw = Math.ceil(pw / CLUMP);
      const blocks = Float32Array.from({ length: bw * Math.ceil(ph / CLUMP) }, Math.random);
      const parts = new Float32Array(pw * ph);
      for (let y = 0; y < ph; y++)
        for (let x = 0; x < pw; x++)
          parts[y * pw + x] = (1 - CLUMP_MIX) * Math.random() + CLUMP_MIX * blocks[((y / CLUMP) | 0) * bw + ((x / CLUMP) | 0)];
      const split = Uint8Array.from({ length: pw * ph }, () => (Math.random() < SPLIT ? 1 : 0));
      const o = new Float32Array(w * h);
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const k = ((y / PART) | 0) * pw + ((x / PART) | 0);
          // A split particle's cells each go on their own, near the particle's moment
          o[y * w + x] = split[k] ? Math.min(1, Math.max(0, parts[k] + (Math.random() - 0.5) * 0.3)) : parts[k];
        }
      return o;
    };

    const render = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx || !print) return;
      const { width: w, height: h } = print;
      if (p <= 0) return ctx.putImageData(print, 0, 0);
      if (!out || out.width !== w || out.height !== h) out = new ImageData(w, h);
      if (!order || order.length !== w * h) order = makeOrder(w, h);
      const src = print.data;
      const dst = out.data;
      // Linear: the mixed noise already bunches most cells in the middle, a few first and last
      const q = p * (1 + FLASH);
      const moving = p > 0 && p < 1;
      // [fade] The print still standing fades with the dissolve, so the photo comes up through it
      // as particles drop: a cross-fade and a dissolve at once. White flecks fade half as much.
      // [residue] Particles don't vanish: they drop to a faint 22% screen of the print, and the
      // standing print fades down to the same, so the hovered photo keeps a subtle dither over it
      // (as the first version did).
      const fade = Math.max(RESIDUE, Math.round(255 * (1 - 0.85 * p)));
      const flashFade = Math.round(255 * (1 - 0.45 * p));
      for (let c = 0; c < w * h; c++) {
        const i = c * 4;
        const at = order[c];
        if (at < q - FLASH) {
          dst[i] = src[i]; // gone: only a faint screen of the print stays over the photo
          dst[i + 1] = src[i + 1];
          dst[i + 2] = src[i + 2];
          dst[i + 3] = RESIDUE;
        } else if (moving && at < q) {
          dst[i] = FLASH_INK[0]; // about to go
          dst[i + 1] = FLASH_INK[1];
          dst[i + 2] = FLASH_INK[2];
          dst[i + 3] = flashFade;
        } else {
          dst[i] = src[i];
          dst[i + 1] = src[i + 1];
          dst[i + 2] = src[i + 2];
          dst[i + 3] = fade;
        }
      }
      ctx.putImageData(out, 0, 0);
    };

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      const step = dt / (target > p ? DEVELOP_MS : REPRINT_MS);
      p = target > p ? Math.min(target, p + step) : Math.max(target, p - step);
      render();
      anim = p === target ? 0 : requestAnimationFrame(tick);
    };
    const go = (to: number) => {
      if (!print) return;
      target = to;
      if (reduce.matches) {
        p = to;
        render();
        return;
      }
      if (!anim) {
        last = performance.now();
        anim = requestAnimationFrame(tick);
      }
    };

    const draw = () => {
      if (!img.complete || !img.naturalWidth || canvas.clientWidth === drawnWidth) return;
      drawnWidth = canvas.clientWidth;
      print = drawPrint(canvas, img);
      out = null;
      if (print) {
        if (canvas.parentElement) canvas.parentElement.dataset.ready = "";
        render();
      }
    };
    img.onload = draw;
    img.src = src.src; // same-origin static asset, so the canvas stays readable
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    });
    resize.observe(canvas);

    const onEnter = () => go(1);
    const onLeave = () => {
      if (host?.contains(document.activeElement)) return;
      go(0);
    };
    const onFocusIn = () => go(1);
    const onFocusOut = (e: FocusEvent) => {
      if (!host?.contains(e.relatedTarget as Node) && !host?.matches(":hover")) go(0);
    };
    host?.addEventListener("pointerenter", onEnter);
    host?.addEventListener("pointerleave", onLeave);
    host?.addEventListener("focusin", onFocusIn);
    host?.addEventListener("focusout", onFocusOut);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(anim);
      img.onload = null;
      host?.removeEventListener("pointerenter", onEnter);
      host?.removeEventListener("pointerleave", onLeave);
      host?.removeEventListener("focusin", onFocusIn);
      host?.removeEventListener("focusout", onFocusOut);
    };
  }, [src.src]);

  return (
    <div className={cn("relative aspect-[352/416] overflow-clip bg-ink", className)}>
      {/* The photo sits under the print; the canvas clears cell by cell to show it. It turns on only
          once the print has faded in over it, so it never flashes before the print is drawn. */}
      <Image src={src} alt={alt} sizes={sizes} fill className="object-cover opacity-0 saturate-[0.85] transition-opacity delay-600 duration-0 in-data-ready:opacity-100" />
      <canvas
        ref={canvasRef}
        aria-hidden
        className="absolute inset-0 size-full opacity-0 transition-opacity duration-600 ease-(--ease-out) [image-rendering:pixelated] in-data-ready:opacity-100"
      />
    </div>
  );
}
