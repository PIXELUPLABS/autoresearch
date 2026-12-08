import type { CSSProperties } from "react";
import { spinePieces } from "./proof-spine-data";

export type SpinePieceName = keyof typeof spinePieces;

/** One rigid piece of the proof spine (node, bracket, reject mark…) at 1:1 Figma size. */
export function SpineGlyph({
  name,
  className,
  style,
  ...rest
}: { name: SpinePieceName; className?: string; style?: CSSProperties; "data-reveal"?: string; "data-reveal-line"?: string }) {
  const { box, paths } = spinePieces[name];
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
      {paths.map(({ d, ...rest }) => (
        <path key={d} d={d} {...rest} />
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
