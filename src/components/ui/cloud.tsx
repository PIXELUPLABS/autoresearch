import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import field from "./cloud/cloud-field.webp";

/**
 * [cloud] Every halftone cloud on the site is cut from one shared texture, drawn at one fixed scale.
 *
 * The plates used to be separate Figma exports scaled with the frame: 0.7× at 1024, 1.15× from
 * 1660, and up to 2.35× where a plate bleeds to the viewport edge (the footer strip at 1920), so
 * the dots changed size from section to section. Now the plate's box still follows the layout,
 * but the texture inside it is never scaled: a bigger box shows more cloud, not bigger dots.
 *
 * `cloud-field.webp` is quilted from patches of the original plates (2× density, 1200 × 720 CSS px),
 * so it has their look without mirrored repeats. The original exports are in git history before
 * this change (e.g. src/modules/home/sections/trust/assets/cloud-edge.png at 2ab9cf1).
 */
const TEX = { src: field.src, w: field.width / 2, h: field.height / 2 };

type Row = {
  /** Where the row starts and ends across the plate, in the plate's design px (a stepped plate's
   *  short rows). Default: the full width. */
  from?: number;
  to?: number;
  /** [drift] Sideways scroll drift for this row in px (see ScrollDrift). */
  drift?: number;
  /** The row's height in the plate's design px (a stepped plate's notch). Default: an equal share. */
  h?: number;
};

type CloudFieldProps = {
  /** Design size in px: sets the aspect ratio (unless `fill`) and the units of `from` / `to`. */
  width: number;
  height: number;
  /** Horizontal rows the plate is cut into, at most two (more read as a stack of strips). A number
   *  makes that many full rows. Default: two (one below 96px of height). */
  rows?: Row[] | number;
  /** Where in the shared texture this plate starts (CSS px), so no two plates show the same cloud. */
  offset?: [number, number];
  /** The box is sized by its classes alone (no aspect ratio), e.g. a full-height strip. */
  fill?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function CloudField({ width, height, rows, offset = [0, 0], fill, className, style }: CloudFieldProps) {
  const list: Row[] =
    typeof rows === "number" || rows === undefined
      ? Array.from({ length: typeof rows === "number" ? rows : (height < 96 ? 1 : 2) }, () => ({}))
      : rows;
  // Row edges in the plate's units: a row's own h, or an equal share of what is left
  const fixed = list.reduce((sum, r) => sum + (r.h ?? 0), 0);
  const free = list.filter((r) => r.h === undefined).length;
  const hs = list.map((r) => r.h ?? (height - fixed) / free);
  const tops = hs.map((_, i) => hs.slice(0, i).reduce((a, b) => a + b, 0));
  // A row's left / right inset, as a share of the plate's width without its bleed
  const inset = (px: number) => `calc((100% - var(--bleed, 0px)) * ${px / width})`;

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none select-none", className)}
      style={{ ...(fill ? null : { aspectRatio: `${width} / ${height}` }), ...style }}
    >
      {list.map((row, i) => {
        const from = row.from ?? 0;
        const to = row.to ?? width;
        return (
          <div
            key={i}
            data-drift-x={row.drift}
            className="absolute overflow-hidden"
            style={{
              top: `${(tops[i] / height) * 100}%`,
              height: `${(hs[i] / height) * 100}%`,
              left: from > 0 ? inset(from) : 0,
              right: to < width ? inset(width - to) : 0,
            }}
          >
            {/* The whole plate's texture, offset so the rows line up at rest */}
            <div
              className="absolute right-0"
              style={{
                left: from > 0 ? `${-from}px` : 0,
                top: `${(-tops[i] / hs[i]) * 100}%`,
                height: `${(height / hs[i]) * 100}%`,
                backgroundImage: `url(${TEX.src})`,
                backgroundSize: `${TEX.w}px ${TEX.h}px`,
                backgroundPosition: `${-offset[0]}px ${-offset[1]}px`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
