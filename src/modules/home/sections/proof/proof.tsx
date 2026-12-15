import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { CloudField } from "@/components/ui/cloud";
import { Heading } from "@/components/ui/heading";
import { Mark } from "@/components/ui/mark";
import { RunningHead } from "@/components/ui/running-head";
import { ShuffleText } from "@/components/ui/shuffle-text";
import { TextLink } from "@/components/ui/text-link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { reveal } from "@/lib/motion";
import codeHalftone from "./assets/code-halftone.png";

/*
 * Figma "A4 · Proof & artifacts" (v2: 3245:612) · 1440 × 1101.
 * Header (running head + H2 | lead), then the ink plate (Silmaril) beside the
 * "Shipped artifacts" list, then the route line into three "active research"
 * cards. Flow layout throughout; the clouds and the route line are decorative
 * and positioned against the blocks they belong to. The periwinkle "Code
 * block" tile (3317:3964) in the statement column is decorative: Figma's 2x
 * export of the riso halftone (darken) under live ghost code.
 * Below 1024px: plate and list stack, cards go 2-up (md) / stack (phone),
 * the dashed route line is dropped (the label and corner brackets stay).
 */

const shipped = [
  {
    status: "Shipped · real bugs found",
    title: "Spec bugs in Metamath & WebAssembly",
    body: "A logical inconsistency in Metamath's HOL.mm, spec errata across all three versions of the WebAssembly standard, and real bugs in the wasmi runtime.",
    link: { label: "Read technical writeups on the blog", href: siteConfig.links.blog },
    titleClassName: "max-w-[23.75rem] text-wrap", // plain wrap, as Figma: breaks after "&"
    bodyClassName: undefined,
  },
  {
    status: "Shipped · open source",
    title: "piloop: autoresearch orchestration",
    body: "Our MIT-licensed harness for automated research loops on any repo: coding agents try ideas, score every commit against measurable checks, and keep what wins.",
    link: { label: "Explore hiloopai/piloop on GitHub", href: siteConfig.links.piloop },
    titleClassName: undefined,
    bodyClassName: "max-w-[23.125rem]",
  },
] as const;

const research = [
  {
    title: "libsqlite3.so binary safety",
    body: "Working toward machine-checked prefix memory-safety proofs for compiled x86-64 libsqlite3.so, lifting real C binaries through ELF dynamic linking (.plt.got), SSA IR, and compositional contracts.",
  },
  {
    title: "category.wiki · targeting early 2027 beta",
    body: "“GitHub for formal knowledge”: a content-addressed repository (Merkle/Prolly trees) to find, check, and compose specs and proofs across proof assistants.",
  },
  {
    title: "Covalence",
    body: "A self-editing theorem-prover and multi-logic framework built directly for human + AI agent collaboration.",
  },
] as const;

const code = `theorem
for every input : bytes,
  run sha256sum.elf input
    = SHA-256 input`;

/** Ghost code in the "Code block" tile (as Figma renders 3317:3966; wraps at 176.8px). */
const ghostCode =
  "def research(question, budget):    findings = []    for step in range(budget):        hypothesis = propose(question, findings)        result = run(hypothesis, seeds=3)        if verify(result, baseline):";

function Status({ children, tone }: { children: React.ReactNode; tone: "ink" | "white" }) {
  return (
    <p className={cn("flex items-center gap-2 text-micro", tone === "white" ? "text-white/55" : "text-ink-subtle")}>
      <span aria-hidden className={cn("size-2 shrink-0", tone === "white" ? "bg-white" : "bg-ink")} />
      {children}
    </p>
  );
}

/** 30 × 30 corner bracket marking a research card on the route (stroke centred on the box edge).
 * [draw] It draws in with its card; [hover] its four corners open out a little when the card is hovered. */
function Bracket({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      overflow="visible"
      className={className}
      data-draw
      style={{ "--rd": "250ms", "--dur": "700ms" } as CSSProperties}
    >
      <path data-corner="tl" d="M0 8V0H8" stroke="#1A1B20" />
      <path data-corner="tr" d="M22 0H30V8" stroke="#1A1B20" />
      <path data-corner="br" d="M30 22V30H22" stroke="#1A1B20" />
      <path data-corner="bl" d="M8 30H0V22" stroke="#1A1B20" />
    </svg>
  );
}

