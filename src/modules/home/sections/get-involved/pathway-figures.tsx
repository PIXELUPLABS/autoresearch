/*
 * Pathway card thumbnails (110 × 110 "Figure" vectors from Figma):
 * Researchers 3114:3797, Collaborators 3114:3847, Job seekers 3114:3887.
 */

type FigureProps = { className?: string };

const svgProps = {
  width: 110,
  height: 110,
  viewBox: "0 0 110 110",
  fill: "none",
  "aria-hidden": true,
} as const;

export function ResearchersFigure({ className }: FigureProps) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M12.5 48.5H33.5V67.5H12.5V48.5Z" stroke="#1A1B20" />
      <path d="M60 92L34 58L60 24M34 58L60 41M34 58H60M34 58L60 75" strokeWidth="0.7" stroke="#1A1B20" strokeOpacity="0.45" />
      <path d="M68 92L90 58L68 24M90 58H68" stroke="#1A1B20" />
      <path d="M68 20H60V28H68V20Z" fill="#1A1B20" />
      <path
        d="M60.5 38.375V37.5H61.375M60.5 40.125V41.875M60.5 43.625V44.5H61.375M63.125 44.5H64.875M66.625 44.5H67.5V43.625M67.5 41.875V40.125M67.5 38.375V37.5H66.625M64.875 37.5H63.125"
        stroke="#1A1B20"
        strokeOpacity="0.6"
      />
      <path d="M68 54H60V62H68V54Z" fill="#1A1B20" />
      <path d="M60 76.6L62.4 79M60 74.2L64.8 79M60 71.8L67.2 79M61.6 71L68 77.4M64 71L68 75M66.4 71L68 72.6" strokeWidth="0.9" stroke="#7D89BF" />
      <path d="M60.5 71.5H67.5V78.5H60.5V71.5Z" stroke="#1A1B20" />
      <path d="M68 88H60V96H68V88Z" fill="#1A1B20" />
      <path d="M98 54H90V62H98V54Z" fill="#1A1B20" />
      <path d="M85 54V49H90M98 49H103V54M103 62V67H98M90 67H85V62" stroke="#1A1B20" />
    </svg>
  );
}

export function CollaboratorsFigure({ className }: FigureProps) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M40 30H41.6M72 30H70.4M44.8 30H48M51.2 30H54.4M57.6 30H60.8M64 30H67.2" stroke="#1A1B20" strokeOpacity="0.6" />
      <path d="M82 40V72M78.5 66.5L82 73L85.5 66.5" stroke="#1A1B20" />
      <path d="M72 80.5H40M72 83.5H40" stroke="#1A1B20" />
      <path
        d="M30 40V40.8M30 72V71.2M30 44.5333V46.1333M30 49.8667V51.4667M30 55.2V56.8M30 60.5333V62.1333M30 65.8667V67.4667"
        stroke="#1A1B20"
        strokeOpacity="0.5"
      />
      <path d="M24 27.5V24H27.5M32.5 24H36V27.5M36 32.5V36H32.5M27.5 36H24V32.5" stroke="#1A1B20" />
      <path d="M88 24H76V36H88V24Z" fill="#1A1B20" />
      <path d="M36 76H24V88H36V76Z" fill="#1A1B20" />
      <path
        d="M76 85.4L78.6 88M76 82.8L81.2 88M76 80.2L83.8 88M76 77.6L86.4 88M77 76L88 87M79.6 76L88 84.4M82.2 76L88 81.8M84.8 76L88 79.2M87.4 76L88 76.6"
        strokeWidth="0.9"
        stroke="#7D89BF"
      />
      <path d="M76.5 76.5H87.5V87.5H76.5V76.5Z" stroke="#1A1B20" />
    </svg>
  );
}

export function JobSeekersFigure({ className }: FigureProps) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M32 49L55 28L78 49M17 80L32 59L55 80L78 59L93 80" stroke="#3E4989" />
      <path d="M59.5 18.5H50.5V27.5H59.5V18.5Z" fill="#F5E9DF" stroke="#1A1B20" />
      <path d="M36.5 49.5H27.5V58.5H36.5V49.5Z" fill="#F5E9DF" stroke="#1A1B20" />
      <path d="M82.5 49.5H73.5V58.5H82.5V49.5Z" fill="#F5E9DF" stroke="#1A1B20" />
      <path d="M21.5 80.5H12.5V89.5H21.5V80.5Z" fill="#F5E9DF" stroke="#1A1B20" />
      <path d="M60 80H50V90H60V80Z" fill="#1A1B20" />
      <path d="M97.5 80.5H88.5V89.5H97.5V80.5Z" fill="#F5E9DF" stroke="#1A1B20" />
    </svg>
  );
}

/** Figma "Arrow" (14 / 18px), stroke follows currentColor. */
export function Arrow({ size = 14, className }: { size?: 14 | 18; className?: string }) {
  const d =
    size === 14
      ? "M2.38 7H11.62M7.7 10.92L11.62 7L7.7 3.08"
      : "M3.06 9H14.94M9.9 14.04L14.94 9L9.9 3.96";
  return (
    <svg aria-hidden width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" className={className}>
      <path d={d} strokeWidth="1.4" stroke="currentColor" />
    </svg>
  );
}
