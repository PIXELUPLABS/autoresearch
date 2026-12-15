import { cn } from "@/lib/cn";
import { FrameLines } from "@/components/ui/frame-lines";
import { PaperGround } from "@/components/ui/paper-ground";

type SectionProps = {
  id?: string;
  /** Accessible name (id of the section heading). */
  labelledBy?: string;
  className?: string;
  /** Class for the frame-line hairlines (some sections draw them darker). */
  frameLineClassName?: string;
  /** Hide the frame-line hairlines. */
  noFrameLines?: boolean;
  children: React.ReactNode;
};

/**
 * Page section shell: paper ground, the two frame hairlines, and a stacking
 * context. Children position themselves inside `.content` / `.frame`.
 * [bleed] Also a size container, so `--gutter` (globals.css) can measure the paper outside the frame.
 */
export function Section({ id, labelledBy, className, frameLineClassName, noFrameLines, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("@container relative isolate overflow-clip", className)}>
      <PaperGround />
      {!noFrameLines && <FrameLines lineClassName={frameLineClassName} />}
      {children}
    </section>
  );
}
