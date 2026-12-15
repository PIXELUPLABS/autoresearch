import type { CSSProperties } from "react";
import { spinePieces } from "./proof-spine-data";

export type SpinePieceName = keyof typeof spinePieces;

/**
 * [draw] When a piece draws in (inside `[data-draw]`), the order of its paths: `[at, dur]` in ms per
 * path, in the order of `spinePieces[name].paths`. Pieces not listed draw all their paths at once.
 * Entry → Loop → Exit: the three boxes draw, the connecting lines run through them, the arrowheads
 * land last. Node 02: outline, then its hatching line by line, then the inner square fades in.
 */
const DRAW_ORDER: Partial<Record<SpinePieceName, readonly (readonly [number, number])[]>> = {
  entryLoopExit: [
    [300, 1100], // connecting lines
    [1250, 450], // arrowheads
    [0, 500], // Entry box
    [450, 500], // Loop box
    [750, 500], // Exit box
  ],
  node02: [
    [0, 600],
    [200, 800],
    [700, 400],
  ],
  node03: [
    [450, 400], // solid core fades in
    [0, 700], // corner brackets
  ],
};

/** One rigid piece of the proof spine (node, bracket, reject mark…) at 1:1 Figma size. */
export function SpineGlyph({
  name,
  className,
  style,
  ...rest
}: {
  name: SpinePieceName;
  className?: string;
  style?: CSSProperties;
  "data-draw"?: string;
  "data-hover-host"?: string;
  "data-reveal-line"?: string;
}) {
  const { box, paths } = spinePieces[name];
  const order = DRAW_ORDER[name];
  const [x, y, w, h] = box;
  return (
    <svg
      {...rest}
      aria-hidden
      width={w}
      height={h}
      viewBox={`${x} ${y} ${w} ${h}`}
      fill="none"
      className={className}
      style={style}
    >
      {paths.map(({ d, ...rest }, i) => (
        <path
          key={d}
          d={d}
          {...rest}
          style={order?.[i] && ({ "--at": `${order[i][0]}ms`, "--dur": `${order[i][1]}ms` } as CSSProperties)}
        />
      ))}
    </svg>
  );
}

/** Legend icons (Figma vectors 3114:4156–4158). */
export function LegendIcon({ kind }: { kind: "candidate" | "checked" | "rejected" }) {
  return (
    <svg aria-hidden width="28" height="10" viewBox="0 0 28 10" fill="none" className="shrink-0">
      {kind === "candidate" && <path d="M0 5H1.5M28 5H26.5M5.5 5H8.5M12.5 5H15.5M19.5 5H22.5" stroke="#3E4989" />}
      {kind === "checked" && <path d="M0 5H28" strokeWidth="1.2" stroke="#1A1B20" />}
      {kind === "rejected" && <path d="M10 1L18 9M18 1L10 9" stroke="#1A1B20" />}
    </svg>
  );
}
