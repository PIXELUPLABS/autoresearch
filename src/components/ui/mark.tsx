import { cn } from "@/lib/cn";

type MarkProps = {
  /** Square fill. Figma: "Mark" 9×9 square next to CTAs. */
  tone?: "ink" | "lime" | "paper";
  className?: string;
};

const tones = { ink: "bg-ink", lime: "bg-lime", paper: "bg-paper" } as const;

export function Mark({ tone = "ink", className }: MarkProps) {
  return <span aria-hidden className={cn("inline-block size-[9px] shrink-0", tones[tone], className)} />;
}
