"use client";

import { useEffect } from "react";
import { ATLAS } from "@/modules/home/sections/why-it-matters/charts-figure";

/** Furthest a chart moves, in the figure's own units (352 wide) */
const REACH = 9;

/**
 * [hover] Atlas tile: under a mouse, chart U1 follows the pointer a few px and chart U2 moves the
 * other way, so the overlap where the specs agree grows and shrinks. Its outline, hatching
 * (clipped to it), the middle module, the route and the leader are redrawn from the two
 * offsets; the labels of each chart move with it. The tile itself stays put. Eases back on
 * leave. Only once the figure has drawn in; mouse only; off under reduced motion.
 */
export function TileShift() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const svg = document.querySelector<SVGSVGElement>("svg[data-atlas-figure]");
    const host = svg?.closest<HTMLElement>("[data-hover-host]");
    const box = svg?.closest<HTMLElement>("[data-draw]");
    if (!svg || !host || !box) return;
    const part = (name: string) => [...svg.querySelectorAll<SVGElement>(`[data-atlas="${name}"]`)];
    const [u1, u2, a, mid, c, leader, overlap, clip] = ["u1", "u2", "a", "mid", "c", "leader", "overlap", "clip"].map(part);
    const route = part("route");

    let tx = 0, ty = 0; // target, -1…1
    let x = 0, y = 0; // current
    let frame = 0;

    const draw = () => {
      const d1 = [x * REACH, y * REACH];
      const d2 = [-x * REACH, -y * REACH];
      const move = (els: SVGElement[], [dx, dy]: number[]) =>
        els.forEach((el) => el.setAttribute("transform", `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`));
      move(u1, d1);
      move(a, d1);
      move(u2, d2);
      move(c, d2);
      // Overlap = U1 ∩ U2: left and top from U2, right and bottom from U1
      const x0 = ATLAS.u2[0] + d2[0], y0 = ATLAS.u2[1] + d2[1];
      const x1 = ATLAS.u1[2] + d1[0], y1 = ATLAS.u1[3] + d1[1];
      overlap.forEach((el) => el.setAttribute("d", `M${x0} ${y0}H${x1}V${y1}H${x0}Z`));
      clip.forEach((el) => {
        el.setAttribute("x", String(x0));
        el.setAttribute("y", String(y0));
        el.setAttribute("width", String(x1 - x0));
        el.setAttribute("height", String(y1 - y0));
      });
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      move(mid, [mx - 175, my - 147]);
      const ax = ATLAS.a[0] + d1[0], ay = ATLAS.a[1] + d1[1];
      const cx = ATLAS.c[0] + d2[0], cy = ATLAS.c[1] + d2[1];
      route.forEach((el) => el.setAttribute("d", `M${ax} ${ay}L${mx} ${my}L${cx} ${cy}`));
      leader.forEach((el) => el.setAttribute("d", `M${x1} ${y0}L${ATLAS.leaderEnd[0]} ${ATLAS.leaderEnd[1]}`));
      // HTML labels: figure units → px
      // offsetWidth: the labels move in the page's own px (the rect is in screen px, 2× under the ultrawide zoom)
      const k = box.offsetWidth / 352;
      host.style.setProperty("--u1x", `${(d1[0] * k).toFixed(2)}px`);
      host.style.setProperty("--u1y", `${(d1[1] * k).toFixed(2)}px`);
      host.style.setProperty("--u2x", `${(d2[0] * k).toFixed(2)}px`);
      host.style.setProperty("--u2y", `${(d2[1] * k).toFixed(2)}px`);
    };

    const tick = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      if (Math.abs(tx - x) < 0.002 && Math.abs(ty - y) < 0.002) {
        x = tx;
        y = ty;
        draw();
        frame = 0;
        return;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const clamp = (n: number) => Math.max(-1, Math.min(1, n));

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduce.matches || !box.hasAttribute("data-drawn")) return;
      const r = box.getBoundingClientRect();
      tx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2));
      ty = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2));
      run();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      run();
    };

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