function DashedRule({ className, vertical }: { className?: string; vertical?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute", vertical ? "ar-march-y w-px" : "ar-march h-px", className)}
      style={{
        backgroundImage: `linear-gradient(to ${vertical ? "bottom" : "right"}, rgb(26 27 32 / 0.7) 3px, transparent 3px)`,
        backgroundSize: vertical ? "1px 7px" : "7px 1px",
        backgroundPosition: vertical ? "0 5.5px" : "5.5px 0",
        backgroundRepeat: vertical ? "repeat-y" : "repeat-x",
      }}
    />
  );
}

function Plate() {
  return (
    <div className="relative flex flex-col" {...reveal()}>
      <article className="relative flex flex-col gap-9 bg-ink p-4 sm:max-md:p-6 md:flex-row md:p-9 lg:flex-col xl:flex-row">
        <div className="flex flex-col items-start gap-4 md:w-[calc((100%-36px)*0.4902)] md:shrink-0 lg:w-auto xl:w-[calc((100%-36px)*0.4902)]">
          <Status tone="white">Shipped · open source</Status>
          <h3 className="text-headline-m text-white/95">Silmaril &amp; a proved sha256sum binary</h3>
          <p className="text-small text-mist">
            Our MIT-licensed Lean 4 library for formalizing program behavior, compiler foundations, WebAssembly, and
            real binaries.
          </p>
          {/* [align] Side by side (md, xl), the button sits on the statement card's bottom edge (mt-auto in the stretched column); stacked (below md, lg) it follows the text */}
          <Link
            data-shuffle
            href={siteConfig.links.silmaril}
            className="group/button mt-6 md:mt-auto lg:mt-6 xl:mt-auto inline-flex items-center gap-3 bg-lime px-5 py-[0.9375rem] font-mono text-[0.75rem] leading-[0.875rem] tracking-[0.05em] text-ink uppercase sm:whitespace-nowrap transition-[translate] duration-250 ease-(--ease-out) active:translate-y-px active:duration-100 max-sm:w-full max-sm:justify-between"
          >
            <ShuffleText>Inspect Silmaril on GitHub</ShuffleText>
            <Mark tone="ink" />
          </Link>
        </div>

        <div className="flex min-w-0 flex-col gap-3.5 border border-white/20 bg-white/5 p-4 sm:p-[1.375rem] md:flex-1">
          <p className="text-micro text-white/55">Statement · plain-language form</p>
          <pre className="text-code overflow-x-auto text-white/92">
            <code>
              {code.split("\n").map((line, i) => (
                <span key={line} className="block w-fit [--steps:28]" {...reveal("type", 500 + i * 320)}>
                  {line}
                </span>
              ))}
            </code>
          </pre>
          <div
            aria-hidden
            className="pointer-events-none relative isolate h-[108px] w-[220px] max-w-full shrink-0 overflow-hidden bg-periwinkle select-none"
            {...reveal("wipe", 1800)}
          >
            <Image src={codeHalftone} alt="" sizes="220px" className="absolute inset-0 size-full object-cover mix-blend-darken" />
            <p className="absolute top-1.5 left-0 w-[176.8px] font-mono text-[9.6px] leading-[1.49] font-medium wrap-break-word whitespace-pre-wrap text-white uppercase opacity-27">
              {ghostCode}
            </p>
          </div>
          <p className="mt-[1.375rem] flex items-center gap-2 text-micro text-white/90" {...reveal("fade", 2200)}>
            <span aria-hidden className="size-1.5 shrink-0 bg-white" />
            Checked by the Lean 4 kernel
          </p>
          <p className="text-micro text-white/55">Lean 4 source: silmaril-lean</p>
        </div>
      </article>
      {/* Route · vertical rule from the plate's foot down to the first bracket
          (fills the rest of the grid row, then the route's 101px top padding). */}
      <span
        aria-hidden
        data-reveal="grow-y"
        className="relative ml-[14.4px] hidden w-[1.2px] flex-1 bg-ink after:absolute after:inset-x-0 after:top-full after:h-[101px] after:bg-ink lg:block"
      />
    </div>
  );
}

