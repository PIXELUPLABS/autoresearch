import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ShuffleText } from "@/components/ui/shuffle-text";
import { reveal } from "@/lib/motion";
import { PaperGround } from "@/components/ui/paper-ground";
import { CloudField } from "@/components/ui/cloud";

/*
 * Figma "A8 · Footer" (v2 3245:871) · 1440 × 340.
 * Lime band (96 wide, 3114:3725) on the left edge, the ink footer panel
 * (3114:3726) and a 96-wide stepped cloud strip (3114:3742) on the right.
 * The bands are as wide as the frame inset (96 / 64 / 32 / 16) and hug the
 * viewport edges above 1440; the ink panel fills the space between them,
 * the content stays in the 1440 frame (x 120 = 24 inside the ink panel).
 * Below 1024 the columns go 2-up (tablet) and stack (phone); derived.
 */

const MENU: Array<Array<{ label: string; href: string }>> = [
  [
    { label: "Research", href: "#how-it-works" },
    { label: "Proofs", href: "#proof" },
    { label: "Blog", href: siteConfig.links.blog },
  ],
  [
    { label: "About", href: "#team" },
    { label: "Careers", href: siteConfig.links.careers },
  ],
];

const LEGAL = siteConfig.links.legal;

export function SiteFooter() {
  return (
    <footer className="@container relative isolate overflow-clip">
      {/* [bleed] A size container for --gutter: above 1660 the lime band, the ink panel's edges and
          the cloud strip widen with the gutter so they still meet the frame lines (they stayed 96px
          wide at the viewport edges, out of line with everything above). */}
      <PaperGround />

      {/* Lime band · left viewport edge */}
      <div aria-hidden className="absolute inset-y-0 left-0 w-[calc(var(--frame-inset)+var(--gutter))] bg-lime" />

      {/* Cloud strip · right viewport edge, in rows (two: the lower third stops short, the stepped
          notch shows the paper). [cloud] Same texture scale as every other plate; it used to stretch with the
          gutter (2.35× at 1920). [drift] The strip runs 20px under the ink panel (drawn after it), so
          rows drifting sideways never open a paper gap at the panel's edge; --bleed takes the 20px
          back out of the row insets. */}
      <CloudField
        width={96}
        height={340}
        fill
        rows={[{ h: 680 / 3, drift: 8 }, { to: 64, drift: 4 }]}
        offset={[620, 0]}
        className="absolute inset-y-0 right-0 hidden w-[calc(var(--frame-inset)+var(--gutter)+20px)] [--bleed:calc(var(--gutter)+20px)] md:block"
      />

      {/* Ink panel · between the two bands */}
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 left-[calc(var(--frame-inset)+var(--gutter))] bg-ink md:right-[calc(var(--frame-inset)+var(--gutter))]"
      />


      {/* Right edge on the content edge, like every section (left: 24px inside the ink panel).
          [height] From 1024 the footer is at least 55% of the screen tall (it was 340px, a strip):
          the top row takes the extra height and the legal row sits on the bottom. */}
      <div className="frame relative pr-(--content-inset) pl-[calc(var(--frame-inset)+24px)] lg:flex lg:min-h-[calc(var(--vh)*0.55)] lg:flex-col">
        <div className="flex flex-col gap-10 pt-10 pb-12 md:flex-row md:items-start md:justify-between md:gap-12 lg:min-h-[276px] lg:flex-1 lg:pb-0">
          <div className="flex min-w-0 flex-col items-start">
            <p {...reveal("wipe")} className="inline-flex bg-lime leading-none px-[0.43em] py-[0.215em] text-[1.625rem] min-[375px]:text-[2rem] md:text-[2.125rem] lg:text-[3.3205625rem]">
              <span className="font-wordmark leading-none font-semibold tracking-[-0.04em] whitespace-nowrap text-black/80">
                [ Autoresearch, Inc. ]
              </span>
            </p>
            <p className="mt-6 max-w-[26.25rem] font-sans text-[0.9375rem] leading-[1.4] tracking-[-0.005em] text-mist lg:mt-[2.125rem]" {...reveal("rise", 150)}>
              AI agent swarms and machine-checked Lean 4 proofs for real compiled software. Open-source proofs in
              Silmaril; building category.wiki.
            </p>
          </div>

          <nav aria-label="Footer" className="w-full shrink-0 bg-paper px-6 py-[1.375rem] md:w-[280px] lg:w-[304px]" {...reveal("rise", 220)}>
            <div className="flex gap-16">
              {MENU.map((col, i) => (
                <ul key={i} className="flex flex-col gap-3.5 max-md:gap-0">
                  {col.map((item) => (
                    <li key={item.label}>
                      <Link
                        data-shuffle
                        href={item.href}
                        className="block font-mono text-[0.75rem] leading-[0.875rem] tracking-[0.06em] text-ink uppercase max-md:py-[0.9375rem]"
                      >
                        <ShuffleText>{item.label}</ShuffleText>
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </nav>
        </div>

        <div className="h-px bg-white/12" />

        <div className="flex flex-col gap-4 pt-[1.3125rem] pb-[1.8125rem] font-mono text-[0.6875rem] leading-[0.8125rem] tracking-[0.06em] text-white/80 uppercase md:flex-row md:items-start md:justify-between">
          <ul className="flex flex-wrap items-center">
            {LEGAL.map(({ label, href }, i) => (
              <li key={label} className="flex items-center">
                {i > 0 && <span aria-hidden>&nbsp;·&nbsp;</span>}
                <Link href={href} className="transition-opacity duration-250 ease-(--ease-fade) hover:opacity-70 max-md:inline-block max-md:py-3">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p>© 2026 Autoresearch, Inc.</p>
        </div>
      </div>
    </footer>
  );
}
