"use client";

import Link from "next/link";
import { useId, useRef, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { ScrambleText } from "@/components/ui/scramble-text";
import { cn } from "@/lib/cn";
import { usePathway } from "./pathway-context";
import { Arrow, CollaboratorsFigure, JobSeekersFigure, ResearchersFigure } from "./pathway-figures";

/*
 * Figma "Pathway card" · 520 wide. One tabbed card whose three states are
 * Researchers (3114:3782, in A7), Collaborators (3114:3832) and
 * Job seekers (3114:3872) from "A7 · Card states" (3114:3827).
 * WAI-ARIA tabs: roving tabindex, ←/→ (wrap), Home/End, automatic activation.
 */

type Pathway = {
  key: string;
  tab: string;
  heading: string;
  meta: [string, string];
  title: string;
  tag: { label: string; variant: "solid" | "outline" };
  lines: [string, string];
  figure: ReactNode;
  body: string;
};

const PATHWAYS: Pathway[] = [
  {
    key: "researchers",
    tab: "Researchers",
    heading: "For researchers:",
    meta: ["Notes by email", "A few a year"],
    title: "01 / Read the work",
    tag: { label: "Open source", variant: "solid" },
    lines: ["Silmaril · Lean 4 · MIT", "Clone it, run the proofs"],
    figure: <ResearchersFigure className="block size-full" />,
    body: "Clone Silmaril and run our Lean 4 proofs yourself, or get a short technical note when new proofs and papers ship.",
  },
  {
    key: "collaborators",
    tab: "Collaborators",
    heading: "For collaborators:",
    meta: ["Direct line", "To the founders"],
    title: "02 / Collaborate",
    tag: { label: "Research", variant: "outline" },
    lines: ["Bring us a hard verification target", "AI labs · academic groups · critical infra"],
    figure: <CollaboratorsFigure className="block size-full" />,
    body: "We work with frontier AI labs, academic formal methods groups, and teams running correctness-critical infrastructure. Tell the founders what you are building or trying to prove.",
  },
  {
    key: "job-seekers",
    tab: "Job seekers",
    heading: "For job seekers:",
    meta: ["Members of", "Technical staff"],
    title: "03 / Join the lab",
    tag: { label: "Hiring", variant: "solid" },
    lines: ["Formal methods · binary verification", "Theorem provers · Rust + Lean 4"],
    figure: <JobSeekersFigure className="block size-full" />,
    body: "We are hiring formal methods researchers, binary verification engineers, theorem-prover architects, and distributed storage/compute systems engineers in Rust and Lean 4.",
  },
];

/** Full-width ink CTA at the foot of the card (Figma "Button · …"). */
const ctaClass =
  "group/cta flex w-full items-center justify-center gap-3 bg-ink px-5 py-[13px] text-center font-mono text-[15px] leading-[18px] font-medium tracking-[0.02em] text-white uppercase transition-colors duration-250 ease-(--ease-fade) hover:bg-ink-brown max-md:text-[13px]";

type PathwayCardProps = { className?: string; "data-reveal"?: string; style?: CSSProperties };

export function PathwayCard({ className, ...rest }: PathwayCardProps) {
  const { active, setActive } = usePathway();
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();

  const select = (i: number) => {
    const next = (i + PATHWAYS.length) % PATHWAYS.length;
    setActive(next);
    const tab = tabsRef.current[next];
    tab?.focus();
    tab?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: PATHWAYS.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key]);
    }
  };

  return (
    <div {...rest} className={cn("relative bg-paper", className)}>
      {/* ── Tabs ─────────────────────────────────────────────── */}
      <div
        role="tablist"
        aria-label="Ways to get involved"
        onKeyDown={onKeyDown}
        className="flex overflow-x-auto bg-ink [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PATHWAYS.map((p, i) => {
          const selected = i === active;
          return (
            <button
              key={p.key}
              ref={(el) => {
                tabsRef.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${p.key}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${p.key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "flex shrink-0 items-center border-r border-white/15 px-[18px] py-2.5 font-mono text-[12px] leading-[14px] font-medium tracking-[0.02em] whitespace-nowrap uppercase transition-colors duration-250 ease-(--ease-fade) max-md:min-h-11",
                "focus-visible:-outline-offset-2 focus-visible:outline-lime",
                selected ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white",
              )}
            >
              {p.tab}
            </button>
          );
        })}
      </div>

      {/* ── Panels ───────────────────────────────────────────── */}
      {PATHWAYS.map((p, i) => (
        <div
          key={p.key}
          role="tabpanel"
          id={`${baseId}-panel-${p.key}`}
          aria-labelledby={`${baseId}-tab-${p.key}`}
          hidden={i !== active}
          tabIndex={0}
          className="ar-panel focus-visible:-outline-offset-2"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-ink p-5 max-sm:flex-col max-sm:gap-2 font-mono text-[14px] leading-[17px] font-medium text-ink uppercase">
            <h3 className="tracking-[0.02em]">{p.heading}</h3>
            <p className="flex flex-col gap-1 tracking-[0.04em] sm:items-end sm:text-right">
              <span>{p.meta[0]}</span>
              <span>{p.meta[1]}</span>
            </p>
          </div>

          {/* Item */}
          <div className="flex items-start gap-4 border-b border-ink p-5 md:gap-5">
            <div className="size-[88px] shrink-0 overflow-clip bg-node-cream md:size-[110px]" data-draw style={{ "--dur": "1s" } as CSSProperties}>
              {p.figure}
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-3.5 pt-1 md:pt-2.5">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <p className="font-mono text-[16px] leading-[19px] font-medium tracking-[0.02em] text-ink uppercase">
                  {p.title}
                </p>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 px-2 py-[5px] font-mono text-[11px] leading-3 font-medium tracking-[0.02em] uppercase lg:text-[10px]",
                    p.tag.variant === "solid" ? "bg-ink text-white" : "border border-ink text-ink",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn("size-1.5 shrink-0", p.tag.variant === "solid" ? "bg-white" : "bg-periwinkle")}
                  />
                  {p.tag.label}
                </span>
              </div>
              <p className="flex flex-col gap-1 font-mono text-[12px] leading-[14px] font-medium tracking-[0.02em] text-ink uppercase">
                <span>{p.lines[0]}</span>
                <span>{p.lines[1]}</span>
              </p>
            </div>
          </div>

          {p.key === "researchers" ? (
            <ResearchersForm body={p.body} />
          ) : (
            <>
              <div className="p-5">
                <p className="text-small text-ink">{p.body}</p>
              </div>
              {p.key === "collaborators" ? (
                <a data-scramble href="mailto:founders@autoresearch.inc" className={ctaClass}>
                  <ScrambleText>Email founders@autoresearch.inc</ScrambleText>
                  <Arrow size={18} className="shrink-0 transition-transform duration-500 ease-(--ease-spring) group-hover/cta:translate-x-[3px]" />
                </a>
              ) : (
                /* TODO: careers URL not supplied yet. */
                <Link data-scramble href="#" className={ctaClass}>
                  <ScrambleText>See open technical roles</ScrambleText>
                  <Arrow size={18} className="shrink-0 transition-transform duration-500 ease-(--ease-spring) group-hover/cta:translate-x-[3px]" />
                </Link>
              )}
            </>
          )}
        </div>
      ))}
    </div>
  );
}

/** Researchers state: email sign-up (no backend wired yet). */
function ResearchersForm({ body }: { body: string }) {
  const inputId = useId();
  return (
    <form
      onSubmit={(e) => {
        // TODO: connect the research-notes mailing list endpoint.
        e.preventDefault();
      }}
    >
      <div className="flex flex-col gap-4 p-5">
        <p className="text-small text-ink">{body}</p>
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="w-full border border-ink bg-cream-line px-3.5 py-[13px] font-mono text-[13px] leading-4 tracking-[0.02em] text-ink placeholder:text-ink focus-visible:outline-offset-0"
        />
        <p className="font-mono text-[11px] leading-[13px] tracking-[0.02em] text-ink uppercase">
          A few emails a year · one-click unsubscribe
        </p>
      </div>
      <button data-scramble type="submit" className={ctaClass}>
        <ScrambleText>Get new research notes by email</ScrambleText>
        <Arrow size={18} className="shrink-0 transition-transform duration-500 ease-(--ease-spring) group-hover/cta:translate-x-[3px]" />
      </button>
    </form>
  );
}
