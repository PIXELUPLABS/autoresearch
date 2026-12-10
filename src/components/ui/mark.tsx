import { cn } from "@/lib/cn";

type MarkProps = {
  /** Square fill. Figma: "Mark" 9×9 square next to CTAs. */
  tone?: "ink" | "lime" | "paper";
  className?: string;
};

const tones = { ink: "bg-ink", lime: "bg-lime", paper: "bg-paper" } as const;

/**
 * Sits beside 12px mono caps: raised 0.75px so it centres on the capitals
 * rather than resting on the baseline (the caps sit high in their line box).
 */
export function Mark({ tone = "ink", className }: MarkProps) {
  return (
    <span aria-hidden className={cn("relative -top-[0.75px] inline-block size-[9px] shrink-0", tones[tone], className)} />
  );
}
