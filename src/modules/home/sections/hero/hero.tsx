import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { Cloud } from "@/components/ui/cloud";
import { TextLink } from "@/components/ui/text-link";
import { WordmarkTag } from "@/components/ui/wordmark-tag";
import { siteConfig } from "@/config/site";
import { colEnd, colStart } from "@/lib/grid";
import { delay } from "@/lib/motion";
import cloudPanelCorner from "./assets/cloud-panel-corner.png";
import { CandidatesFigure } from "./candidates-figure";
import { FigureLoop } from "./figure-loop";
import { ProofPoints } from "./proof-points";
import { FigureLegend } from "./figure-legend";

/*
 * Figma "A1 · Hero" (3245:317, v2) · 1440 × 960.
 * Top: headline + lead (flow layout). Bottom: the ink panel and the
 * "candidates → theorem" figure, laid out in % of the 1440 × 444 band
 * so it scales with the frame from 1024px up. Below 1024px the band
 * stacks (derived, no design).
 * From 1440px the lead sits on A2's third barrier column (69.33% of the
 * content box); at 1440 that is Figma's x 950, 14px past the content edge.
 */

const BAND_W = 1440;
const BAND_H = 444;
const x = (px: number) => `${(px / BAND_W) * 100}%`;
const y = (px: number) => `${(px / BAND_H) * 100}%`;