export function Proof() {
  return (
    <Section id="proof" labelledBy="proof-title">
      <div className="content pt-(--section-pad) pb-14 md:pb-16 lg:pb-[6.9375rem]">
        {/* ── Header ─────────────────────────────────────────── */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-[4.375rem]">
          <div className="flex min-w-0 flex-col gap-[1.625rem] lg:max-w-[47.5rem] lg:flex-1">
            <RunningHead className="text-ink-subtle" {...reveal("fade")}>Autoresearch / proof &amp; artifacts / 003</RunningHead>
            <Heading id="proof-title" size="l" className="text-ink" {...reveal("rise", 80)}>
              Inspect what is proved today.
            </Heading>
          </div>
          {/* [align] The lead sits on the heading's last baseline (row items-end; lead mb = the gap between their descents: 4px at Headline L 56, 2.5px at 44). Was: hung from the top at a fixed offset, so it floated mid-heading. */}
          <p className="text-lead max-w-[24rem] text-ink-muted lg:mb-[0.15625rem] xl:mb-1 lg:w-[29.3333%] lg:max-w-none lg:shrink-0" {...reveal("rise", 160)}>
            Everything below is either in an open-source repo you can run today, or clearly labeled as active research.
          </p>
        </div>

        {/* ── Plate + shipped artifacts ──────────────────────── */}
        {/* Ends on the content edge, like every section (Figma ran it 24px further, to the frame line).
            [grid] Plate on columns 1–4, shipped list on 5–6 (where the lead starts). */}
        <div className="relative mt-24 grid grid-cols-[minmax(0,1fr)] gap-10 lg:mt-[5.75rem] lg:grid-cols-[64.6667%_29.3333%] lg:gap-x-[6%]">
          {/* [cloud] Sits behind the plate card, so it is a full plate (a stepped one left an odd notch beside the card) */}
          <CloudField
            width={256}
            height={192}
            rows={[{ drift: -16 }, { drift: -8 }]}
            offset={[620, 40]}
            className="absolute mix-blend-darken -top-[55px] -left-4 w-[160px] md:-left-(--content-inset) md:w-[200px] lg:-left-16 lg:w-[256px]"
          />
          <CloudField
            width={256}
            height={64}
            fill
            rows={[{ drift: 20 }]}
            offset={[100, 400]}
            // [drift] Now a strip in the right margin, from the content edge to the frame edge, so it
            // never sits behind the shipped list's text (the 256px plate ran 170px into it).
            className="plate-bleed absolute mix-blend-darken right-[calc(-1*var(--content-inset))] -top-[55px] hidden h-16 w-(--content-inset) [--bh:64px] [--bw:var(--content-inset)] xl:block"
          />

          <Plate />

          <ul className="relative flex flex-col">
            {shipped.map((item, i) => (
              <li key={item.title} className="flex flex-col items-start gap-3 border-t border-ink/16 pt-5 pb-7 first:border-t-0" {...reveal("rise", 120 + i * 120)}>
                <Status tone="ink">{item.status}</Status>
                <Heading as="h3" size="s" className={cn("text-ink", item.titleClassName)}>
                  {item.title}
                </Heading>
                <p className={cn("text-small text-ink-muted", item.bodyClassName)}>{item.body}</p>
                <TextLink href={item.link.href} className="text-ink">
                  {item.link.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Route · shipped to active research ─────────────── */}
        <div className="relative mt-12 lg:mt-0 lg:pt-[6.3125rem]">
          {/* [route] From 1024 the label sits beside the route line (it used to sit on it) */}
          <p className="text-micro mb-6 w-fit text-ink-subtle lg:absolute lg:top-[72px] lg:left-[2.25rem] lg:mb-0" {...reveal("type", 300)}>
            Active research · not yet shipped
          </p>

          {/* [grid] Three two-column cards, 6% gutters — the A2 / A5 card row.
              [route] Below 1024 the cards stack on a rail: brackets in a 30px column, joined by
              a dashed line down to the next one, with the text beside them (the brackets
              used to float unconnected above each title). */}
          <ul className="flex flex-col lg:grid lg:grid-cols-3 lg:gap-x-[6%]">
            {research.map((item, i) => (
              <li
                key={item.title}
                data-hover-host="research"
                className="relative grid grid-cols-[1.875rem_minmax(0,1fr)] gap-x-5 pb-10 last:pb-0 md:gap-x-8 lg:flex lg:flex-col lg:pb-0"
                {...reveal("rise", 150 + i * 120)}
              >
                <Bracket className="shrink-0" />
                {i < research.length - 1 && <DashedRule vertical className="top-[2.25rem] bottom-1.5 left-[14.5px] lg:hidden" />}
                {i < research.length - 1 ? (
                  <DashedRule className="top-[14.5px] right-[-20.4545%] left-[30px] hidden lg:block" />
                ) : (
                  <DashedRule className="top-[14.5px] right-[calc(0px-var(--content-inset))] left-[30px] hidden lg:block" />
                )}
                <div className="max-w-[36rem] pt-[0.4375rem] lg:max-w-none lg:pt-[1.8125rem]">
                  <h3 className="text-label text-ink">{item.title}</h3>
                  <p className="text-small mt-2 text-ink-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
