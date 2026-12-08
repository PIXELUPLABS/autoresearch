import { cn } from "@/lib/cn";

/** Section eyebrow, e.g. "Autoresearch / Why it matters / 001" (AR/Web/Label). */
export function RunningHead({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-label", className)}>{children}</p>;
}
