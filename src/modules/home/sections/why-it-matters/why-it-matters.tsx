import type { CSSProperties, ReactNode } from "react";
import { Section } from "@/components/layout/section";
import { CloudField } from "@/components/ui/cloud";
import { RunningHead } from "@/components/ui/running-head";
import { cn } from "@/lib/cn";
import { reveal } from "@/lib/motion";
import { ChartsFigure } from "./charts-figure";
import { DAG_AT, ProofDagFigure } from "./proof-dag-figure";
import { SquareFigure } from "./square-figure";

/*
 * Figma "A2 · Why it matters" (3245:387, v2) · 1440 × 1120.
 * Header row (H2 + lead) and three barrier columns in flow layout.
 * Each column = a 352 × 304 figure tile (labels are HTML, placed in % of
 * the tile) + h3 + body (no captions in v2). From 1024px up the columns are
 * staggered 96px; below that they lose the offset (2-up on tablet,
 * stacked on phones). From 1440px the lead lines up with the third column
 * (Figma x 833 in the 1200 head, 17px past the content edge at 1440).
 */

const TILE_W = 352;
const TILE_H = 304;
/** "Stepped mask" of the cloud tile: 288 × 304 + 64 × 240 (top-right corner cut). */
const STEPPED_MASK =
  "polygon(0 0, 81.818% 0, 81.818% 21.053%, 100% 21.053%, 100% 100%, 0 100%)";

type Label = {
  text: string;
  /** Figma x / y / width inside the 352 × 304 tile. */
  x: number;
  y: number;
  w: number;
  /**
   * Labels near the right edge anchor by their right side, labels inside a
   * node box by their centre, so they stay put when the tile shrinks.
   */
  anchor?: "right" | "center";
  /** [hover] Atlas: the chart this label belongs to; it moves with that chart under the pointer. */
  group?: "u1" | "u2";
  /** [hover] DAG: a node hash and its tier (0 root, 1, 2); re-rolled by DagHashes while hovered. */
  hash?: 0 | 1 | 2;
  className?: string;
  /** Staged figures only: when this label fades in (ms after the tile's delay). */
  at?: number;
};

function TileLabels({
  labels,
  className,
}: {
  labels: Label[];
  className?: string;
}) {
  // Staged labels time themselves; the rest fade in together after the lines.
  const staged = labels.some((l) => l.at !== undefined);
  return (
    <div
      data-draw-after={staged ? undefined : true}
      className="absolute inset-0"
    >
      {labels.map((l) => {
        const style = { top: `${(l.y / TILE_H) * 100}%` } as CSSProperties &
          Record<"--at", string>;
        if (l.at !== undefined) style["--at"] = `${l.at}ms`;
        if (l.anchor === "right")
          style.right = `${((TILE_W - l.x - l.w) / TILE_W) * 100}%`;
        else if (l.anchor === "center") {
          style.left = `${((l.x + l.w / 2) / TILE_W) * 100}%`;
          style.transform = "translateX(-50%)";
        } else style.left = `${(l.x / TILE_W) * 100}%`;
        return (
          <span
            key={l.text}
            className={cn(
              "absolute text-micro whitespace-nowrap",
              l.at !== undefined && "ar-staged",
              className,
              l.className,
            )}
            style={style}
            data-label-group={l.group}
            data-hash={l.hash}
          >
            {l.text}
          </span>
        );
      })}
    </div>
  );
}

const chartLabels: Label[] = [
  { text: "Chart U1", x: 40, y: 40, w: 57, group: "u1" },
  { text: "Overlap", x: 228, y: 78, w: 50, anchor: "right" },
  { text: "specs agree here", x: 228, y: 92, w: 114, anchor: "right" },
  { text: "Module A", x: 56, y: 122, w: 57, group: "u1" },
  { text: "Module C", x: 232, y: 214, w: 57, anchor: "right", group: "u2" },
  { text: "Chart U2", x: 256, y: 250, w: 57, anchor: "right", group: "u2" },
];

