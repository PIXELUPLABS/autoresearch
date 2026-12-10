import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/** Legend under the hero figure: checked · rejected · searching, with live counts (kept in step by FigureLoop). */
export function FigureLegend({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <ul className={cn("flex", className)} style={style}>
      <li className="flex items-center gap-2">
        <svg aria-hidden width="8" height="8" viewBox="0 0 8 8">
          <rect width="8" height="8" fill="white" />
        </svg>
        <span className="text-micro text-white/85">
          Checked <span data-count="v" className="text-white/50 tabular-nums">3</span>
        </span>
      </li>
      <li className="flex items-center gap-2">
        <svg aria-hidden width="8" height="8" viewBox="0 0 8 8" fill="none">
          <path
            d="M0.5 1.375V0.5H1.375M0.5 3.125V4.875M0.5 6.625V7.5H1.375M3.125 7.5H4.875M6.625 7.5H7.5V6.625M7.5 4.875V3.125M7.5 1.375V0.5H6.625M4.875 0.5H3.125"
            stroke="white"
            strokeOpacity="0.7"
          />
        </svg>
        <span className="text-micro text-white/85">
          Rejected <span data-count="x" className="text-white/50 tabular-nums">1</span>
        </span>
      </li>
      <li className="flex items-center gap-2">
        <svg aria-hidden width="8.1" height="8.1" viewBox="0 0 8.09662 8.09662" fill="none">
          <path
            d="M0.298313 5.54829L2.54831 7.79831M0.298313 3.29832L4.7983 7.79831M0.298313 1.0483L7.04832 7.79831M1.79832 0.298314L7.79831 6.29834M4.04831 0.298314L7.79831 4.04831M6.29831 0.298314L7.79831 1.79829"
            strokeWidth="0.84375"
            stroke="#7D89BF"
          />
          <path d="M0.548313 0.548314H7.54831V7.54831H0.548313V0.548314Z" stroke="white" />
        </svg>
        <span className="text-micro text-white/85">
          Searching <span data-count="r" className="text-white/50 tabular-nums">1</span>
        </span>
      </li>
    </ul>
  );
}
