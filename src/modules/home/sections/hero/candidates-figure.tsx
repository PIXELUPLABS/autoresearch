/*
 * Hero figure: binary → candidate proofs → checked → theorem. Geometry from the
 * Figma vectors (A1 "Figure · candidates to theorem", 1376 × 328).
 *
 * Each candidate row carries every state it can be in (checked, rejected,
 * searching, waiting) and shows one, by `data-s`. Each row has its own fan
 * line from the binary and its own output line to the theorem, drawn in one
 * motion while the row is checked: white across the ink panel, indigo across
 * the paper. `FigureLoop` runs the search (and the clicks); without it (no JS)
 * the figure shows Figma's state. Styles: `.ar-hero-figure` in app/motion.css.
 */
import type { CSSProperties } from "react";

export type CandidateState = "v" | "x" | "r" | "n";

/** Figma's state, top to bottom: checked, rejected, checked, searching, checked. */
export const INITIAL_STATES: CandidateState[] = ["v", "x", "v", "r", "v"];

export const STATE_NAMES: Record<CandidateState, string> = {
  v: "checked",
  x: "rejected",
  r: "searching",
  n: "waiting",
};

/** Row tops (24px candidates at x 544). */
const ROWS = [0, 76, 152, 228, 304];
/** Where the fan leaves the binary. */
export const FAN_ORIGIN = { x: 280, y: 156 };
/** Where each output line crosses the ink panel's edge (x 816), and the theorem's left bracket. */
const EDGE_X = 816;
const edgeY = (i: number) => 93.5 + i * 32.975;
const THEOREM = { x: 1006, y: 156 };

export const candidateLabel = (i: number, s: CandidateState) =>
  `Candidate proof ${i + 1}: ${STATE_NAMES[s]}. Run a new search.`;

type Props = {
  /** Unique per instance on the page (its clip paths need their own ids). */
  idPrefix: string;
  className?: string;
  viewBox?: string;
  preserveAspectRatio?: string;
};

