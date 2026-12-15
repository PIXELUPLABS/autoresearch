import type { StaticImageData } from "next/image";
import { Section } from "@/components/layout/section";
import { CloudField } from "@/components/ui/cloud";
import { Heading } from "@/components/ui/heading";
import { RunningHead } from "@/components/ui/running-head";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/cn";
import { reveal } from "@/lib/motion";
import { siteConfig } from "@/config/site";
import portraitJad from "./assets/photo-jad.jpg";
import portraitKaran from "./assets/photo-karan.jpg";
import portraitThomas from "./assets/photo-thomas.jpg";
import { DitherPortrait } from "./dither-portrait";

/*
 * Figma "A5 · Team" (v2 3245:683, was 3114:3998) · 1440 × 1264.
 * Header row (flow), then three staggered people (x 120 / 536 / 952,
 * 352 wide, +64px down each) over a stepped ink band (3114:4008).
 *
 * The band is built per person: each card draws its own ink block from
 * 240/416 down its portrait to the bottom of the card (740px below the
 * card top at 1440). Blocks meet in the middle of the gutters, and the
 * outer ones bleed to the viewport edge (the section clips overflow), so
 * together they make the stepped shape and grow with longer bios.
 * Below 1024 the stagger goes, cards go 2-up (md) or stack, and every
 * ink block bleeds full width so each row sits on its own band.
 */

type Person = {
  name: string;
  role: string;
  bio: string;
  portrait: StaticImageData;
  href: string;
};

const people: Person[] = [
  {
    name: "Karan Brar",
    role: "CEO, Co-founder",
    bio: "Leads strategy, research operations, and partnerships with frontier AI labs and security-critical engineering teams.",
    portrait: portraitKaran,
    href: "https://www.linkedin.com/in/brarkaran/",
  },
  {
    name: "Thomas Boser",
    role: "CTO, Co-founder",
    bio: "Architects our verification compute platform, sandboxed agent-swarm infrastructure, and distributed storage systems.",
    portrait: portraitThomas,
    href: "https://www.linkedin.com/in/tboser/",
  },
  {
    name: "Jad Ghalayini, PhD",
    role: "CSO, Co-founder",
    bio: "Cambridge PhD in formal methods and programming-language foundations (ICFP 2023: categorical SSA semantics, refinement types).",
    portrait: portraitJad,
    href: "https://www.linkedin.com/in/jad-ghalayini/",
  },
];

/* Scroll drift per card (px at the viewport's bottom → 0 at its top), as in A2. */
const DRIFT = [60, 160, 260];

/* Stagger (lg+): 64px per column at 1440, as a share of the 1200px grid (cards 352, gaps 72: the row ends on the content edge). */
const stagger = [
  "",
  "lg:mt-[calc(100cqw*64/1200)]",
  "lg:mt-[calc(100cqw*128/1200)]",
];
/* Ink block edges (lg+): half gutter = 36/352 of a card; outer edges bleed. */
/* md (2-up): blocks meet mid-gutter (16px) so a card's ink never paints over its neighbour. */
const inkEdges = [
  "md:-right-4 lg:-left-(--vw) lg:-right-[10.227%]",
  "md:-left-4 lg:-left-[10.227%] lg:-right-[10.227%]",
  "lg:-left-[10.227%] lg:-right-(--vw)",
];

/* 5% white dot grid on the ink (Figma pattern: 1.54px squares every 13.86px). */
const inkTexture =
  "bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='13.86' height='13.86'%3E%3Crect width='1.54' height='1.54' fill='white' fill-opacity='0.05'/%3E%3C/svg%3E\")]";

