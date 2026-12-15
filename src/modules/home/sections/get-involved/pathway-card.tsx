"use client";

import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { ShuffleText } from "@/components/ui/shuffle-text";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/site";
import { usePathway } from "./pathway-context";
import {
  Arrow,
  CollaboratorsFigure,
  JobSeekersFigure,
  ResearchersFigure,
} from "./pathway-figures";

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
    lines: [
      "Bring us a hard verification target",
      "AI labs · academic groups · critical infra",
    ],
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
    lines: [
      "Formal methods · binary verification",
      "Theorem provers · Rust + Lean 4",
    ],
    figure: <JobSeekersFigure className="block size-full" />,
    body: "We are hiring formal methods researchers, binary verification engineers, theorem-prover architects, and distributed storage/compute systems engineers in Rust and Lean 4.",
  },
];

/** Full-width ink CTA at the foot of the card (Figma "Button · …"). */
const ctaClass =
  "group/cta flex w-full items-center justify-center gap-3 bg-ink px-5 py-[0.8125rem] text-center md:py-[1.0625rem] font-mono text-[0.9375rem] leading-[1.125rem] font-medium tracking-[0.02em] text-white uppercase max-md:text-[0.8125rem]";

type PathwayCardProps = {
  className?: string;
  "data-reveal"?: string;
  style?: CSSProperties;
};

