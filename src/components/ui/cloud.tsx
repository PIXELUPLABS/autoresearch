import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

type CloudProps = {
  /** A cloud plate exported from Figma at 2x (risograph shader baked in). */
  src: StaticImageData | string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  style?: CSSProperties;
  /** Scroll-reveal attributes (see `reveal()` in lib/motion). */
  "data-reveal"?: string;
  /** [drift] Scroll drift in px (see ScrollDrift); negative lags behind the page, like a far layer. */
  "data-drift"?: number;
  /** [drift] Sideways scroll drift in px: positive starts further right, negative further left. */
  "data-drift-x"?: number;
};

/** Decorative halftone cloud plate ("Cloud · …" frames in Figma). */
export function Cloud({ src, width, height, className, priority, style, ...rest }: CloudProps) {
  return (
    <Image
      {...rest}
      src={src}
      alt=""
      aria-hidden
      width={width}
      height={height}
      priority={priority}
      style={style}
      sizes={`${width}px`}
      className={cn("pointer-events-none select-none", className)}
    />
  );
}