function PersonCard({ person, index }: { person: Person; index: number }) {
  return (
    // Drifts up into place as it scrolls (ScrollDrift), ink block and all, so the text never leaves the ink.
    <li
      className={cn(
        "group/person @container relative will-change-transform",
        stagger[index],
      )}
      data-drift={DRIFT[index]}
    >
      {/* Ink block: from 240/416 down the portrait to the card bottom */}
      <div
        aria-hidden
        className={cn(
          "absolute -right-(--vw) bottom-0 -left-(--vw) -z-10 bg-ink",
          inkTexture,
          inkEdges[index],
        )}
        style={{ top: "calc(100cqw * 240 / 352)" }}
      />
      <div
        className="flex flex-col gap-6 pb-12 lg:min-h-[calc(100cqw*740/352)]"
        {...reveal("rise", index * 120)}
      >
        {/* [portrait] Dithered print of the photo; hovering the card reveals the photo (was a placeholder image that scaled on hover) */}
        <DitherPortrait
          src={person.portrait}
          alt={`Portrait of ${person.name}`}
          sizes="(min-width: 1440px) 352px, (min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
        />
        <div className="flex flex-col items-start">
          <h3 className="text-headline-s text-white/95">{person.name}</h3>
          <p className="mt-2 text-micro text-white/55">{person.role}</p>
          <p className="mt-[1.125rem] text-small text-mist">{person.bio}</p>
          <TextLink
            href={person.href}
            target="_blank"
            rel="noreferrer"
            className="relative mt-5 text-white before:absolute before:inset-x-0 before:-inset-y-[15px] before:content-['']"
          >
            LinkedIn
            <span className="sr-only">
              {" "}
              · {person.name} (opens in a new tab)
            </span>
          </TextLink>
        </div>
      </div>
    </li>
  );
}

export function Team() {
  return (
    <Section id="team" labelledBy="team-title">
      <div className="frame pt-(--section-pad) pb-14 lg:pb-[3.25rem]">
        {/* Cloud · edge (3114:4002): 256 × 192 at x 1184, y 248 */}
        <CloudField
          width={295}
          height={221}
          // [cloud] Stepped, like the hero and Trust plates: the lower row starts 96px in
          rows={[{ h: 128, drift: 16 }, { from: 96, drift: 8 }]}
          offset={[400, 300]}
          // [drift] Below 1440 the heading wraps to three lines and the lead ends lower (288px at
          // 1280), so the plate starts at 312 there; from 1440 it keeps Figma's 248.
          className="plate-bleed absolute top-[312px] right-0 min-[1440px]:top-[248px] hidden w-[17.778%] [--bh:221.3px] [--bw:295.1px] lg:block"
        />

        {/* ── Header ─────────────────────────────────────────── */}
        {/* Header keeps Figma's 220px from 1024 (the heading is two lines now, not three), so the cards and the cloud stay where Figma has them */}
        <div className="lg:min-h-[220px]">
          <div className="content flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="flex flex-col gap-[1.625rem]">
              <RunningHead className="text-ink-subtle" {...reveal("fade")}>
                Autoresearch / team / 004
              </RunningHead>
              {/* [type] Plain Headline L with balanced wrapping. Was a forced break after
                "researchers" sized with min(56px,3.89vw): when the first line didn't quite
                fit (e.g. 1440 minus a scrollbar), "researchers" was left on a line alone. */}
              <Heading
                id="team-title"
                size="l"
                className="max-w-[47.5rem] text-ink lg:max-w-none"
                {...reveal("rise", 80)}
              >
                Built by formal methods researchers and systems engineers.
              </Heading>
            </div>
            <p
              className="text-lead max-w-[24rem] text-ink-muted lg:mb-[0.15625rem] xl:mb-1 lg:w-[29.3333%] lg:max-w-none lg:shrink-0"
              {...reveal("rise", 160)}
            >
              We combine formal verification research, category-theoretic
              compiler foundations, and distributed systems engineering into one
              lab.
            </p>
          </div>
        </div>

        {/* ── People ─────────────────────────────────────────── */}
        <div className="content mt-12 lg:mt-[3.25rem]">
          <div className="@container relative">
            <ul className="relative isolate grid items-start gap-x-8 gap-y-12 md:grid-cols-2 md:gap-x-[6%] lg:grid-cols-3 lg:gap-x-[calc(100cqw*72/1200)]">
              {people.map((person, i) => (
                <PersonCard key={person.name} person={person} index={i} />
              ))}
            </ul>
            {/* y 1172 = 828px below the first card's top at 1440 */}
            <TextLink
              href={siteConfig.links.about}
              className="relative mt-10 inline-block text-ink before:absolute before:inset-x-0 before:-inset-y-[15px] before:content-[''] lg:absolute lg:top-[calc(100cqw*828/1200)] lg:left-0 lg:mt-0"
            >
              Meet the team &amp; read our mission
            </TextLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
