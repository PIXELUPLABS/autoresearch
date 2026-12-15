import { Section } from "@/components/layout/section";
import { SteppedCloud } from "@/components/ui/cloud";
import { Heading } from "@/components/ui/heading";
import { RunningHead } from "@/components/ui/running-head";
import { TextLink } from "@/components/ui/text-link";
import { reveal } from "@/lib/motion";
import { siteConfig } from "@/config/site";
import cloudCardCornerSide from "./assets/cloud-card-corner-side.png";
import cloudCardCornerTop from "./assets/cloud-card-corner-top.png";
import { PathwayCard } from "./pathway-card";
import { PathwayProvider } from "./pathway-context";
import { PathwayIndex } from "./pathway-index";
import { Arrow } from "./pathway-figures";

/*
 * Figma "A7 · Get involved" (v2 3245:791) · 1440 × 669.
 * Intro column (running head, then H2 at +40; x 120, y 72, 560 wide) and the
 * tabbed pathway card (x 800, y 72, 520 × 477) sit at the two ends of the
 * content row, both flush with its top; the stepped cloud plate (3245:795,
 * 312 × 256 at x 1128, y 72) sits behind the card's top-right corner and
 * runs to the frame edge. Below 1024 the intro stacks
 * above the card (derived).
 */

export function GetInvolved() {
  return (
    <Section id="get-involved" labelledBy="get-involved-title">
      <PathwayProvider>
      <div className="content flex flex-col gap-16 pt-(--section-pad) pb-(--section-pad) md:gap-28 lg:flex-row lg:items-start lg:justify-between lg:gap-12 lg:pb-[7.5rem]">
        {/* ── Intro · [grid] columns 1–3 ─────────────────────── */}
        <div className="flex min-w-0 flex-col items-start lg:w-[47%] lg:shrink-0">
          <RunningHead className="text-ink-subtle" {...reveal("fade")}>Autoresearch / get involved / 006</RunningHead>
          <Heading id="get-involved-title" size="l" className="mt-[1.625rem] text-ink" {...reveal()}>
            Read the proofs, collaborate, or join.
          </Heading>
          <p className="text-body mt-6 max-w-[25rem] text-ink-muted" {...reveal("rise", 80)}>
            Three ways in, depending on what you are here for. Every one starts with work you can inspect.
          </p>

          <PathwayIndex className="mt-10 w-full max-w-[32.5rem] md:mt-20 lg:max-w-none" />

          <TextLink
            href={siteConfig.links.blog}
            className="group/link mt-6 inline-flex items-center gap-2.5 font-medium tracking-[0.02em] text-ink max-md:min-h-11"
          >
            Read published notes on the blog
            <Arrow size={14} className="shrink-0 transition-transform duration-500 ease-(--ease-spring) group-hover/link:translate-x-[3px]" />
          </TextLink>
        </div>

        {/* ── Pathway card + cloud plate · [grid] columns 4–6 ── */}
        <div className="relative w-full lg:min-h-[477px] lg:w-[47%] lg:shrink-0">
          <SteppedCloud
            width={312}
            height={256}
            pieces={[
              { src: cloudCardCornerTop, x: 0, y: 0, w: 312, h: 64, drift: 20 },
              { src: cloudCardCornerSide, x: 192, y: 64, w: 120, h: 192, drift: 12 },
            ]}
            className="plate-bleed absolute -top-10 right-[calc(-1*var(--content-inset))] w-[200px] [--bh:256px] [--bw:312px] md:-top-16 md:w-[312px] lg:top-0"
          />
          <div className="relative z-10">
            <PathwayCard {...reveal("rise", 120)} />
          </div>
        </div>
      </div>
      </PathwayProvider>
    </Section>
  );
}
