import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import type { Step } from "./steps";

type StepBlockProps = {
  step: Step;
  tone: "paper" | "ink";
  /** Keeps heading ids unique when the step renders in both layouts. */
  idPrefix: string;
  className?: string;
  style?: CSSProperties;
  /** Scroll-reveal props from `reveal()`; its delay merges into `style`. */
  reveal?: { "data-reveal": string; style?: CSSProperties };
};

/** One step: "Step 0n" label, h3, optional dashed tag, Input / Process / Output list with hairlines. */
export function StepBlock({ step, tone, idPrefix, className, style, reveal }: StepBlockProps) {
  const onInk = tone === "ink";
  return (
    <article
      className={cn("flex flex-col gap-2.5", className)}
      data-reveal={reveal?.["data-reveal"]}
      style={{ ...reveal?.style, ...style }}
      aria-labelledby={`how-it-works-${idPrefix}-step-${step.n}`}>
      <p className={cn("text-micro", onInk ? "text-white/55" : "text-ink-subtle")}>Step {step.n}</p>
      <h3 id={`how-it-works-${idPrefix}-step-${step.n}`} className={cn("text-headline-s text-balance", onInk ? "text-white/95" : "text-ink")}>
        {step.title}
      </h3>
      {step.tag && (
        <p className="self-start border border-dashed border-white/70 px-2 py-[0.3125rem] text-micro text-white/90">{step.tag}</p>
      )}
      <dl className="flex flex-col pt-1.5">
        {step.rows.map((row) => (
          <div
            key={row.key}
            // [hover] a row's rule and key darken under the pointer
            className={cn(
              "group/row flex items-start gap-3 border-t py-2.5 transition-colors duration-300 ease-(--ease-fade)",
              onInk ? "border-white/20 hover:border-white/60" : "border-ink/16 hover:border-ink/60",
            )}
          >
            <dt
              className={cn(
                "w-16 shrink-0 pt-[0.3125rem] text-micro transition-colors duration-300 ease-(--ease-fade)",
                onInk ? "text-white/55 group-hover/row:text-white" : "text-ink-subtle group-hover/row:text-ink",
              )}
            >
              {row.key}
            </dt>
            <dd className={cn("min-w-0 flex-1 text-small", onInk ? "text-mist" : "text-ink-muted")}>{row.text}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
