import { cn } from "@/lib/cn";

/**
 * Figma "AR/Ground · Paper" (2676:106): paper colour + a colour-burned blob
 * texture (1440×800 tiles, mirrored, fixed density) + scanline tile (284px).
 * Fill the parent; it never scales with the viewport.
 */
export function PaperGround({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 bg-paper", className)}>
      <div className="absolute inset-0 bg-[url(/textures/paper-blob.webp)] bg-size-[1440px_1600px] bg-top bg-repeat-y mix-blend-color-burn" />
      <div className="absolute inset-0 bg-[url(/textures/scanlines.png)] bg-size-[284px_284px] bg-top-left mix-blend-color-burn" />
    </div>
  );
}
