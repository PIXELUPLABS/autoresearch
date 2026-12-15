"use client";

import { cn } from "@/lib/cn";
import { reveal } from "@/lib/motion";
import { usePathway } from "./pathway-context";

const ROWS = [
  { n: "01", key: "Researchers", text: "Read the work & get new results" },
  { n: "02", key: "Collaborators", text: "Bring us a hard verification target" },
  { n: "03", key: "Job seekers", text: "Join the research lab" },
];

const monoRow = "font-mono text-[0.75rem] leading-[0.875rem] font-medium tracking-[0.02em] uppercase";

/**
 * The "three ways in" list (Figma v2 3245:805: plain rows, no selected
 * state). Each row also selects its pathway in the card, so the list doubles
 * as a second way to switch tabs; aria-pressed carries the selection.
 */
export function PathwayIndex({ className }: { className?: string }) {
  const { active, setActive } = usePathway();
  return (
    <ul className={cn("border-b border-ink", className)}>
      {ROWS.map((row, i) => {
        const selected = i === active;
        return (
          <li key={row.n} className="border-t border-ink" {...reveal("rise", i * 90)}>
            <button
              type="button"
              aria-pressed={selected}
              aria-label={`${row.key}: ${row.text}. Show in the card`}
              onClick={() => setActive(i)}
              className={cn(
                "relative flex w-full items-start gap-4 px-3 py-2.5 text-left md:py-[0.9375rem] text-ink transition-colors duration-300 ease-(--ease-fade) max-md:min-h-11",
                "focus-visible:-outline-offset-2",
                monoRow,
                "hover:bg-ink/[0.04]",
              )}
            >
              <span className="shrink-0 text-ink-subtle">{row.n}</span>
              <span className="w-[112px] shrink-0 max-sm:w-[100px]">{row.key}</span>
              <span className="min-w-0 flex-1 text-ink-muted">{row.text}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
