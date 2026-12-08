import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Logo } from "@/components/ui/logo";
import { Mark } from "@/components/ui/mark";
import { RunningHead } from "@/components/ui/running-head";
import { TextLink } from "@/components/ui/text-link";
import { WordmarkTag } from "@/components/ui/wordmark-tag";

export const metadata: Metadata = {
  title: "Styleguide · Autoresearch",
  robots: { index: false, follow: false },
};

const colors = [
  ["paper", "#f5e9df"], ["lime", "#e0e39f"], ["ink", "#1a1b20"], ["ink-brown", "#2c2927"],
  ["ink-muted", "#5e5b58"], ["node-cream", "#eeded0"], ["cream-line", "#f3efe6"],
  ["periwinkle", "#7d89bf"], ["mist", "#cececf"], ["signal-green", "#33a844"], ["lavender", "#cbcce8"],
] as const;

const type = [
  ["text-headline-xl", "Headline XL · Season Mix 72/1.06"],
  ["text-headline-l", "Headline L · Season Mix 56/1.08"],
  ["text-headline-m", "Headline M · Season Mix 40/1.12"],
  ["text-headline-s", "Headline S · Season Mix 26/1.18"],
  ["text-lead", "Lead · Geist 18/1.55"],
  ["text-body", "Body · Geist 15/1.55"],
  ["text-body-strong", "Body strong · Geist Medium 15/1.4"],
  ["text-small", "Small · Geist 14/1.42"],
  ["text-label", "Label · Paper Mono 12"],
  ["text-micro", "Micro · Paper Mono 11"],
  ["text-code", "Code · Paper Mono 13/1.65"],
] as const;

export default function StyleguidePage() {
  return (
    <main className="pt-14">
      <Section labelledBy="sg-title">
        <div className="content flex flex-col gap-16 py-(--section-pad)">
          <div className="flex flex-col gap-4">
            <RunningHead>Autoresearch / Styleguide</RunningHead>
            <Heading as="h1" size="l" id="sg-title">Tokens & components</Heading>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
            {colors.map(([name, hex]) => (
              <div key={name} className="flex flex-col gap-2">
                <div className="h-16 border border-ink/14" style={{ background: hex }} />
                <p className="text-micro">{name}</p>
                <p className="text-micro text-ink-muted">{hex}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            {type.map(([cls, label]) => (
              <div key={cls} className="flex flex-col gap-1 border-t border-ink/14 pt-4">
                <p className="text-micro text-ink-muted">{cls}</p>
                <p className={cls}>{label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-8">
            <Logo />
            <WordmarkTag />
            <ButtonLink href="#">Primary button</ButtonLink>
            <ButtonLink href="#" variant="lime">Lime CTA</ButtonLink>
            <div className="bg-ink p-4"><ButtonLink href="#" variant="outline-paper">Outline on ink</ButtonLink></div>
            <TextLink href="#">Text link</TextLink>
            <Mark /> <Mark tone="lime" />
          </div>
        </div>
      </Section>
    </main>
  );
}
