import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/*
 * The hero's proof line: three claims, each with an 11px icon drawn from the
 * figure's own marks (the theorem's brackets, the checked square, the
 * rejected candidate's dashed outline and cross).
 */

/** Open: corner brackets around nothing. */
function OpenIcon() {
  return (
    <svg aria-hidden width="11" height="11" viewBox="0 0 11 11" fill="none" className="shrink-0">
      <path d="M0.5 3.5V0.5H3.5M7.5 0.5H10.5V3.5M10.5 7.5V10.5H7.5M3.5 10.5H0.5V7.5" stroke="currentColor" />
    </svg>
  );
}

/** Proved: the theorem's mark, a solid square in its brackets. */
function ProvedIcon() {
  return (
    <svg aria-hidden width="11" height="11" viewBox="0 0 11 11" fill="none" className="shrink-0">
      <path d="M0.5 3V0.5H3M8 0.5H10.5V3M10.5 8V10.5H8M3 10.5H0.5V8" stroke="currentColor" />
      <rect x="3" y="3" width="5" height="5" fill="currentColor" />
    </svg>
  );
}

/** Bugs found: a rejected candidate, dashed outline and cross. */
function BugIcon() {
  return (
    <svg aria-hidden width="11" height="11" viewBox="0 0 11 11" fill="none" className="shrink-0">
      <rect x="0.5" y="0.5" width="10" height="10" stroke="currentColor" strokeDasharray="1.5 1.5" />
      <path d="M3.5 3.5L7.5 7.5M7.5 3.5L3.5 7.5" stroke="currentColor" />
    </svg>
  );
}

const POINTS = [
  { icon: <OpenIcon />, label: "Open-source Lean 4 proofs" },
  { icon: <ProvedIcon />, label: "sha256sum binary proved" },
  { icon: <BugIcon />, label: "Real spec bugs found" },
];

export function ProofPoints({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-6 gap-y-2.5 text-micro text-ink-muted", className)} style={style}>
      {POINTS.map((p) => (
        <li key={p.label} className="flex items-center gap-2">
          {p.icon}
          {p.label}
        </li>
      ))}
    </ul>
  );
}