export function CandidatesFigure({ idPrefix, className, viewBox, preserveAspectRatio }: Props) {
  return (
    <svg
      viewBox={viewBox ?? "0 0 1376 328"}
      fill="none"
      className={className}
      preserveAspectRatio={preserveAspectRatio}
      overflow="visible" /* the hover rings of the top and bottom candidates reach past the box */
      data-hero-figure
    >
      {/* Fan: binary → every candidate */}
      <svg data-part="fan" overflow="visible" aria-hidden>
        {ROWS.map((top, i) => (
          <path
            key={i}
            data-fan={i}
            pathLength="1"
            d={`M${FAN_ORIGIN.x} ${FAN_ORIGIN.y}L544 ${top + 12}`}
            strokeWidth="0.6"
            stroke="white"
            strokeOpacity="0.45"
            style={{ "--rd": `${650 + i * 45}ms` } as CSSProperties}
          />
        ))}
      </svg>

      {/* Output lines. Each is one path, drawn in one motion; two copies
          clipped at the panel edge colour it white across the ink and indigo
          across the paper. */}
      <defs>
        <clipPath id={`${idPrefix}-ink`} clipPathUnits="userSpaceOnUse">
          <rect x="-2000" y="-2000" width={2000 + EDGE_X} height="4328" />
        </clipPath>
        <clipPath id={`${idPrefix}-paper`} clipPathUnits="userSpaceOnUse">
          <rect x={EDGE_X} y="-2000" width="4000" height="4328" />
        </clipPath>
      </defs>
      {ROWS.map((top, i) => {
        const d = `M568 ${top + 12}L${EDGE_X} ${edgeY(i)}L${THEOREM.x} ${THEOREM.y}`;
        return (
          <g key={i} data-out={i} data-on={INITIAL_STATES[i] === "v" ? "1" : "0"} aria-hidden>
            <path pathLength="1" d={d} stroke="white" clipPath={`url(#${idPrefix}-ink)`} />
            <path pathLength="1" d={d} stroke="#3E4989" clipPath={`url(#${idPrefix}-paper)`} />
          </g>
        );
      })}

      {/* Search signals: a dot that runs down a fan line when its candidate starts searching */}
      {ROWS.map((_, i) => (
        <circle key={i} data-signal={i} cx={FAN_ORIGIN.x} cy={FAN_ORIGIN.y} r="2.25" fill="white" opacity="0" aria-hidden />
      ))}

      {/* Candidates: buttons that run a new search */}
      {ROWS.map((top, i) => (
        <g
          key={i}
          data-part="cand"
          data-row={i}
          data-s={INITIAL_STATES[i]}
          transform={`translate(544 ${top})`}
          role="button"
          tabIndex={0}
          aria-label={candidateLabel(i, INITIAL_STATES[i])}
        >
          {/* inner wrapper: the intro animates this, not the positioned row. [draw] Strokes with
              pathLength draw in; fills fade after (motion.css). Was: the group popped in. */}
          <g data-pop style={{ "--rd": `${1050 + i * 70}ms` } as CSSProperties}>
            <rect data-hit x="-12" y="-12" width="48" height="48" fill="transparent" />
            {/* hover / focus ring, in the theorem's bracket style */}
            <path data-ring d="M-6.5 1.5V-6.5H1.5M22.5 -6.5H30.5V1.5M30.5 22.5V30.5H22.5M1.5 30.5H-6.5V22.5" stroke="white" strokeOpacity="0.7" />
            {/* checked */}
            <g data-layer="v">
              <path d="M24 0H0V24H24V0Z" fill="white" />
            </g>
            {/* rejected: dashed outline + cross */}
            <g data-layer="x">
              <path
                pathLength="1"
                d="M0.5 1.45833V0.5H1.45833M0.5 3.375V5.29167M0.5 7.20833V9.125M0.5 11.0417V12.9583M0.5 14.875V16.7917M0.5 18.7083V20.625M0.5 22.5417V23.5H1.45833M3.375 23.5H5.29167M7.20833 23.5H9.125M11.0417 23.5H12.9583M14.875 23.5H16.7917M18.7083 23.5H20.625M22.5417 23.5H23.5V22.5417M23.5 20.625V18.7083M23.5 16.7917V14.875M23.5 12.9583V11.0417M23.5 9.125V7.20833M23.5 5.29167V3.375M23.5 1.45833V0.5H22.5417M20.625 0.5H18.7083M16.7917 0.5H14.875M12.9583 0.5H11.0417M9.125 0.5H7.20833M5.29167 0.5H3.375"
                stroke="white"
                strokeOpacity="0.55"
              />
              <path data-cross pathLength="1" d="M35.98 6.98L45.98 16.98M45.98 6.98L35.98 16.98" stroke="white" strokeOpacity="0.8" />
            </g>
            {/* searching: hatch, outline, cream core */}
            <g data-layer="r">
              <path
                data-hatch
                d="M-0.07 20.79L3.13 23.99M-0.07 17.59L6.33 23.99M-0.07 14.39L9.53 23.99M-0.07 11.19L12.73 23.99M-0.07 7.99L15.93 23.99M-0.07 4.79L19.13 23.99M-0.07 1.59L22.33 23.99M1.53 -0.01L23.93 22.39M4.73 -0.01L23.93 19.19M7.93 -0.01L23.93 15.99M11.13 -0.01L23.93 12.79M14.33 -0.01L23.93 9.59M17.53 -0.01L23.93 6.39M20.73 -0.01L23.93 3.19"
                strokeWidth="0.9"
                stroke="#7D89BF"
              />
              <path pathLength="1" d="M0.5 0.5H23.5V23.5H0.5V0.5Z" stroke="white" />
              <path d="M19 5H5V19H19V5Z" fill="#EEDED0" />
            </g>
            {/* waiting: corner brackets */}
            <g data-layer="n">
              <path pathLength="1" d="M0.5 6.5V0.5H6.5M17.5 0.5H23.5V6.5M23.5 17.5V23.5H17.5M6.5 23.5H0.5V17.5" stroke="white" strokeOpacity="0.55" />
            </g>
          </g>
        </g>
      ))}

      {/* Theorem: a button that re-runs the whole search */}
      <g data-theorem role="button" tabIndex={0} aria-label="Theorem. Re-run the proof search.">
        <rect data-hit x="994" y="124" width="64" height="64" fill="transparent" />
        <svg data-part="core" x="1017.96" y="147.99" width="16.1" height="16.01" viewBox="0 0 16 16" preserveAspectRatio="none" overflow="visible">
          <path d="M16 0H0V16H16V0Z" fill="#1A1B20" />
        </svg>
        <svg data-part="lock" x="1005.49" y="135.49" width="41.04" height="41.02" viewBox="0 0 41 41" preserveAspectRatio="none" overflow="visible">
          <path pathLength="1" d="M0.5 10.5V0.5H10.5M30.5 0.5H40.5V10.5M40.5 30.5V40.5H30.5M10.5 40.5H0.5V30.5" stroke="#1A1B20" />
        </svg>
      </g>
      <svg data-part="theorem" x="1046" y="155.5" width="234" height="1" viewBox="0 0 234 1" preserveAspectRatio="none" overflow="visible" aria-hidden>
        <path pathLength="1" d="M0 0.5H234" stroke="#1A1B20" />
      </svg>
    </svg>
  );
}
