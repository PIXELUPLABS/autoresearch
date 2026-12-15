import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Figma "AR/Tag · Wordmark" (2673:179): lime tag with "[ Autoresearch, Inc. ]". */
export function WordmarkTag({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span {...props} className={cn("inline-flex bg-lime px-3 py-1.5", className)}>
      <span className="font-wordmark text-[1.375rem] md:text-[1.7476875rem] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap text-black/80">
        [ Autoresearch, Inc. ]
      </span>
    </span>
  );
}
