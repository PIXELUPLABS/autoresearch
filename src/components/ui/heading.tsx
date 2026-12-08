import { createElement, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Size = "xl" | "l" | "m" | "s";
const sizes: Record<Size, string> = {
  xl: "text-headline-xl",
  l: "text-headline-l",
  m: "text-headline-m",
  s: "text-headline-s",
};

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: "h1" | "h2" | "h3" | "h4" | "p";
  /** AR/Web/Headline XL 72 · L 56 · M 40 · S 26 */
  size: Size;
};

export function Heading({ as = "h2", size, className, children, ...props }: HeadingProps) {
  return createElement(as, { ...props, className: cn(sizes[size], "text-balance", className) }, children);
}
