import type { CSSProperties } from "react";
import { Section } from "@/components/layout/section";
import { CloudField } from "@/components/ui/cloud";
import { Heading } from "@/components/ui/heading";
import { RunningHead } from "@/components/ui/running-head";
import { cn } from "@/lib/cn";
import { colEnd, colStart, span } from "@/lib/grid";
import { reveal } from "@/lib/motion";
import { SpineLines } from "./proof-spine-data";
import { LegendIcon, SpineGlyph, type SpinePieceName } from "./spine-glyph";
import { StepBlock } from "./step-block";
import { ElfBytes } from "./elf-bytes";
import { limitsText, limitsTitle, steps } from "./steps";

/*
 * Figma "A3 · How it works" (v2 3245:476, was 3114:4121) · 1440 × 1774.
 *
 * ≥1024px: the desktop composition. Everything sits in one 1774px-tall band (the spine
 * figure itself is 1808 tall and is clipped by the section).
 * Horizontal positions are % of the 1440 frame (the hero technique); vertical
 * positions stay in Figma px, so the text blocks keep the room they need as
 * the frame narrows. The spine's connector lines stretch horizontally with the
 * frame; its boxes, nodes and marks are rigid glyphs anchored on the lines.
 *
 * <1024px (derived, no design): header → steps 01–04 stacked along a simple
 * vertical spine with numbered nodes; steps 03–04 sit in the ink panel with
 * "Trusted tiny kernel."; then the limits box.
 */

const W = 1440;
const x = (px: number) => `${(px / W) * 100}%`;
/** Left edge for a 1:1 glyph whose Figma anchor `ax` must stay on the stretched line. */
const at = (ax: number, left: number) => `calc(${x(ax)} - ${(ax - left).toFixed(2)}px)`;
const BLEED = "min(0px, calc((100% - 100vw) / 2))";

const [s1, s2, s3, s4] = steps;

/** Ink panel dot grid (Figma AR/Panel · Ink dot-grid): ~1.5px dots, 13.85px pitch, first dot at (12.7, 15.5). */
const inkDots: CSSProperties = {
  backgroundImage: "radial-gradient(circle, rgb(37 38 43) 0.75px, transparent 1.25px)",
  backgroundSize: "13.85px 13.85px",
  backgroundPosition: "5.8px 8.6px",
};

const microInk = "text-micro text-ink-subtle whitespace-nowrap";

/** Spine glyphs reveal at the height the scroll-drawn line has reached (see .ar-spine-scroll). */
const SPINE_LINE = 30;

/**
 * [motion] Props for a spine callout that waits for the scroll-drawn line: it reveals when it
 * reaches the line's height (SPINE_LINE), `ms` after. `steps` sets the typed wipe's character count.
 */
function atLine(kind: "type" | "fade", ms: number, style?: CSSProperties, steps?: number) {
  const r = reveal(kind, ms, SPINE_LINE);
  return {
    "data-reveal": r["data-reveal"],
    "data-reveal-line": r["data-reveal-line"],
    style: { ...style, ...r.style, ...(steps && { "--steps": steps }) } as CSSProperties,
  };
}

type RevealProps = ReturnType<typeof atLine>;

/**
 * [draw] Props for a spine figure that draws in (strokes along their length, fills fade after)
 * when it reaches the scroll-drawn line, `ms` after. Was: scaled in ("pop").
 * `line: false` draws it at the usual reveal line instead (the stacked layout has no scroll-drawn line).
 */
function drawAt(ms = 0, dur = 700, line: number | false = SPINE_LINE) {
  return {
    "data-draw": "",
    ...(line !== false && { "data-reveal-line": String(line) }),
    style: { "--rd": `${ms}ms`, "--dur": `${dur}ms` } as CSSProperties,
  };
}

type DrawProps = ReturnType<typeof drawAt>;

/**
 * [draw] A horizontal branch off the spine (Figma x1 → x2 at y, in 1440-frame units), drawn left to
 * right once it reaches the scroll-drawn line. It stretches with the frame like `SpineLines`;
 * only x is scaled, so the 1px stroke keeps its width.
 */
