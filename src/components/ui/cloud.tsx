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

type CloudPiece = {
  src: StaticImageData;
  /** Place and size in the plate's own px (the same units as `width` / `height`). */
  x: number;
  y: number;
  w: number;
  h: number;
  /** [drift] Sideways scroll drift in px for this piece (see ScrollDrift). */
  drift?: number;
};

/**
 * [drift] A stepped cloud plate drawn as its separate pieces (a full-width band and the block
 * under it). Each piece slides on its own and they settle into the plate's shape at rest. The
 * exported plates had the step's cutout baked in as a paper-colored block, which showed (and hid
 * the frame lines) as soon as the plate moved.
 *
 * The wrapper takes the plate's position classes, including `plate-bleed`: a piece that reaches
 * the plate's right edge stays pinned there and widens with it.
 */
export function SteppedCloud({
  width,
  height,
  pieces,
  className,
  style,
}: {
  width: number;
  height: number;
  pieces: CloudPiece[];
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div aria-hidden className={cn("pointer-events-none select-none", className)} style={{ aspectRatio: `${width} / ${height}`, ...style }}>
      {pieces.map((p) => {
        const toRight = p.x + p.w >= width;
        const frac = (n: number) => `calc((100% - var(--bleed, 0px)) * ${n / width})`;
        return (
          <Image
            key={`${p.x}-${p.y}`}
            src={p.src}
            alt=""
            width={p.w}
            height={p.h}
            sizes={`${p.w}px`}
            data-drift-x={p.drift}
            className="absolute object-cover object-left"
            style={{
              left: frac(p.x),
              ...(toRight ? { right: 0 } : { width: frac(p.w) }),
              top: `${(p.y / height) * 100}%`,
              height: `${(p.h / height) * 100}%`,
            }}
          />
        );
      })}
    </div>
  );
}