export function PathwayCard({ className, ...rest }: PathwayCardProps) {
  const { active, setActive } = usePathway();
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const panelsRef = useRef<Array<HTMLDivElement | null>>([]);
  const shown = useRef(active);

  // A newly shown panel replays its entrance and redraws its figure.
  useEffect(() => {
    if (shown.current === active) return;
    shown.current = active;
    panelsRef.current[active]?.getAnimations({ subtree: true }).forEach((a) => {
      a.cancel();
      a.play();
    });
  }, [active]);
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
                // [mobile] Below 640 the three tabs share the width (the third one was cut off mid-word,
                // and nothing said the strip scrolled); it still scrolls on very narrow screens.
                "flex shrink-0 items-center border-r border-white/15 px-[1.125rem] py-2.5 font-mono text-[0.75rem] leading-[0.875rem] font-medium tracking-[0.02em] whitespace-nowrap uppercase transition-colors duration-250 ease-(--ease-fade) max-md:min-h-11 max-sm:flex-1 max-sm:justify-center max-sm:px-2 max-sm:text-[0.6875rem] max-sm:last:border-r-0",
                "focus-visible:-outline-offset-2 focus-visible:outline-lime",
                selected
                  ? "bg-white/10 text-white"
                  : "text-white/70 hover:bg-white/5 hover:text-white",
              )}
            >
              {p.tab}
            </button>
          );
        })}
      </div>

      {/* ── Panels ───────────────────────────────────────────── */}
      {/* All three share one grid cell, so the card is always as tall as the
          tallest (Researchers) and doesn't jump between tabs; the inactive ones
          are invisible and inert. Shorter panels keep their CTA at the foot. */}
      <div className="grid">
        {PATHWAYS.map((p, i) => (
          <div
            key={p.key}
            ref={(el) => {
              panelsRef.current[i] = el;
            }}
            role="tabpanel"
            id={`${baseId}-panel-${p.key}`}
            aria-labelledby={`${baseId}-tab-${p.key}`}
            aria-hidden={i !== active}
            inert={i !== active}
            tabIndex={i === active ? 0 : -1}
            className={cn(
              "flex flex-col [grid-area:1/1] focus-visible:-outline-offset-2",
              i === active ? "ar-panel" : "invisible",
            )}
          >
            {/* [space] Header, item and body get 24 / 32px insets (were 20 all round) so the card
                breathes; the body text gets its own gap above the field. */}
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-ink px-5 py-5 md:px-8 md:py-6 max-sm:flex-col max-sm:gap-2 font-mono text-[0.875rem] leading-[1.0625rem] font-medium text-ink uppercase">
              <h3 className="tracking-[0.02em]">{p.heading}</h3>
              <p className="flex flex-col gap-1 tracking-[0.04em] text-ink-subtle sm:items-end sm:text-right">
                <span>{p.meta[0]}</span>
                <span>{p.meta[1]}</span>
              </p>
            </div>

            {/* Item */}
            {/* [hover] the thumbnail's hatching deepens under the pointer (motion.css) */}
            <div className="flex items-start gap-4 border-b border-ink p-5 md:gap-7 md:p-8" data-hover-host="pathway">
              <div
                className="size-[88px] shrink-0 overflow-clip bg-node-cream md:size-[110px]"
                data-draw
                style={{ "--dur": "1s" } as CSSProperties}
              >
                {p.figure}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-4 pt-1 md:pt-2.5">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <p className="font-mono text-[1rem] leading-[1.1875rem] font-medium tracking-[0.02em] text-ink uppercase">
                    {p.title}
                  </p>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 px-2 py-[0.3125rem] font-mono text-[0.6875rem] leading-3 font-medium tracking-[0.02em] uppercase lg:text-[0.625rem]",
                      p.tag.variant === "solid"
                        ? "bg-ink text-white"
                        : "border border-ink text-ink",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "size-1.5 shrink-0",
                        p.tag.variant === "solid"
                          ? "bg-white"
                          : "bg-periwinkle",
                      )}
                    />
                    {p.tag.label}
                  </span>
                </div>
                <p className="flex flex-col gap-1 font-mono text-[0.75rem] leading-[0.875rem] font-medium tracking-[0.02em] text-ink-subtle uppercase">
                  <span>{p.lines[0]}</span>
                  <span>{p.lines[1]}</span>
                </p>
              </div>
            </div>

            {p.key === "researchers" ? (
              <ResearchersForm body={p.body} />
            ) : (
              <>
                <div className="flex-1 p-5 md:px-8 md:pt-7 md:pb-10">
                  <p className="text-small max-w-[30rem] text-ink-muted">{p.body}</p>
                </div>
                {p.key === "collaborators" ? (
                  <a
                    data-shuffle
                    href={siteConfig.links.email}
                    className={ctaClass}
                  >
                    <ShuffleText>Email founders@autoresearch.inc</ShuffleText>
                    <Arrow
                      size={18}
                      className="shrink-0 transition-transform duration-500 ease-(--ease-spring) group-hover/cta:translate-x-[3px]"
                    />
                  </a>
                ) : (
                  <Link data-shuffle href={siteConfig.links.careers} className={ctaClass}>
                    <ShuffleText>See open technical roles</ShuffleText>
                    <Arrow
                      size={18}
                      className="shrink-0 transition-transform duration-500 ease-(--ease-spring) group-hover/cta:translate-x-[3px]"
                    />
                  </Link>
                )}
              </>
            )}
          </div>
        ))}
      </div>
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
      className="flex flex-1 flex-col"
    >
      <div className="flex flex-1 flex-col gap-4 p-5 md:px-8 md:pt-7 md:pb-8">
        <p className="text-small mb-2 max-w-[30rem] text-ink-muted">{body}</p>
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
          className="w-full border border-ink bg-cream-line px-3.5 py-[0.8125rem] font-mono text-[0.8125rem] leading-4 tracking-[0.02em] text-ink placeholder:text-ink-subtle focus-visible:outline-offset-0"
        />
        <p className="font-mono text-[0.6875rem] leading-[0.8125rem] tracking-[0.02em] text-ink-subtle uppercase">
          A few emails a year · one-click unsubscribe
        </p>
      </div>
      <button data-shuffle type="submit" className={ctaClass}>
        <ShuffleText>Get new research notes by email</ShuffleText>
        <Arrow
          size={18}
          className="shrink-0 transition-transform duration-500 ease-(--ease-spring) group-hover/cta:translate-x-[3px]"
        />
      </button>
    </form>
  );
}
