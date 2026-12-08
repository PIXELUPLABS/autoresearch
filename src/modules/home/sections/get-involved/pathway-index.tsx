"use client";

import { cn } from "@/lib/cn";
import { reveal } from "@/lib/motion";
import { usePathway } from "./pathway-context";

const ROWS = [
  { n: "01", key: "Researchers", text: "Read the work & get new results" },
  { n: "02", key: "Collaborators", text: "Bring us a hard verification target" },
  { n: "03", key: "Job seekers", text: "Join the research lab" },
];

const monoRow = "font-mono text-[12px] leading-[14px] font-medium tracking-[0.02em] uppercase";

/**
 * The "three ways in" list. Each row also selects its pathway in the card,
 * so the list doubles as a second way to switch tabs.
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
                "group/row relative flex w-full items-start gap-4 px-3 py-2.5 text-left text-ink transition-colors duration-300 ease-(--ease-fade) max-md:min-h-11",
                "focus-visible:-outline-offset-2",
                monoRow,
                selected ? "bg-ink/[0.06]" : "hover:bg-ink/[0.03]",
              )}
            >
              <span className="shrink-0">{row.n}</span>
              <span className="w-[112px] shrink-0 max-sm:w-[100px]">{row.key}</span>
              <span className="min-w-0 flex-1">{row.text}</span>
              <span
                aria-hidden
                className={cn(
                  "mt-[2.5px] size-[9px] shrink-0 bg-ink transition-[scale,opacity] duration-500 ease-(--ease-spring)",
                  selected ? "scale-100 opacity-100" : "scale-0 opacity-0 group-hover/row:scale-60 group-hover/row:opacity-40",
                )}
              />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
