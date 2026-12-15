/* Generated from Figma vectors. Do not edit by hand. */
type Props = { className?: string; viewBox?: string; preserveAspectRatio?: string };

export function ChartsFigure({ className, viewBox, preserveAspectRatio }: Props) {
  return (
    <svg viewBox={viewBox ?? "0 0 352 304"} fill="none"  aria-hidden className={className} preserveAspectRatio={preserveAspectRatio}>
    <g>
    <path d="M40.5 56.5H208.5V184.5H40.5V56.5Z" stroke="#3E4989" strokeOpacity="0.95"/>
    <path d="M144.5 112.5H312.5V240.5H144.5V112.5Z" stroke="#3E4989" strokeOpacity="0.95"/>
    <path data-hover="overlap-hatch" d="M144.5 178.5L150.5 184.5M144.5 172.5L156.5 184.5M144.5 166.5L162.5 184.5M144.5 160.5L168.5 184.5M144.5 154.5L174.5 184.5M144.5 148.5L180.5 184.5M144.5 142.5L186.5 184.5M144.5 136.5L192.5 184.5M144.5 130.5L198.5 184.5M144.5 124.5L204.5 184.5M144.5 118.5L208.5 182.5M144.5 112.5L208.5 176.5M150.5 112.5L208.5 170.5M156.5 112.5L208.5 164.5M162.5 112.5L208.5 158.5M168.5 112.5L208.5 152.5M174.5 112.5L208.5 146.5M180.5 112.5L208.5 140.5M186.5 112.5L208.5 134.5M192.5 112.5L208.5 128.5M198.5 112.5L208.5 122.5M204.5 112.5L208.5 116.5" strokeWidth="0.8" stroke="#3E4989" strokeOpacity="0.85"/>
    <path data-hover="overlap" d="M144.5 112.5H208.5V184.5H144.5V112.5Z" strokeWidth="1.3" stroke="#1A1B20"/>
    <path data-hover="route" d="M93 109L175 147L267 201" stroke="#1A1B20"/>
    {/* [loop] While hovered, a short ink trace runs from module A through the overlap to C
        (ink: the route itself turns indigo on hover, so an indigo trace disappeared into it) */}
    <path data-loop d="M93 109L175 147L267 201" stroke="#1A1B20" strokeWidth="2.6" pathLength={1} />
    <path data-hover="leader" d="M208.5 112.5L224 92" stroke="#1A1B20" strokeOpacity="0.5"/>
    <path data-hover="route-node" d="M98 104H88V114H98V104Z" fill="#1A1B20"/>
    <path data-hover="route-node" d="M180 142H170V152H180V142Z" fill="#1A1B20"/>
    <path data-hover="route-node" d="M271.5 196.5H262.5V205.5H271.5V196.5Z" fill="#F5E9DF" stroke="#1A1B20"/>
    </g>
    </svg>
  );
}
