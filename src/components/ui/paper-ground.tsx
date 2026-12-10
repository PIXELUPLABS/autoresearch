import { cn } from "@/lib/cn";

/**
 * Figma "AR/Ground · Paper" (2676:106): paper colour + a colour-burned blob
 * texture (1440×800 tiles, mirrored, fixed density) + scanline tile (284px).
 * The blob layer starts at the left edge of the centred 1440 tile (the left side
 * is unchanged) and repeats rightwards and down; the tile is mirrored
 * sideways (2880×1600), so it continues to the right edge without seams.
 * Fill the parent; it never scales with the viewport.
 */
export function PaperGround({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-paper", className)}>
      <div className="absolute inset-y-0 right-0 left-[calc(50%-720px)] bg-[url(/textures/paper-blob.webp)] bg-size-[2880px_1600px] bg-top-left bg-repeat mix-blend-color-burn" />
      <div className="absolute inset-0 bg-[url(/textures/scanlines.png)] bg-size-[284px_284px] bg-top-left mix-blend-color-burn" />
    </div>
  );
}
