import { Section } from "@/components/layout/section";
import { Cloud } from "@/components/ui/cloud";
import { Heading } from "@/components/ui/heading";
import { RunningHead } from "@/components/ui/running-head";
import { TextLink } from "@/components/ui/text-link";
import { siteConfig } from "@/config/site";
import { reveal } from "@/lib/motion";
import cloudEdge from "./assets/cloud-edge.png";
import { Terminal } from "./terminal";

/*
 * Figma "A6 · Trust & open science" (3114:3946) · 1440 × 980.
 * ≥1024px: a stepped ink panel (bleeds left) holds the copy in flow;
 * the cloud, the green terminal plate and the index list sit on top,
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
  { label: "Silmaril on GitHub", href: "https://github.com/hiloopai/silmaril-lean" },
  { label: "piloop on GitHub", href: siteConfig.links.github },
];

const index = ["[KERNEL / LEAN 4]", "[LICENCE / MIT]", "[REPOS / 02]"];

export function Trust() {
  return (
    <Section id="trust" labelledBy="trust-title">
      <div className="frame @container pb-14 md:pb-16 lg:py-24">
        {/* ── Cloud · edge (336 × 192 at x 1104, y 160) ───────── */}
        <Cloud
          src={cloudEdge}
          width={336}
          height={192}
          className="absolute right-0 hidden h-auto w-[23.333cqw] lg:top-[160px] lg:block"
        />

        {/* ── Ink panel · stepped ─────────────────────────────── */}
        <div className="relative lg:min-h-[788px] lg:w-[63.333cqw]">
          {/* body: full bleed below 1024, bleeds left of the frame above 1440 */}
          <div
            aria-hidden
            className="absolute inset-y-0 right-[min(0px,calc((100cqw-100vw)/2))] left-[min(0px,calc((100cqw-100vw)/2))] bg-ink lg:right-0"
          />
          {/* step: 128 wide, 64 from the top, 128 from the bottom */}
          <div aria-hidden className="absolute top-16 bottom-32 left-full hidden w-[8.889cqw] bg-ink lg:block" />

          <div className="relative flex flex-col pt-14 pb-14 pl-(--content-inset) pr-(--content-inset) md:pb-16 lg:pr-0 lg:pb-[157px]">
            <RunningHead className="text-white/80" {...reveal("fade")}>Autoresearch / trust &amp; open science / 005</RunningHead>
            <Heading id="trust-title" size="xl" className="mt-[30px] max-w-[640px] text-white/95" {...reveal("rise", 80)}>
              Verify our claims without trusting us.
            </Heading>

            <ul className="mt-12 flex flex-col lg:mt-[79px] lg:w-[calc(100cqw-2*var(--content-inset)-440px-48px)] xl:w-[calc(100cqw-2*var(--content-inset)-440px-80px)]">
              {pillars.map((pillar, i) => (
                <li
                  key={pillar.title}
                  {...reveal("rise", i * 100)}
                  className="flex flex-col gap-2 border-t border-white/20 pt-[18px] pb-5 md:flex-row md:gap-6 lg:flex-col lg:gap-2 xl:flex-row xl:gap-6"
                >
                  <div className="flex shrink-0 gap-2.5 md:w-[232px]">
                    <span aria-hidden className="mt-[7px] size-2 shrink-0 bg-white" />
                    <h3 className="text-body-strong text-white">{pillar.title}</h3>
                  </div>
                  <p className="text-small text-mist max-md:pl-[18px] lg:max-xl:pl-[18px]">{pillar.body}</p>
                </li>
              ))}
            </ul>

            <ul className="mt-4 flex flex-wrap gap-x-7 lg:mt-[29px]">
              {repositories.map((repo) => (
                <li key={repo.label}>
                  <TextLink href={repo.href} className="block py-[15px] text-white lg:py-0">
                    {repo.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Terminal + index ───────────────────────────────── */}
        <div className="relative px-(--content-inset) pt-14 md:pt-16 lg:static lg:p-0">
          <Cloud
            src={cloudEdge}
            width={336}
            height={192}
            className="absolute top-6 right-0 h-auto w-[200px] md:top-8 md:w-[280px] lg:hidden"
          />
          <Terminal className="relative w-full max-w-[440px] md:min-h-[312px] lg:absolute lg:top-[400px] lg:right-(--content-inset) lg:w-[440px]" />
          <ul className="mt-6 flex flex-col gap-[3px] text-micro text-ink lg:absolute lg:top-[760px] lg:left-[75.556cqw] lg:mt-0" {...reveal("fade", 200)}>
            {index.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
