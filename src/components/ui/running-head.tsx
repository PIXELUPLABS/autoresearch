import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Section eyebrow, e.g. "Autoresearch / Why it matters / 001" (AR/Web/Label). */
export function RunningHead({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p {...props} className={cn("text-label", className)} />;
}
