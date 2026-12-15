"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/*
 * [portrait] Team photo shown as a print: the photo is redrawn on a canvas in
 * eight tones (indigo → periwinkle → lavender) with a 4×4 ordered dither, one
 * dither cell per 3 CSS px. Hovering the card (or focusing its LinkedIn link)
 * fades the real photo in and the print down to a faint screen over it.
 */

const CELL = 3; // CSS px per dither cell (was 2): closer to the brand halftone plates, whose dots repeat every ~9px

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

function drawPrint(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const w = Math.max(1, Math.round(canvas.clientWidth / CELL));
  const h = Math.max(1, Math.round(canvas.clientHeight / CELL));
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return false;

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
  return true;
}

/** Reveals on hover / focus-within of the nearest `group/person` (the team card). */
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
    const img = new window.Image();
    img.decoding = "async";
    let raf = 0;
    let drawnWidth = 0;
    const draw = () => {
      if (!img.complete || !img.naturalWidth || canvas.clientWidth === drawnWidth) return;
      drawnWidth = canvas.clientWidth;
      if (drawPrint(canvas, img)) canvas.dataset.ready = "";
    };
    img.onload = draw;
    img.src = src.src; // same-origin static asset, so the canvas stays readable
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    });
    resize.observe(canvas);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(raf);
      img.onload = null;
    };
  }, [src.src]);

  return (
    <div className={cn("relative aspect-[352/416] overflow-clip bg-ink", className)}>
      <Image
        src={src}
        alt={alt}
        sizes={sizes}
        fill
        className="object-cover opacity-0 saturate-[0.85] transition-opacity duration-600 ease-(--ease-out) group-focus-within/person:opacity-100 group-hover/person:opacity-100"
      />
      <canvas
        ref={canvasRef}
        aria-hidden
        className="absolute inset-0 size-full opacity-0 transition-opacity duration-600 ease-(--ease-out) [image-rendering:pixelated] data-ready:opacity-100 group-focus-within/person:data-ready:opacity-[0.22] group-hover/person:data-ready:opacity-[0.22]"
      />
    </div>
  );
}
