import { cn } from "@/lib/cn";

/** The two vertical hairlines 96px inside the 1440 frame (Figma "Frame line"). */
export function FrameLines({ className, lineClassName = "bg-ink/14" }: { className?: string; lineClassName?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-(--frame-max) -translate-x-1/2", className)}>
      <span className={cn("absolute inset-y-0 left-(--frame-inset) w-px", lineClassName)} />
      <span className={cn("absolute inset-y-0 right-(--frame-inset) w-px", lineClassName)} />
    </div>
  );
}
