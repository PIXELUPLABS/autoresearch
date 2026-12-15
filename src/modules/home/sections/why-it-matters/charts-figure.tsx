/* From Figma vectors (A2 atlas tile, 352 × 304).
 * [hover] Under the pointer the two charts move apart or together (AtlasShift, in
 * components/motion/tile-shift.tsx): it moves the `data-atlas` parts and redraws the overlap,
 * its hatching (clipped to the overlap), the route and the leader from the charts' offsets. */
type Props = { className?: string; viewBox?: string; preserveAspectRatio?: string };

/** Chart rectangles at rest: [x0, y0, x1, y1]. The overlap is their intersection. */
export const ATLAS = {
  u1: [40.5, 56.5, 208.5, 184.5],
  u2: [144.5, 112.5, 312.5, 240.5],
  a: [93, 109],
  c: [267, 201],
  leaderEnd: [224, 92],
} as const;

export function ChartsFigure({ className, viewBox, preserveAspectRatio }: Props) {
  return (
    <svg viewBox={viewBox ?? "0 0 352 304"} fill="none" aria-hidden className={className} preserveAspectRatio={preserveAspectRatio} data-atlas-figure>
      <defs>
        <clipPath id="atlas-overlap" clipPathUnits="userSpaceOnUse">
          <rect data-atlas="clip" x="144.5" y="112.5" width="64" height="72" />
        </clipPath>
      </defs>
      <g>
        <path data-atlas="u1" d="M40.5 56.5H208.5V184.5H40.5V56.5Z" stroke="#3E4989" strokeOpacity="0.95" />
        <path data-atlas="u2" d="M144.5 112.5H312.5V240.5H144.5V112.5Z" stroke="#3E4989" strokeOpacity="0.95" />
        <g clipPath="url(#atlas-overlap)">
          <path data-hover="overlap-hatch" d="M120 208L124 212M120 202L130 212M120 196L136 212M120 190L142 212M120 184L148 212M120 178L154 212M120 172L160 212M120 166L166 212M120 160L172 212M120 154L178 212M120 148L184 212M120 142L190 212M120 136L196 212M120 130L202 212M120 124L208 212M120 118L214 212M120 112L220 212M120 106L226 212M120 100L232 212M120 94L236 210M122 90L236 204M128 90L236 198M134 90L236 192M140 90L236 186M146 90L236 180M152 90L236 174M158 90L236 168M164 90L236 162M170 90L236 156M176 90L236 150M182 90L236 144M188 90L236 138M194 90L236 132M200 90L236 126M206 90L236 120M212 90L236 114M218 90L236 108M224 90L236 102M230 90L236 96" strokeWidth="0.8" stroke="#3E4989" strokeOpacity="0.85" />
        </g>
        <path data-hover="overlap" data-atlas="overlap" d="M144.5 112.5H208.5V184.5H144.5V112.5Z" strokeWidth="1.3" stroke="#1A1B20" />
        <path data-hover="route" data-atlas="route" d="M93 109L175 147L267 201" stroke="#1A1B20" />
        {/* [loop] While hovered, a short trace runs from module A through the overlap to C: ink, a
            touch heavier than the route (which turns indigo on hover), so it reads without shouting */}
        <path data-loop data-atlas="route" d="M93 109L175 147L267 201" stroke="#1A1B20" strokeWidth="1.9" strokeOpacity="0.85" pathLength={1} />
        <path data-hover="leader" data-atlas="leader" d="M208.5 112.5L224 92" stroke="#1A1B20" strokeOpacity="0.5" />
        <path data-hover="route-node" data-atlas="a" d="M98 104H88V114H98V104Z" fill="#1A1B20" />
        <path data-hover="route-node" data-atlas="mid" d="M180 142H170V152H180V142Z" fill="#1A1B20" />
        <path data-hover="route-node" data-atlas="c" d="M271.5 196.5H262.5V205.5H271.5V196.5Z" fill="#F5E9DF" stroke="#1A1B20" />
      </g>
    </svg>
  );
}
