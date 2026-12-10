import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { Mark } from "./mark";
import { ScrambleText } from "./scramble-text";

type Variant = "primary" | "lime" | "outline-paper";

const variants: Record<Variant, { box: string; mark: "ink" | "lime" | "paper" }> = {
  /** Figma "Button · primary": ink fill, paper text, lime mark, 20/15 padding */
  primary: {
    box: "bg-ink text-paper px-5 py-[15px] tracking-[0.05em] hover:bg-ink-brown",
    mark: "lime",
  },
  /** Figma header "CTA · Inspect Silmaril on GitHub": lime fill, 56px tall */
  lime: {
    box: "bg-lime text-ink h-14 px-6 tracking-[0.06em] hover:bg-[#d4d78c]",
    mark: "ink",
  },
  /** Paper outline on ink panels */
  "outline-paper": {
    box: "border border-paper/60 text-paper px-5 py-[14px] tracking-[0.05em] hover:bg-paper/10",
    mark: "lime",
  },
};

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant; showMark?: boolean };

/** Mono uppercase CTA with a square mark, rendered as a link. A text label scrambles on hover. */
export function ButtonLink({ variant = "primary", showMark = true, className, children, ...props }: ButtonLinkProps) {
  const v = variants[variant];
  return (
    <Link
      data-scramble
      {...props}
      className={cn(
        "group/button inline-flex items-center gap-3 font-mono text-[12px] leading-[14px] uppercase whitespace-nowrap transition-[background-color,translate] duration-250 ease-(--ease-fade) active:translate-y-px active:duration-100",
        v.box,
        className,
      )}
    >
      {typeof children === "string" ? <ScrambleText>{children}</ScrambleText> : children}
      {showMark && <Mark tone={v.mark} className="transition-transform duration-500 ease-(--ease-spring) group-hover/button:translate-x-[3px] group-focus-visible/button:translate-x-[3px]" />}
    </Link>
  );
}
