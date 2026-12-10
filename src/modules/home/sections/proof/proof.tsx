import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { Cloud } from "@/components/ui/cloud";
import { Heading } from "@/components/ui/heading";
import { Mark } from "@/components/ui/mark";
import { RunningHead } from "@/components/ui/running-head";
import { TextLink } from "@/components/ui/text-link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { reveal } from "@/lib/motion";
import cloudEdge from "./assets/cloud-edge.png";
import cloudPlateCorner from "./assets/cloud-plate-corner.png";
import codeBlock from "./assets/code-block.png";

/*
 * Figma "A4 · Proof & artifacts" (v2: 3245:612) · 1440 × 1091.
 * Header (running head + H2 | lead), then the ink plate (Silmaril) beside the
 * "Shipped artifacts" list, then the route line into three "active research"
 * cards. Flow layout throughout; the clouds and the route line are decorative
 * and positioned against the blocks they belong to. The periwinkle "Code
 * block" tile in the statement column is Figma's 2x export (riso shader and
 * ghost code baked in, decorative).
 * Below 1024px: plate and list stack, cards go 2-up (md) / stack (phone),
 * the dashed route line is dropped (the label and corner brackets stay).
 */

const shipped = [
  {
    status: "Shipped · real bugs found",
    title: "Spec bugs in Metamath & WebAssembly",
    body: "Working through foundational systems with our stack, we found a logical inconsistency in Metamath's HOL.mm, spec errata across all three versions of the WebAssembly standard, and real bugs in the wasmi runtime. Formalizing real standards finds what years of review and fuzzing miss.",
    link: { label: "Read technical writeups on the blog", href: "#" },
  },
  {
    status: "Shipped · open source",
    title: "piloop: autoresearch orchestration",
    body: "Our MIT-licensed harness for automated research loops on any repo: coding agents try ideas, score every commit against measurable checks, and keep what wins.",
    link: { label: "Explore hiloopai/piloop on GitHub", href: siteConfig.links.github },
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

function Status({ children, tone }: { children: React.ReactNode; tone: "ink" | "white" }) {
  return (
    <p className={cn("flex items-center gap-2 text-micro", tone === "white" ? "text-white/90" : "text-ink")}>
      <span aria-hidden className={cn("size-2 shrink-0", tone === "white" ? "bg-white" : "bg-ink")} />
      {children}
    </p>
  );
}

/** 30 × 30 corner bracket marking a research card on the route (stroke centred on the box edge). */
function Bracket({ className }: { className?: string }) {
  return (
    <svg aria-hidden width="30" height="30" viewBox="0 0 30 30" fill="none" overflow="visible" className={className}>
      <path d="M0 8V0H8M22 0H30V8M30 22V30H22M8 30H0V22" stroke="#1A1B20" />
    </svg>
  );
}

function DashedRule({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("ar-march pointer-events-none absolute h-px", className)}
      style={{
        backgroundImage: "linear-gradient(to right, rgb(26 27 32 / 0.7) 3px, transparent 3px)",
        backgroundSize: "7px 1px",
        backgroundPosition: "5.5px 0",
        backgroundRepeat: "repeat-x",
      }}
    />
  );
}

function Plate() {
  return (
    <div className="relative" {...reveal()}>
      <article className="relative flex flex-col gap-9 bg-ink frame:min-h-[476px] p-4 sm:max-md:p-6 md:flex-row md:p-9 lg:flex-col xl:flex-row">
        <div className="flex flex-col items-start gap-4 md:w-[calc((100%-36px)*0.5102)] md:shrink-0 lg:w-auto xl:w-[calc((100%-36px)*0.5102)]">
          <Status tone="white">Shipped · open source</Status>
          <h3 className="text-headline-m text-white/95">Silmaril &amp; a proved sha256sum binary</h3>
          <p className="text-small text-mist">
            Our MIT-licensed Lean 4 library for formalizing program behavior, compiler foundations, WebAssembly, and
            real binaries. It includes an end-to-end machine-checked proof that a compiled x86-64 sha256sum ELF binary
            matches the SHA-256 spec on every possible input.
          </p>
          <Link
            href={siteConfig.links.github}
            className="group/button mt-6 inline-flex items-center gap-3 bg-lime px-5 py-[15px] font-mono text-[12px] leading-[14px] tracking-[0.05em] text-ink uppercase sm:whitespace-nowrap transition-[background-color,translate] duration-250 ease-(--ease-fade) hover:bg-[#d4d78c] active:translate-y-px active:duration-100 max-sm:w-full max-sm:justify-between"
          >
            Inspect Silmaril on GitHub
            <Mark tone="ink" className="transition-transform duration-500 ease-(--ease-spring) group-hover/button:translate-x-[3px] group-focus-visible/button:translate-x-[3px]" />
          </Link>
        </div>

        <div className="flex min-w-0 flex-col gap-3.5 border border-white/20 bg-white/5 p-4 sm:p-[22px] md:flex-1">
          <p className="text-micro text-white/80">Statement · plain-language form</p>
          <pre className="text-code overflow-x-auto text-white/92">
            <code>
              {code.split("\n").map((line, i) => (
                <span key={line} className="block w-fit [--steps:28]" {...reveal("type", 500 + i * 320)}>
                  {line}
                </span>
              ))}
            </code>
          </pre>
          <div aria-hidden className="w-[192px] max-w-full" {...reveal("wipe", 1800)}>
            <Image src={codeBlock} alt="" sizes="192px" className="pointer-events-none block h-auto w-full select-none" />
          </div>
          <p className="mt-[22px] flex items-center gap-2 text-micro text-white/90" {...reveal("fade", 2200)}>
            <span aria-hidden className="size-1.5 shrink-0 bg-white" />
            Checked by the Lean 4 kernel
          </p>
          <p className="text-micro text-white/80">Lean 4 source: silmaril-lean</p>
        </div>
      </article>
    </div>
  );
}

export function Proof() {
  return (
    <Section id="proof" labelledBy="proof-title">
      <div className="content pt-(--section-pad) pb-14 md:pb-16 lg:pb-[111px]">
        {/* ── Header ─────────────────────────────────────────── */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <div className="flex flex-col gap-[26px] lg:max-w-[760px]">
            <RunningHead className="text-ink" {...reveal("fade")}>Autoresearch / proof &amp; artifacts / 003</RunningHead>
            <Heading id="proof-title" size="l" className="text-ink" {...reveal("rise", 80)}>
              Inspect what is proved today.
            </Heading>
          </div>
          <p className="text-lead max-w-[384px] text-ink-muted lg:mt-[52px] lg:w-[384px] lg:shrink-0" {...reveal("rise", 160)}>
            Everything below is either in an open-source repo you can run today, or clearly labeled as active research.
          </p>
        </div>

        {/* ── Plate + shipped artifacts ──────────────────────── */}
        <div className="relative mt-24 grid grid-cols-[minmax(0,1fr)] gap-10 lg:mt-[92px] lg:grid-cols-[696fr_456fr] lg:gap-12">
          <Cloud
            src={cloudPlateCorner}
            width={256}
            height={192}
            className="absolute mix-blend-darken -top-[46px] -left-4 h-auto w-[160px] md:-left-(--content-inset) md:w-[200px] lg:-left-16 lg:w-[256px]"
          />
          <Cloud
            src={cloudEdge}
            width={256}
            height={192}
            className="absolute mix-blend-darken right-[calc(-1*var(--content-inset))] -top-[46px] hidden h-auto w-[256px] lg:block"
          />

          <Plate />

          <ul className="relative flex flex-col">
            {shipped.map((item, i) => (
              <li key={item.title} className="flex flex-col items-start gap-3 border-t border-ink/16 pt-5 pb-7" {...reveal("rise", 120 + i * 120)}>
                <Status tone="ink">{item.status}</Status>
                <Heading as="h3" size="s" className="text-ink">
                  {item.title}
                </Heading>
                <p className="text-small text-ink-muted">{item.body}</p>
                <TextLink href={item.link.href} className="text-ink">
                  {item.link.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Route · shipped to active research ─────────────── */}
        <div className="relative mt-12 lg:mt-0 lg:pt-[71px]">
          {/* vertical rule from the plate down to the first bracket */}
          <span aria-hidden data-reveal="grow-y" className="absolute top-0 left-[14.4px] hidden h-[71px] w-[1.2px] bg-ink lg:block" />
          <p className="text-micro mb-6 w-fit text-ink lg:absolute lg:top-[42px] lg:left-10 lg:mb-0" {...reveal("type", 300)}>
            Active research · not yet shipped
          </p>

          <ul className="grid gap-10 md:grid-cols-2 md:gap-x-12 lg:w-[calc(100%-40px)] lg:grid-cols-3 lg:gap-x-16">
            {research.map((item, i) => (
              <li key={item.title} className="relative flex flex-col" {...reveal("rise", 150 + i * 120)}>
                <Bracket className="shrink-0" />
                {i < research.length - 1 ? (
                  <DashedRule className="top-[14.5px] right-[-64px] left-[30px] hidden lg:block" />
                ) : (
                  <DashedRule className="top-[14.5px] right-[calc(-40px-var(--content-inset))] left-[30px] hidden lg:block" />
                )}
                <h3 className="text-label mt-[19px] text-ink">{item.title}</h3>
                <p className="text-small mt-2 text-ink-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
