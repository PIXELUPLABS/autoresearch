import { Section } from "@/components/layout/section";
import { CloudField } from "@/components/ui/cloud";
import { Heading } from "@/components/ui/heading";
import { RunningHead } from "@/components/ui/running-head";
import { TextLink } from "@/components/ui/text-link";
import { siteConfig } from "@/config/site";
import { reveal } from "@/lib/motion";

// [cloud] Stepped plate in three rows: the last starts 128px in, beside the panel's step
const cloudRows = (drift: boolean) => [
  { drift: drift ? 20 : undefined },
  { drift: drift ? 10 : undefined },
  { from: 128, drift: drift ? 16 : undefined },
];
import { Terminal } from "./terminal";

/*
 * Figma "A6 · Trust & open science" (3245:739) · 1440 × 887.
 * ≥1024px: a stepped ink panel (bleeds left) holds the copy in flow;
 * the cloud and the periwinkle terminal plate sit on top,
 * placed against the 1440 frame (the frame is a size container, so
 * `cqw` = frame width). Below 1024px (derived, no design) the panel
 * goes full bleed and the terminal follows it on paper.
 */

const pillars = [
  {
    title: "Independent proof kernel",
    body: "You never have to trust our AI models or our word. Every theorem we publish compiles in Lean 4 on your own machine.",
  },
  {
    title: "Open-source foundations",
    body: "Silmaril and piloop are public and MIT-licensed on GitHub, so anyone can inspect every line and reproduce every check.",
  },
  {
    title: "Active research collaboration",
    body: "We test our verification stack with formal methods researchers and security-critical engineering teams, on real binaries, compilers, and language specs.",
  },
];

const repositories = [
  { label: "Silmaril on GitHub", href: siteConfig.links.silmaril },
  { label: "piloop on GitHub", href: siteConfig.links.piloop },
];

export function Trust() {
  return (
    <Section id="trust" labelledBy="trust-title">
      <div className="frame @container pb-14 md:pb-16 lg:pt-24 lg:pb-[3px]">
        {/* ── Cloud · edge (336 × 192 at x 1104, y 160) ───────── */}
        <CloudField
          width={336}
          height={192}
          rows={cloudRows(true)}
          offset={[40, 200]}
          className="plate-bleed absolute right-0 hidden w-[23.333cqw] mix-blend-darken [--bh:221.3px] [--bw:387.3px] [--gutter:max(0px,calc((100vw-100cqw)/2))] lg:top-[160px] lg:block"
        />

        {/* ── Ink panel · stepped ─────────────────────────────── */}
        {/* [grid] Panel ends on column 4's right edge; its step on column 5's */}
        <div className="relative lg:min-h-[788px] lg:w-[calc(var(--content-inset)+(100cqw-2*var(--content-inset))*0.646667)]">
          {/* body: full bleed below 1024, bleeds left of the frame above 1440 */}
          <div
            aria-hidden
            className="absolute inset-y-0 right-[min(0px,calc((100cqw-100vw)/2))] left-[min(0px,calc((100cqw-100vw)/2))] bg-ink lg:right-0"
          />
          {/* step: 128 wide, 64 from the top, 128 from the bottom */}
          <div aria-hidden className="absolute top-16 bottom-32 left-full hidden w-[calc((100cqw-2*var(--content-inset))*0.176667)] bg-ink lg:block" />

          <div className="relative flex flex-col pt-14 pb-14 pl-(--content-inset) pr-(--content-inset) md:pb-16 lg:pr-0 lg:pb-[9.8125rem]">
            <RunningHead className="text-white/55" {...reveal("fade")}>Autoresearch / trust &amp; open science / 005</RunningHead>
            {/* Headline L (56), as in the other sections; from 1280 its box keeps the old 152px so the pillars still line up with the terminal's top */}
            <Heading id="trust-title" size="l" className="mt-[1.875rem] max-w-[40rem] text-white/95 xl:min-h-[152px]" {...reveal("rise", 80)}>
              Verify our claims without trusting us.
            </Heading>

            <ul className="mt-12 flex flex-col lg:mt-[3.1875rem] lg:w-[calc((100cqw-2*var(--content-inset))*0.47)]">
              {pillars.map((pillar, i) => (
                <li
                  key={pillar.title}
                  {...reveal("rise", i * 100)}
                  className="group/pillar flex flex-col gap-2 border-t border-white/20 pt-[1.125rem] pb-5 md:flex-row md:gap-6 lg:flex-col lg:gap-2 xl:flex-row xl:gap-6"
                >
                  <div className="flex shrink-0 gap-2.5 md:w-[232px]">
                    {/* [hover] the bullet lights up lime under the pointer */}
                    <span aria-hidden className="mt-[0.4375rem] size-2 shrink-0 bg-white transition-colors duration-300 ease-(--ease-fade) group-hover/pillar:bg-lime" />
                    <h3 className="text-body-strong text-white">{pillar.title}</h3>
                  </div>
                  <p className="text-small text-mist max-md:pl-[1.125rem] lg:max-xl:pl-[1.125rem]">{pillar.body}</p>
                </li>
              ))}
            </ul>

            <ul className="mt-4 flex flex-wrap gap-x-7 lg:mt-[1.8125rem]">
              {repositories.map((repo) => (
                <li key={repo.label}>
                  <TextLink href={repo.href} className="block py-[0.9375rem] text-white lg:py-0">
                    {repo.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Terminal (Figma 440 × 312 at x 880, y 400) · [grid] pillars on columns 1–3, terminal on 4–6 ── */}
        <div className="relative px-(--content-inset) pt-14 md:pt-16 lg:static lg:p-0">
          <CloudField
            width={336}
            height={192}
            rows={cloudRows(false)}
            offset={[40, 200]}
            className="absolute top-6 right-0 w-[200px] md:top-8 md:w-[280px] lg:hidden"
          />
          {/* [parallax] The terminal floats over the panel's step, so it rises a little faster than the page */}
          <div data-drift={36} className="lg:absolute lg:top-[400px] lg:right-(--content-inset) lg:w-[calc((100cqw-2*var(--content-inset))*0.47)]">
            <Terminal className="relative w-full max-w-[27.5rem] md:min-h-[312px] lg:max-w-none" />
          </div>
        </div>
      </div>
    </Section>
  );
}
