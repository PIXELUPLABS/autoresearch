import type { CSSProperties } from "react";

/* From Figma vectors. Edges are split per tier and drawn from parent to
 * child, and each part carries `--at` (ms) so the DAG builds top-down:
 * the root, then the 2 nodes below it, then the 3 at the bottom. */
type Props = { className?: string; viewBox?: string; preserveAspectRatio?: string };

/** Build sequence, relative to the tile's own reveal delay. */
export const DAG_AT = {
  root: 0,
  edges1: 260,
  tier2: 700, // edges1 + DAG_EDGE_MS: the lines reach the tier-2 nodes
  edges2: 980,
  tier3: 1420, // edges2 + DAG_EDGE_MS
  legend: 1700,
} as const;

/** Edge draw time (ms): each child node pops as its incoming lines arrive. Mirrors `.ar-dag` in motion.css. */
export const DAG_EDGE_MS = 440;

const EDGES_1 = ["M176 66L100 124", "M176 66L252 124"];
const EDGES_2 = ["M100 146L44 204", "M100 146L176 204", "M252 146L176 204", "M252 146L308 204"];

const at = (ms: number) => ({ "--at": `${ms}ms` }) as CSSProperties;

export function ProofDagFigure({ className, viewBox, preserveAspectRatio }: Props) {
  return (
    <svg viewBox={viewBox ?? "0 0 352 304"} fill="none" aria-hidden className={`ar-dag ${className ?? ""}`} preserveAspectRatio={preserveAspectRatio}>
      {/* [motion] One path per edge with pathLength, so each line draws from parent to child
          (without pathLength the CSS treated them as shapes and they popped in whole). */}
      <g stroke="#1A1B20" strokeOpacity="0.85">
        {EDGES_1.map((d) => (
          <path key={d} d={d} pathLength={1} style={at(DAG_AT.edges1)} data-hover="reuse" />
        ))}
        {EDGES_2.map((d) => (
          <path
            key={d}
            d={d}
            pathLength={1}
            style={at(DAG_AT.edges2)}
            data-hover={d.endsWith("L176 204") ? "reuse" : undefined}
          />
        ))}
      </g>
      {/* [loop] While hovered, an ink trace runs from the root down both branches to the node
          verified once (ink over the edges' indigo hover colour, a touch heavier than the edge; indigo on indigo was barely visible) */}
      <g stroke="#1A1B20" strokeWidth="1.9" strokeOpacity="0.85">
        <path data-loop d="M176 66L100 124" pathLength={1} />
        <path data-loop d="M176 66L252 124" pathLength={1} />
        <path data-loop d="M100 146L176 204" pathLength={1} style={{ "--loop-at": "0.9s" } as CSSProperties} />
        <path data-loop d="M252 146L176 204" pathLength={1} style={{ "--loop-at": "0.9s" } as CSSProperties} />
      </g>
      <path d="M203.5 44.5H148.5V65.5H203.5V44.5Z" fill="#F5E9DF" stroke="#1A1B20" style={at(DAG_AT.root)} />
      <path d="M127.5 124.5H72.5V145.5H127.5V124.5Z" fill="#F5E9DF" stroke="#1A1B20" style={at(DAG_AT.tier2)} />
      <path d="M279.5 124.5H224.5V145.5H279.5V124.5Z" fill="#F5E9DF" stroke="#1A1B20" style={at(DAG_AT.tier2 + 80)} />
      <path d="M71.5 204.5H16.5V225.5H71.5V204.5Z" fill="#F5E9DF" stroke="#1A1B20" style={at(DAG_AT.tier3)} />
      <path data-hover="reuse-node" d="M204 204H148V226H204V204Z" fill="#1A1B20" style={at(DAG_AT.tier3 + 80)} />
      <path d="M335.5 204.5H280.5V225.5H335.5V204.5Z" fill="#F5E9DF" stroke="#1A1B20" style={at(DAG_AT.tier3 + 160)} />
    </svg>
  );
}