function SpineBranch({ x1, x2, y, stroke, opacity, ms = 0, dur }: { x1: number; x2: number; y: number; stroke: string; opacity: number; ms?: number; dur: number }) {
  const draw = drawAt(ms, dur);
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${x2 - x1} 1`}
      preserveAspectRatio="none"
      fill="none"
      className="absolute h-px overflow-visible"
      {...draw}
      style={{ ...draw.style, left: x(x1), width: `calc(${x(x2)} - ${x(x1)})`, top: y - 0.5 }}
    >
      <path d={`M0 0.5H${x2 - x1}`} stroke={stroke} strokeOpacity={opacity} pathLength={1} />
    </svg>
  );
}

function Glyph({ name, ax, top, left }: { name: SpinePieceName; ax: number; top: number; left: number }) {
  const draw = drawAt();
  return <SpineGlyph
      name={name}
      className="pointer-events-auto absolute"
      {...draw}
      data-hover-host={name.startsWith("reject") ? "reject" : "bracket"}
      style={{ ...draw.style, left: at(ax, left), top }} />;
}

/** A node square on the spine with its number centred in it. */
function SpineNode({
  name,
  n,
  className,
  style,
  numberClassName,
  draw,
}: {
  name: "node01" | "node02" | "node03" | "node04";
  n: string;
  className?: string;
  style?: CSSProperties;
  numberClassName?: string;
  draw: DrawProps;
}) {
  return (
    <span className={cn("pointer-events-auto grid place-items-center", className)} {...draw} style={{ ...draw.style, ...style }} data-hover-host="node">
      <SpineGlyph name={name} className="col-start-1 row-start-1" />
      {/* [draw] the number fades in once the square is drawn (`.ar-staged`) */}
      <span data-node-n className={cn("ar-staged col-start-1 row-start-1 text-micro [--at:450ms]", numberClassName)}>{n}</span>
    </span>
  );
}

function ElfBox({ className, style, revealProps }: { className?: string; style?: CSSProperties; revealProps?: RevealProps }) {
  return (
    // [hover] pointer-events-auto: on desktop it sits in the spine layer, which ignores the pointer,
    // so the bytes never re-rolled there. Under the pointer the box also takes the indigo accent.
    <div
      className={cn("group/elf pointer-events-auto flex flex-col items-center gap-[7px]", className)}
      {...revealProps}
      style={{ ...style, ...revealProps?.style }}
    >
      <p className="text-micro whitespace-nowrap text-ink-subtle transition-colors duration-300 group-hover/elf:text-[#3E4989]">
        x86-64 ELF · header bytes
      </p>
      <ElfBytes className="flex h-[76px] w-[200px] cursor-default flex-col gap-1 border border-ink bg-node-cream pt-2.5 pl-[9px] transition-colors duration-300 group-hover/elf:border-[#3E4989]" />
    </div>
  );
}

/** Entry → Loop → Exit control-flow sketch with its three labels (1:1 Figma size, 137 × 153). */
function EntryLoopExit({ className, style, drawProps }: { className?: string; style?: CSSProperties; drawProps: DrawProps }) {
  return (
    <div className={cn("pointer-events-auto relative h-[153px] w-[140px]", className)} {...drawProps} style={{ ...drawProps.style, ...style }} data-hover-host="model">
      {/* glyph box starts at Figma (975.5, 401.5); labels relative to it.
          [draw] Each label fades in as its box is drawn (timings in spine-glyph DRAW_ORDER). */}
      <SpineGlyph name="entryLoopExit" className="absolute top-[15.5px] left-0" />
      <span className={cn(microInk, "ar-staged absolute top-0 left-[0.5px] [--at:200ms]")}>Entry</span>
      <span className={cn(microInk, "ar-staged absolute top-[140px] left-[0.5px] [--at:650ms]")}>Loop</span>
      <span className={cn(microInk, "ar-staged absolute top-[140px] left-[110.5px] [--at:950ms]")}>Exit</span>
    </div>
  );
}

const legend = [
  { kind: "candidate", label: "Candidate proof · untrusted" },
  { kind: "checked", label: "Checked by the kernel" },
  { kind: "rejected", label: "Rejected" },
] as const;

function Legend({ className, style, revealProps }: { className?: string; style?: CSSProperties; revealProps?: RevealProps }) {
  return (
    <ul className={cn("flex flex-col gap-[7px]", className)} {...revealProps} style={{ ...style, ...revealProps?.style }}>
      {legend.map((item) => (
        <li key={item.kind} className="flex items-center gap-3">
          <LegendIcon kind={item.kind} />
          <span className="text-micro text-ink-subtle">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

function Limits({ className, style, drift }: { className?: string; style?: CSSProperties; drift?: number }) {
  return (
    <aside
      aria-label={limitsTitle}
      data-drift={drift}
      className={cn("flex flex-col gap-2 bg-lavender px-7 py-6 text-ink", className)}
      style={style}
    >
      <p className="text-label">{limitsTitle}</p>
      <p className="text-body text-ink-muted">{limitsText}</p>
    </aside>
  );
}

const diagramLabel =
  "Proof spine: the compiled binary's ELF header bytes are lifted into a model (entry, loop, exit), AI agents search for candidate proofs, and only the proofs checked by the kernel cross the trust boundary to become a machine-checked theorem.";

/* [grid] Step blocks: two columns wide from 1280 (columns 1–2 and 5–6, so the right-hand
   steps start where the section lead does); three columns wide at 1024–1279 (1–3 and 4–6),
   where two would be too narrow for the text. */
const stepCol = "left-(--l) w-(--w) xl:left-(--l-xl) xl:w-(--w-xl)";
const stepLeft = { "--l": colStart(1), "--w": span(3), "--l-xl": colStart(1), "--w-xl": span(2) } as CSSProperties;
const stepRight = { "--l": colStart(4), "--w": span(3), "--l-xl": colStart(5), "--w-xl": span(2) } as CSSProperties;

export function HowItWorks() {
  return (
    <Section id="how-it-works" labelledBy="how-it-works-title">
      {/* Header · in flow below 1024px, over the band from 1024px */}
      <div className="content relative z-10 flex flex-col gap-6 pt-(--section-pad) pb-12 md:gap-8 lg:absolute lg:inset-x-0 lg:top-0 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pt-[72px] lg:pb-0">
        <div className="flex min-w-0 flex-col gap-6 md:gap-8 lg:gap-[26px]">
          <RunningHead className="text-ink-subtle" {...reveal("fade")}>Autoresearch / how it works / 002</RunningHead>
          <Heading id="how-it-works-title" size="l" className="text-ink lg:max-w-[640px]" {...reveal("rise", 80)}>
            Untrusted AI search.
          </Heading>
        </div>
        {/* [align] The lead sits on the heading's last baseline (row items-end; lead mb = the gap between their descents: 4px at Headline L 56, 2.5px at 44). Was: hung from the top at a fixed offset, so it floated mid-heading. */}
        <p className="text-lead max-w-[520px] text-ink-muted lg:mb-[0.15625rem] xl:mb-1 lg:w-[29.3333%] lg:max-w-none lg:shrink-0" {...reveal("rise", 160)}>
          We separate finding a proof (hard, creative, parallelizable) from checking a proof (fast, deterministic,
          mathematically airtight).
        </p>
      </div>

      {/* ═════════ ≥1024px · desktop composition (from design) ═════════ */}
      <div className="frame hidden h-[1774px] lg:block">
        {/* Ink panel · stepped (3114:4125): three rectangles, bleeding at both frame edges */}
        {/* [grid] Step edges on grid lines: top steps at column 2's left and column 5's right edge, bottom step at column 4 */}
        <div aria-hidden className="absolute top-[876px] h-[778px] bg-ink" style={{ left: BLEED, right: `calc(100% - ${colStart(2)})` }} />
        <div aria-hidden className="absolute top-[940px] h-[714px] bg-ink" style={{ left: colStart(2), right: `calc(100% - ${colEnd(5)})` }} />
        <div aria-hidden className="absolute top-[1004px] h-[707px] bg-ink" style={{ left: colStart(4), right: BLEED }} />
        {/* AR/Panel · Ink dot-grid: one layer over the whole panel box; `lighten` shows the dots on ink only (paper is lighter) */}
        <div aria-hidden className="absolute top-[876px] h-[835px] mix-blend-lighten" style={{ left: BLEED, right: BLEED, ...inkDots }} />

        {/* Proof spine (3114:4132) */}
        <div role="img" aria-label={diagramLabel} className="pointer-events-none absolute inset-0">
          <SpineLines className="ar-spine-scroll absolute inset-x-0 top-0 h-[1808px] w-full" />
          <ElfBox className="absolute top-[216px] -translate-x-1/2" style={{ left: x(720) }} revealProps={atLine("fade", 0)} />
          <SpineNode name="node01" n="01" className="absolute top-[399.5px]" style={{ left: at(720, 704.5) }} draw={drawAt()} numberClassName="text-ink" />
          {/* [motion] Callouts wait for the line: the Lift line draws out to the model as its label types,
              then the model draws */}
          <SpineBranch x1={735} x2={976} y={415} stroke="#3E4989" opacity={0.85} ms={100} dur={600} />
          <span className={cn(microInk, "absolute top-[399px] -translate-x-1/2")} {...atLine("type", 120, { left: x(856.5) }, 4)}>
            Lift
          </span>
          <EntryLoopExit className="absolute top-[386px]" style={{ left: at(976, 975.5) }} drawProps={drawAt(500)} />
          <span
            className={cn(microInk, "absolute top-[552px] xl:top-[410px] xl:[--o:154px]")}
            {...atLine("type", 1300, { left: `calc(${x(976)} + var(--o, 0px))` }, 21)}
          >
            Lifted model · SSA IR
          </span>
          <SpineNode name="node02" n="02" className="absolute top-[684px]" style={{ left: at(720, 704) }} draw={drawAt()} numberClassName="text-ink" />
          <Legend className="absolute top-[780px]" style={{ left: colStart(1) }} revealProps={atLine("fade", 0)} />
          {/* [grid] Sits on the paper step above the panel, on the step's edge (column 2) */}
          <span className="absolute top-[922px] text-micro whitespace-nowrap text-ink-subtle" {...atLine("type", 120, { left: colStart(2) }, 14)}>
            Trust boundary
          </span>
          <Glyph name="rejectLeft" ax={636.8} left={631.8} top={985.05} />
          <Glyph name="rejectRight" ax={803.2} left={798.2} top={985.05} />
          <SpineNode name="node03" n="03" className="absolute top-[1072px]" style={{ left: at(720, 692) }} draw={drawAt()} numberClassName="text-ink" />
          <SpineBranch x1={737} x2={1320} y={1100} stroke="white" opacity={0.9} ms={250} dur={900} />
          <span className="absolute top-[1080px] text-micro whitespace-nowrap text-white/95" {...atLine("type", 700, { right: "var(--content-inset)" }, 23)}>
            Machine-checked theorem
          </span>
          <span className="absolute top-[1110px] text-micro whitespace-nowrap text-white/55" {...atLine("type", 950, { right: "var(--content-inset)" }, 25)}>
            Re-run locally in seconds
          </span>
          <SpineNode name="node04" n="04" className="absolute top-[1289px]" style={{ left: at(720, 704) }} draw={drawAt()} numberClassName="text-white" />
          <Glyph name="bracketLeft" ax={664} left={655} top={1479} />
          <Glyph name="bracketMid" ax={720} left={711} top={1479} />
          <Glyph name="bracketRight" ax={776} left={767} top={1479} />
        </div>

        <CloudField width={192} height={192} rows={[{ drift: 20 }, { drift: 10 }, { drift: 16 }]} offset={[300, 80]} className="plate-bleed absolute top-[1628px] right-0 w-[128px] [--bh:192px] [--bw:192px] min-[1440px]:top-[1564px] min-[1440px]:w-[192px]" />
        {/* [drift] 1280–1439 keeps the 1024 placement: at 1564 the plate sat on step 04's last row */}

        {/* Steps */}
        <StepBlock step={s1} tone="paper" idPrefix="d" className={cn("absolute top-[331px]", stepCol)} style={stepLeft} reveal={reveal()} />
        {/* [drift] No vertical drift on the steps: they align with the spine nodes (vertical drift is
            kept for the three-card rows, Why it matters and Team) */}
        <StepBlock step={s2} tone="paper" idPrefix="d" className={cn("absolute top-[591px]", stepCol)} style={stepRight} reveal={reveal()} />
        <div className="absolute top-[977px] w-[380px]" style={{ left: colStart(1) }}>
          <Heading as="p" size="l" className="text-white/95" {...reveal()}>
            Trusted tiny kernel.
          </Heading>
        </div>
        <StepBlock step={s3} tone="ink" idPrefix="d" className={cn("absolute top-[1147px]", stepCol)} style={stepLeft} reveal={reveal()} />
        <StepBlock step={s4} tone="ink" idPrefix="d" className={cn("absolute top-[1219px]", stepCol)} style={stepRight} reveal={reveal()} />

        <div className="absolute top-[1525px]" style={{ left: colStart(1), width: span(3) }} {...reveal("rise")}>
          {/* [parallax] The card floats across the panel edge, so it rises a little faster than the page */}
          <Limits drift={32} />
        </div>
      </div>

      {/* ═════════ <1024px · stacked (derived, no design) ═════════ */}
      <div className="lg:hidden">
        <ol className="content flex flex-col">
          <MobileStep node={<SpineNode draw={drawAt(0, 700, false)} name="node01" n="01" numberClassName="text-ink" />} tone="paper">
            <ElfBox className="mb-8 items-start" />
            <StepBlock step={s1} tone="paper" idPrefix="m" />
            <div className="mt-6 flex flex-wrap items-start gap-x-6 gap-y-3">
              <EntryLoopExit drawProps={drawAt(200, 700, false)} />
              <p className="pt-[29px] text-micro text-ink-subtle">Lift → Lifted model · SSA IR</p>
            </div>
          </MobileStep>
          <MobileStep node={<SpineNode draw={drawAt(0, 700, false)} name="node02" n="02" numberClassName="text-ink" />} tone="paper">
            <StepBlock step={s2} tone="paper" idPrefix="m" />
          </MobileStep>
        </ol>

        <div className="relative mt-10 bg-ink pt-12 pb-16 md:pt-16" style={inkDots}>
          <div className="content flex flex-col">
            <p className="text-micro text-white/55">Trust boundary</p>
            <Heading as="p" size="l" className="mt-4 mb-10 max-w-[380px] text-white/95">
              Trusted tiny kernel.
            </Heading>
            <ol className="flex flex-col">
              <MobileStep
                node={<SpineNode draw={drawAt(0, 700, false)} name="node03" n="03" numberClassName="text-ink" />}
                tone="ink"
              >
                <StepBlock step={s3} tone="ink" idPrefix="m" />
              </MobileStep>
              <MobileStep node={<SpineNode draw={drawAt(0, 700, false)} name="node04" n="04" numberClassName="text-white" />} tone="ink">
                <StepBlock step={s4} tone="ink" idPrefix="m" />
              </MobileStep>
            </ol>
            <Limits className="mt-4" />
          </div>
          <CloudField
            width={192}
            height={192}
            offset={[300, 80]}
            className="absolute right-0 -bottom-20 w-[128px] md:-bottom-36 md:w-[192px]"
          />
        </div>
        <div aria-hidden className="h-28 md:h-48" />
      </div>
    </Section>
  );
}

/** Stacked step with a numbered node and a vertical spine line down to the next step. */
function MobileStep({
  node,
  tone,
  children,
}: {
  node: React.ReactNode;
  tone: "paper" | "ink";
  children: React.ReactNode;
}) {
  return (
    <li className="relative grid grid-cols-[32px_minmax(0,1fr)] gap-x-5 pb-12 md:gap-x-8">
      <div className="relative flex justify-center">
        <span
          aria-hidden
          data-reveal="grow-y"
          className={cn(
            "absolute top-8 bottom-0 left-1/2 w-px -translate-x-1/2",
            tone === "ink" ? "bg-white/60" : "bg-[#3E4989]",
          )}
        />
        {/* [draw] the node square draws in (was: scaled in) */}
        <span className="relative">{node}</span>
      </div>
      <div data-reveal="rise">{children}</div>
    </li>
  );
}
