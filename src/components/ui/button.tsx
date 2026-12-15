import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { Mark } from "./mark";
import { ShuffleText } from "./shuffle-text";

type Variant = "primary" | "lime" | "outline-paper";

const variants: Record<Variant, { box: string; mark: "ink" | "lime" | "paper" }> = {
  /** Figma "Button · primary": ink fill, paper text, lime mark, 20/15 padding */
  primary: {
    box: "bg-ink text-paper px-5 py-[0.9375rem] tracking-[0.05em]",
    mark: "lime",
  },
  /** Figma header "CTA · Inspect Silmaril on GitHub": lime fill, 56px tall */
  lime: {
    box: "bg-lime text-ink h-14 px-6 tracking-[0.06em]",
    mark: "ink",
  },
  /** Paper outline on ink panels */
  "outline-paper": {
    box: "border border-paper/60 text-paper px-5 py-[0.875rem] tracking-[0.05em]",
    mark: "lime",
  },
};

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant; showMark?: boolean };

/** Mono uppercase CTA with a square mark, rendered as a link. A text label shuffles on hover. */
export function ButtonLink({ variant = "primary", showMark = true, className, children, ...props }: ButtonLinkProps) {
  const v = variants[variant];
  return (
    <Link
      data-shuffle
      {...props}
      className={cn(
        "group/button inline-flex items-center gap-3 font-mono text-[0.75rem] leading-[0.875rem] uppercase whitespace-nowrap transition-[translate] duration-250 ease-(--ease-out) active:translate-y-px active:duration-100",
        v.box,
        className,
      )}
    >
      {typeof children === "string" ? <ShuffleText>{children}</ShuffleText> : children}
      {showMark && <Mark tone={v.mark} />}
    </Link>
  );
}