const squareLabels: Label[] = [
  { text: "Source", x: 48, y: 40, w: 43, className: "text-white/80" },
  {
    text: "x86-64 ELF bytes",
    x: 190,
    y: 40,
    w: 114,
    anchor: "right",
    className: "text-white/90",
  },
  { text: "Compiler", x: 150, y: 86, w: 57, className: "text-white/80" },
  { text: "Outside the", x: 138, y: 136, w: 78, className: "text-white/80" },
  { text: "trusted base", x: 138, y: 150, w: 85, className: "text-white/80" },
  {
    text: "Lift",
    x: 300,
    y: 142,
    w: 29,
    anchor: "right",
    className: "text-white/80",
  },
  { text: "Matches", x: 154, y: 200, w: 50, className: "text-white/80" },
  {
    text: "Behavioral spec",
    x: 48,
    y: 248,
    w: 107,
    className: "text-white/90",
  },
  {
    text: "SSA IR",
    x: 261,
    y: 248,
    w: 43,
    anchor: "right",
    className: "text-white/90",
  },
];

const dagLabels: Label[] = [
  {
    text: "#a91f",
    hash: 0,
    x: 160,
    y: 50,
    w: 36,
    anchor: "center",
    at: DAG_AT.root + 150,
  },
  {
    text: "#3c07",
    hash: 1,
    x: 84,
    y: 130,
    w: 36,
    anchor: "center",
    at: DAG_AT.tier2 + 150,
  },
  {
    text: "#e5b2",
    hash: 1,
    x: 236,
    y: 130,
    w: 36,
    anchor: "center",
    at: DAG_AT.tier2 + 230,
  },
  {
    text: "#77d0",
    hash: 2,
    x: 28,
    y: 210,
    w: 36,
    anchor: "center",
    at: DAG_AT.tier3 + 150,
  },
  {
    text: "#0f4a",
    hash: 2,
    x: 160,
    y: 210,
    w: 36,
    anchor: "center",
    className: "text-white",
    at: DAG_AT.tier3 + 230,
  },
  {
    text: "#c218",
    hash: 2,
    x: 292,
    y: 210,
    w: 36,
    anchor: "center",
    at: DAG_AT.tier3 + 310,
  },
  { text: "Lean 4", x: 16, y: 238, w: 43, at: DAG_AT.legend },
  { text: "HOL", x: 148, y: 238, w: 21, at: DAG_AT.legend + 80 },
  { text: "Verified once", x: 148, y: 252, w: 93, at: DAG_AT.legend + 80 },
  {
    text: "Binary",
    x: 280,
    y: 238,
    w: 43,
    anchor: "right",
    at: DAG_AT.legend + 160,
  },
];

type Barrier = {
  n: string;
  title: string;
  /** Index tag, e.g. SPEC in "[01 / SPEC]". */
  tag: string;
  body: string;
  figureLabel: string;
  tile: ReactNode;
  /** Stagger from 1024px up (Figma: 0 / 96 / 192). */
  offset: string;
  /** Title → body gap (Figma: 14 in column 1, 12 in columns 2 and 3). */
  textGap: string;
};

/** Scroll drift per column (px at the viewport's bottom → 0 at its top). */
const DRIFT = [60, 160, 260];

const barriers: Barrier[] = [
  {
    n: "01",
    tag: "SPEC",
    title: "No one has a complete spec",
    body: "Classic verification needs one complete specification before you can prove anything. Real software is thousands of libraries with moving requirements. We build compositional specs grounded in institution theory: partial specs that fit together across modules, like overlapping charts in an atlas.",
    figureLabel:
      "Two overlapping charts, U1 and U2, linking module A to module C through the region where the specs agree",
    offset: "lg:mt-0",
    textGap: "gap-3.5",
    tile: (
      <>
        <CloudField
          width={TILE_W}
          height={TILE_H}
          rows={1}
          fill
          offset={[200, 150]}
          className="absolute inset-0 opacity-75"
          style={{ clipPath: STEPPED_MASK }}
        />
        <ChartsFigure className="absolute inset-0 block h-full w-full" />
        <TileLabels labels={chartLabels} className="text-ink" />
      </>
    ),
  },
  {
    n: "02",
    tag: "COMPILER",
    title: "Compilers and binaries break source assumptions",
    body: "Proving a simplified model of C or Rust still means trusting the compiler, linker, and toolchain. We verify compiled x86-64 ELF and WebAssembly binaries directly, lifting machine code into SSA IR, so the theorem covers the exact bytes that run.",
    figureLabel:
      "Commutative square: source compiles to x86-64 ELF bytes outside the trusted base; the bytes are lifted to SSA IR, which matches the behavioral spec",
    offset: "lg:mt-24",
    textGap: "gap-3",
    tile: (
      <>
        <div className="absolute inset-0 bg-ink" />
        <SquareFigure className="absolute inset-0 block h-full w-full" />
        <TileLabels labels={squareLabels} />
      </>
    ),
  },
  {
    n: "03",
    tag: "REUSE",
    title: "Every verification project starts from zero",
    body: "A proof in Lean, Coq/Rocq, Isabelle, or HOL stays trapped in one repo and breaks when a dependency changes. We are building category.wiki, a content-addressed home for specs and proofs, so a library is verified once and composed everywhere.",
    figureLabel:
      "Proof DAG of content-addressed nodes; Lean 4, HOL and binary proofs share one node that is verified once",
    offset: "lg:mt-48",
    textGap: "gap-3",
    tile: (
      <>
        <div className="absolute inset-0 bg-lavender" />
        <ProofDagFigure className="absolute inset-0 block h-full w-full" />
        <TileLabels labels={dagLabels} className="text-ink" />
      </>
    ),
  },
];

