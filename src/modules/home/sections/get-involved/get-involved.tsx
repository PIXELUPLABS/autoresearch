import { Section } from "@/components/layout/section";
import { Cloud } from "@/components/ui/cloud";
import { Heading } from "@/components/ui/heading";
import { TextLink } from "@/components/ui/text-link";
import cloudCardCorner from "./assets/cloud-card-corner.png";
import { PathwayCard } from "./pathway-card";
import { Arrow } from "./pathway-figures";

/*
 * Figma "A7 · Get involved" (3114:3748) · 1440 × 733.
 * Intro (x 120, y 150, 560 wide) and the tabbed pathway card (x 800, y 136,
 * 520 wide) sit at the two ends of the content row; the stepped cloud plate
 * (3114:3752, 312 × 256 at x 1128, y 72) peeks out from behind the card's
 * top-right corner and runs to the frame edge. Below 1024 the intro stacks
 * above the card (derived).
 */

const PATHWAYS = [
  { n: "01", key: "Researchers", text: "Read the work & get new results" },
  { n: "02", key: "Collaborators", text: "Bring us a hard verification target" },
  { n: "03", key: "Job seekers", text: "Join the research lab" },
];

const monoRow = "font-mono text-[12px] leading-[14px] font-medium tracking-[0.02em] uppercase";

export function GetInvolved() {
  return (
    <Section id="get-involved" labelledBy="get-involved-title" frameLineClassName="bg-ink">
      <div className="content flex flex-col gap-16 pt-(--section-pad) pb-(--section-pad) md:gap-28 lg:flex-row lg:items-start lg:justify-between lg:gap-12 lg:pt-[136px] lg:pb-[120px]">
        {/* ── Intro ─────────────────────────────────────────── */}
        <div className="flex min-w-0 flex-col items-start lg:mt-3.5 lg:max-w-[560px] lg:flex-1">
          <Heading id="get-involved-title" size="l" className="text-ink">
            Read the proofs, collaborate, or join.
          </Heading>
          <p className="text-body mt-6 max-w-[400px] text-ink">
            Three ways in, depending on what you are here for. Every one starts with work you can inspect.
          </p>

          <ul className="mt-10 w-full max-w-[520px] border-b border-ink md:mt-20">
            {PATHWAYS.map((p) => (
              <li key={p.n} className={`flex items-start gap-4 border-t border-ink px-3 py-2.5 text-ink ${monoRow}`}>
                <span className="shrink-0">{p.n}</span>
                <span className="w-[112px] shrink-0 max-sm:w-[100px]">{p.key}</span>
                <span className="min-w-0">{p.text}</span>
              </li>
            ))}
          </ul>

          <TextLink
            href="#"
            className="mt-6 inline-flex items-center gap-2.5 font-medium tracking-[0.02em] text-ink max-md:min-h-11"
          >
            Read published notes on the blog
            <Arrow size={14} className="shrink-0" />
          </TextLink>
        </div>

        {/* ── Pathway card + cloud plate ────────────────────── */}
        <div className="relative w-full lg:min-h-[477px] lg:w-[46%] lg:max-w-[520px] lg:shrink-0 xl:w-[520px]">
          <Cloud
            src={cloudCardCorner}
            width={312}
            height={256}
            className="absolute -top-10 right-[calc(-1*var(--content-inset))] h-auto w-[200px] md:-top-16 md:w-[312px]"
          />
          <PathwayCard className="z-10" />
        </div>
      </div>
    </Section>
  );
}