export function Hero() {
  return (
    <Section id="hero" labelledBy="hero-title" className="pt-14">
      {/* ── Headline + lead ───────────────────────────────────── */}
      <div className="content flex flex-col gap-10 pt-14 pb-14 md:pt-20 lg:flex-row lg:items-start lg:justify-between lg:gap-12 lg:pb-[5.4375rem] xl:pt-[6.25rem]">
        <div className="flex max-w-[38.75rem] flex-col gap-8 md:max-w-none">
          {/* Two lines from 768px, broken as "Can AI prove software / works on every input?" and
              sized to fit beside the lead: 88px at 1440 (each line is ~770px at 88; 800px
              is free), scaling with the viewport below that. Phones wrap naturally at
              Headline XL. */}
          <h1
            id="hero-title"
            className="ar-intro text-headline-xl max-w-[31.5625rem] text-ink md:max-w-none md:text-[min(72px,9.4vw)] lg:text-[min(88px,6.11vw)] lg:leading-[1.06]"
            style={delay(100)}
          >
            Can AI prove software{" "}
            <br className="hidden md:inline" />
            works on{" "}
            <span className="relative inline-block">
              <span
                aria-hidden
                className="ar-intro-wipe absolute -top-px -right-2.5 -bottom-2 -left-1 -z-10 bg-lime [--dur:0.9s]"
                style={delay(650)}
              />
              every input?
            </span>
          </h1>
          <ProofPoints className="ar-intro" style={delay(300)} />
        </div>

        <div className="flex max-w-[24rem] flex-col gap-7 lg:mt-1 lg:w-[29.3333%] lg:max-w-none lg:shrink-0">
          <p className="ar-intro text-lead text-ink-muted" style={delay(220)}>
            We use AI agent swarms and an independent proof checker to prove that real compiled binaries meet
            their specs on every possible input.
          </p>
          <div className="ar-intro flex flex-col items-start gap-5" style={delay(340)}>
            <ButtonLink href={siteConfig.links.github} className="max-sm:w-full max-sm:justify-between">
              Inspect the Lean 4 proofs on GitHub
            </ButtonLink>
            <TextLink href="#how-it-works">Read how our verification stack works</TextLink>
          </div>
        </div>
      </div>

      {/* ── Figure band · ≥1024px (from design) ───────────────── */}
      <div className="ar-hero-figure frame hidden aspect-[1440/444] lg:block" role="group" aria-label="Figure: candidate proofs searched from the compiled binary converge on a theorem. Select a candidate to search it again, or the theorem to re-run the search.">
        <Cloud
          src={cloudPanelCorner}
          width={256}
          height={128}
          priority
          className="ar-intro-fade absolute h-auto"
          style={{ left: x(776), top: y(-44), width: x(256), ...delay(900) }}
        />
        {/* Ink panel bleeds to the viewport's left edge above 1440px · [grid] ends on column 4's right edge.
            The binary box and legend start on the content edge (column 1), under the headline;
            the box's right side stays where the candidate lines leave it. */}
        <div
          className="ar-intro-wipe absolute inset-y-0 bg-ink [--dur:1.2s]"
          style={{ left: "min(0px, calc((100% - 100vw) / 2))", right: `calc(100% - ${colEnd(4)})`, ...delay(150) }}
        />
        <div className="absolute" style={{ left: x(64), top: y(72), width: x(1376) }}>
          <CandidatesFigure idPrefix="hero-fig-lg" className="block w-full" />
        </div>

        <div
          className="ar-intro absolute flex flex-col gap-2 border border-white/55 px-3.5 py-2.5"
          style={{ left: colStart(1), right: `calc(100% - ${x(343.5)})`, top: y(186), ...delay(450) }}
        >
          <p className="text-micro text-white/55">x86-64 ELF</p>
          <p className="font-sans text-[18px] leading-[1.1] tracking-[-0.03em] text-white">
            The compiled sha256sum binary
          </p>
        </div>

        <FigureLegend className="ar-intro-fade absolute gap-12" style={{ left: colStart(1), top: y(387), ...delay(1500) }} />

        {/* Anchored to the theorem rule (band y 228), not to the band's top: the band
            scales with the frame but the text doesn't, so the rule stays midway
            between the two lines' letters (11.4px each side) at every width. */}
        <div className="ar-intro absolute flex flex-col gap-3 text-ink" style={{ left: x(1124), top: `calc(${y(228)} - 44.3px)`, ...delay(2400) }}>
          <p className="font-mono text-[34px] leading-[41px] font-medium">Theorem</p>
          <p className="text-micro text-ink-subtle">Every input · Lean 4 kernel</p>
        </div>

        {/* [grid] Right edge on the content edge (column 6), like the section leads */}
        <WordmarkTag className="ar-intro-wipe absolute [--dur:0.8s]" style={{ right: "var(--content-inset)", top: y(364), ...delay(2600) }} />
      </div>

      {/* ── Figure band · <1024px (derived, no design) ────────── */}
      <div className="ar-hero-figure lg:hidden" role="group" aria-label="Figure: candidate proofs searched from the compiled binary converge on a theorem. Select a candidate to search it again, or the theorem to re-run the search.">
        {/* Cloud tucks half under the panel, hiding its baked-in paper corner */}
        <div className="relative">
          <Cloud
            src={cloudPanelCorner}
            width={256}
            height={128}
            className="absolute right-0 bottom-0 h-auto w-[176px] translate-y-1/2 md:w-[256px]"
          />
        </div>
        <div className="relative bg-ink px-(--content-inset) pt-14 pb-6 md:pt-20">
          <div className="ar-intro relative flex max-w-[17.4375rem] flex-col gap-2 border border-white/55 px-3.5 py-2.5" style={delay(450)}>
            <p className="text-micro text-white/55">x86-64 ELF</p>
            <p className="font-sans text-[1.125rem] leading-[1.1] tracking-[-0.03em] text-white">
              The compiled sha256sum binary
            </p>
          </div>
        </div>
        <div className="relative">
          <div aria-hidden className="absolute inset-y-0 left-0 w-[54.06%] bg-ink" />
          <CandidatesFigure idPrefix="hero-fig-sm" viewBox="270 0 1010 328" className="relative block w-full" />
        </div>
        <div className="flex items-start justify-between gap-6">
          <div className="w-[54.06%] bg-ink px-(--content-inset) pt-4 pb-8">
            <FigureLegend className="flex-col items-start gap-2.5" />
          </div>
          <div className="ar-intro flex flex-col items-end gap-3 pt-4 pr-(--content-inset) text-right" style={delay(2400)}>
            <p className="font-mono text-[1.5rem] leading-normal font-medium md:text-[2.125rem]">Theorem</p>
            <p className="text-micro text-ink-subtle">Every input · Lean 4 kernel</p>
          </div>
        </div>
        <div className="content flex justify-end pt-8 pb-12">
          <WordmarkTag className="ar-intro-wipe [--dur:0.8s]" style={delay(2600)} />
        </div>
      </div>

      <FigureLoop />
    </Section>
  );
}