export function WhyItMatters() {
  return (
    <Section id="why-it-matters" labelledBy="why-it-matters-title">
      <div className="content pt-(--section-pad) pb-14 lg:pb-[3.6875rem]">
        <RunningHead className="text-ink-subtle" {...reveal("fade")}>
          Autoresearch / why it matters / 001
        </RunningHead>

        {/* ── Header row ─────────────────────────────────────── */}
        {/* From 1024px the row keeps Figma's height (162 = lead top 12 + 150) and the
            lead hangs from its top: one card wide, it wraps a line longer than in
            Figma, and that line sits beside the third card's stagger instead of
            pushing the cards down. */}
        {/* [align] The lead now sits on the heading's last baseline (items-end, mb-1); the 162px
            stays as the row's minimum so the cards keep their place. */}
        <div className="mt-[1.625rem] lg:min-h-[162px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2
              id="why-it-matters-title"
              className="text-headline-l max-w-[40rem] text-ink"
              {...reveal("rise", 80)}
            >
              Why verification breaks at real software scale.
            </h2>
            <p
              className="text-lead max-w-[24rem] text-ink-muted lg:mb-[0.15625rem] xl:mb-1 lg:w-[29.3333%] lg:max-w-none lg:shrink-0"
              {...reveal("rise", 160)}
            >
              AI now writes code and finds exploits faster than people can read
              or patch them. When plausible code is cheap, proving what is true
              becomes the bottleneck.
            </p>
          </div>
        </div>

        {/* ── Barrier columns ────────────────────────────────── */}
        <ol className="mt-12 grid grid-cols-1 gap-y-14 md:grid-cols-2 md:gap-x-[6%] lg:mt-9 lg:grid-cols-[repeat(3,29.3333%)] lg:items-start lg:gap-x-[6%]">
          {barriers.map((b, i) => (
            <li
              key={b.n}
              className={cn(
                "group/barrier max-w-[30rem] md:max-w-none",
                b.offset,
              )}
              {...reveal("rise", i * 120)}
              data-hover-host="tile"
            >
              {/* Drifts up into place as it scrolls (ScrollDrift): 60 / 160 / 260px, keeping the stagger. */}
              <div
                className="flex flex-col will-change-transform"
                data-drift={DRIFT[i]}
              >
                <div
                  className="relative aspect-[352/304] w-full"
                  role="img"
                  aria-label={`Figure: ${b.figureLabel}`}
                  data-draw
                  style={{ "--rd": `${250 + i * 120}ms` } as CSSProperties}
                >
                  <div aria-hidden className="contents">
                    {b.tile}
                  </div>
                </div>
                <div className={cn("mt-8 flex flex-col", b.textGap)}>
                  <h3 className="text-headline-s text-ink">
                    <span className="sr-only">Barrier {b.n}: </span>
                    {b.title}
                  </h3>
                  <p className="text-body text-ink-muted">{b.body}</p>
                  {/* [index] Below 1024 the columns stack, so each point carries its own index tag
                      (the index list after the columns read as stray there) */}
                  <p className="mt-1 text-micro text-ink-subtle lg:hidden">
                    [{b.n} / {b.tag}]
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        {/* ── Index (from 1024; below that each point carries its tag) ── */}
        <ul
          aria-hidden
          className="mt-1 hidden flex-col gap-[3px] text-micro text-ink-subtle lg:flex"
          {...reveal("fade")}
        >
          {barriers.map((b) => (
            <li key={b.n}>
              [{b.n} / {b.tag}]
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
