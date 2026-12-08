import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/** Figma "AR/Tag · Wordmark" (2673:179): lime tag with "[ Autoresearch, Inc. ]". */
export function WordmarkTag({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <span className={cn("inline-flex bg-lime px-3 py-1.5", className)} style={style}>
      <span className="font-wordmark text-[22px] md:text-[27.963px] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap text-black/80">
        [ Autoresearch, Inc. ]
      </span>
    </span>
  );
}
