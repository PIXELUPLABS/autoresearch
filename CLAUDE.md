@AGENTS.md

# Autoresearch

Next.js 16 (App Router) + Tailwind 4 landing page built from Figma.

## Design source

- Figma file: https://www.figma.com/design/rMT8Z7vLxerrOEwRRC30Zk/Autoresearch--For-Work-?node-id=3245-316 (frame "Home · v2 FIxed", the full landing page; earlier builds used the "Direction A" sections at 3114:3722)
- Desktop frames are 1440 wide. There are no tablet or mobile frames: those layouts are derived (see Responsive rules).

| Section | Figma node | Module |
|---|---|---|
| A1 · Hero (+ header) | 3245:317 | `src/modules/home/sections/hero/` |
| A2 · Why it matters | 3245:387 | `src/modules/home/sections/why-it-matters/` |
| A3 · How it works | 3245:476 | `src/modules/home/sections/how-it-works/` |
| A4 · Proof & artifacts | 3245:612 | `src/modules/home/sections/proof/` |
| A5 · Team | 3245:683 | `src/modules/home/sections/team/` |
| A6 · Trust & open science | 3245:739 | `src/modules/home/sections/trust/` |
| A7 · Get involved (+ card states 3114:3827 as tabs) | 3245:791 | `src/modules/home/sections/get-involved/` |
| A8 · Footer | 3245:871 | `src/components/layout/site-footer.tsx` |

## Commands

- Dev: `npm run dev` (port 3100 via `.claude/launch.json`)
- Build: `npm run build` · Lint: `npm run lint` · Types: `npx tsc --noEmit`
- Screenshots: `node ~/.claude/skills/build-page/shot.mjs http://localhost:3100 --width 1440 --out .build/home/built/desktop`

## Structure

```
src/
  app/                 routes only (layout.tsx, page.tsx, styleguide/)
  modules/             one folder per page
    home/
      home-page.tsx    composes the sections in order
      sections/<name>/ one folder per section: <name>.tsx, index.ts, sub-components, assets/
  components/
    layout/            site-header, site-footer, section (shell)
    ui/                shared primitives (button, heading, text-link, cloud, …)
  config/site.ts       nav + external links
  lib/                 fonts.ts, cn.ts
  assets/fonts/        local font files
public/textures/       paper ground textures (CSS backgrounds)
```

- A section's images live in `sections/<name>/assets/` and are imported statically.
- Diagrams are built from Figma's vector exports as typed SVG components (`*-figure.tsx`), never as screenshots. Text in diagrams stays HTML where practical.
- Cloud plates use Figma's PNG export at 2x (the risograph shader is baked in; the live WebGPU/HTML-in-Canvas shader is not supported by browsers yet).

## Design tokens (`src/app/globals.css`)

- Colours (`bg-*`, `text-*`): `paper`, `lime`, `ink`, `ink-brown`, `ink-muted` (#5e5b58), `node-cream`, `cream-line`, `periwinkle`, `mist`, `signal-green`, `lavender`.
- Type utilities (one per Figma style; size + line height + tracking together; full-size line heights are whole px, as Figma rounds them: 76 / 60 / 45 / 31, lead 25, body and small 20, code 21):
  `text-headline-xl` 76 · `text-headline-l` 56 · `text-headline-m` 40 · `text-headline-s` 26 (Season Mix),
  `text-lead` 18/1.4 · `text-body` 14/1.4 · `text-body-strong` 15/500/1.2 · `text-small` 14/1.4 (Geist),
  `text-label` 12 · `text-micro` 11 (Paper Mono, uppercase) · `text-code` 13.
- Fonts: `font-display` (Season Mix), `font-wordmark` (Season Sans), `font-sans` (Geist), `font-mono` (Paper Mono).
- Layout vars: `--frame-max` 1440, `--frame-inset` (frame hairlines: 96 / 64 / 32 / 16), `--content-inset` (content padding: 120 / 88 / 48 / 32; phones were 24 until the text sat too close to the frame line), `--section-pad` (72 / 72 / 64 / 56).
- Utilities: `.frame` (1440 max, centred, relative), `.content` (frame + content padding).

## Breakpoints

| Name | From | Figma frame |
|---|---|---|
| phone | 0 | none (derived, check at 375 and 320) |
| md (tablet) | 768 | none (derived) |
| lg | 1024 | desktop layout starts |
| xl | 1280 | full type scale |
| frame | 1440 | 1440 (design) |

## Responsive rules (derived — no tablet/mobile designs)

- Type: headline XL 76/56/40, L 56/44/34, M 40/34/28, S 26/24/22 (xl / md / phone). Lead 16 at every width. Body, small, mono unchanged.
- Gutters and frame hairlines shrink with `--content-inset` / `--frame-inset`.
- **Layout grid** (`src/lib/grid.ts`, `.grid-6` in globals.css): 6 columns inside the content box, column 11.6667% / gutter 6% (140 / 72 at 1440). Every block's left edge sits on a column start (or its right edge on the content edge). Flow layouts use `grid-6` or `29.3333%` / `47%` / `64.6667%` widths with `6%` gaps; absolutely placed pieces in a `.frame` use `colStart()` / `colEnd()` / `span()`, never `x()`-style % of 1440 (that only matches the grid at exactly 1440). Press **G** (or add `?grid`) to show the overlay. Exceptions: figure internals anchored to their own SVG lines (the hero fan, the A3 spine on the centre axis).
- Every section's content ends on the same right edge, the content edge (`--content-inset`; x 1320 at 1440). Leads, card rows (A2 and A5: 352px cards, 72px gaps) and the A4 lists end there, as does the footer menu. Figma ran some 14–24px past it; we don't. Section leads (beside each H2) are one A2 card wide (29.3333% of the content) so they also start where the A2 third card does (x 968 at 1440).
- From 1024 up, the desktop composition is kept. Absolutely-placed figure bands are laid out in % of their 1440-wide Figma band so they scale with the frame.
- Below 1024: two-column header rows (H2 + lead) stack; 3-up card rows go 2-up on md where each card stays ≥300px, else stack; staggered (offset) cards lose their offsets.
- Ink panels that touch the frame edge bleed to the viewport edge above 1440 (`left: min(0px, calc((100% - 100vw) / 2))`).
- Wide diagrams: on phones, crop to the meaningful part (via the figure's `viewBox`) or let them scroll inside their own container; text inside stays ≥11px.
- Navbar: menu button below 1024 with a full-screen paper menu (scroll locked, Esc closes, CTA at bottom).
- Tabs (A7 pathway card): horizontally scrolling tab row on phones.
- Buttons alone under copy go full width on phones. Tap targets ≥44px.
- Footer: columns stack on phones, 2-up on tablet.

## Shared components

| Figma component | Code | Notes |
|---|---|---|
| AR/Ground · Paper (2676:106) | `components/ui/paper-ground.tsx` | Used by `Section` automatically |
| Frame line | `components/ui/frame-lines.tsx` | Used by `Section`; `frameLineClassName` to change tone |
| Section shell | `components/layout/section.tsx` | `<Section id labelledBy>` |
| Header (3114:4379) | `components/layout/site-header.tsx` | Fixed. Transparent over the hero at the top, hides on scroll down and returns on scroll up on frosted paper (`lib/use-scroll-header.ts`) |
| Footer (A8) | `components/layout/site-footer.tsx` | |
| AR/Logo (2673:152) | `components/ui/logo.tsx` | |
| AR/Tag · Wordmark (2673:179) | `components/ui/wordmark-tag.tsx` | |
| Button · primary / header CTA | `components/ui/button.tsx` | `ButtonLink` variants `primary`, `lime`, `outline-paper` |
| Mark (9px square) | `components/ui/mark.tsx` | |
| Link (AR/Web/Link) | `components/ui/text-link.tsx` | |
| Running head | `components/ui/running-head.tsx` | |
| Headline styles | `components/ui/heading.tsx` | `size="xl|l|m|s"` |
| Cloud plates | `components/ui/cloud.tsx` | `next/image` wrapper |

## Motion

Subtle and one-shot. Everything is off under `prefers-reduced-motion`, and all content is visible without JS.

- **Files:** `src/lib/motion.ts` (helpers and boot script), `src/app/motion.css` (keyframes and rules), `src/components/motion/` (`MotionObserver`, mounted last in `home-page.tsx` so it runs after hydration; `InlineScript`).
- **Easing tokens** (in `motion.css`; use them in classes as `ease-(--ease-…)`):
  - `--ease-out`: movement (quint out).
  - `--ease-fade`: opacity and colour, an even curve so nothing pops.
  - `--ease-in-out`: wipes.
  - `--ease-draw`: line drawing.
  - `--ease-spring`: pops and hover nudges. It's a damped spring with about 4% overshoot, written with `linear()`, with a cubic-bezier fallback.

  Animate movement and opacity on separate curves. Never use the browser's default `ease`.
- **Load intros** (header, hero): CSS classes `ar-intro` (rise), `ar-intro-fade`, `ar-intro-wipe`. The delay is set with `style={delay(ms)}` and the duration with `[--dur:…]`. The hero figure is sequenced by `data-part` in `candidates-figure.tsx` (`.ar-hero-figure`).
- **Scroll reveals:** spread `{...reveal(kind, delayMs, line?)}` onto an element. Kinds: `rise`, `fade`, `wipe`, `type` (stepped wipe; set `[--steps:n]` to the character count), `pop`, `grow-y`. Put reveals on wrappers, not on interactive elements.
- **Figures that draw in:** `data-draw` on the figure box. Stroke-only paths draw, filled shapes pop, and `[data-draw-after]` text fades in after. They redraw when re-shown (tab panels).
- **Proof spine:** `.ar-spine-scroll` draws with the scroll (`animation-timeline: view()`, where supported), and the nodes pop at the same line.
- **Interactions:**
  - Buttons keep their colour and their mark stays put on hover (only the label shuffles); buttons press 1px.
  - Links (`TextLink`): the underline wipes on hover and focus, sliding out to the right and drawing back from the left without moving off its line (`.ar-link-line`).
  - Header nav: the underline sweeps in.
  - CTA arrows nudge right.
  - Button labels shuffle on hover (fine pointer) and keyboard focus, after sui.io's footer links: a random 2…n−2 of the letters flicker, 40ms apart, through 4 random glyphs each (periwinkle, 60ms per flicker), then settle. Mark the button `data-shuffle` and wrap its label in `<ShuffleText>` (`components/ui/shuffle-text.tsx`); `ButtonLink` does both. Driven by `components/motion/shuffle-hover.tsx`, mounted in the root layout.
  - Team portraits zoom 3%.
  - In A7, the "three ways in" rows select the card's tab (shared through `pathway-context.tsx`).
  - The A2 proof DAG builds top-down, one row at a time (`DAG_AT` in `proof-dag-figure.tsx`).
  - The A2 barrier cards and the A5 team cards (ink blocks included) drift up into their staggered places as you scroll (`ScrollDrift`, `components/motion/scroll-drift.tsx`, after webisoft.com/advisory; mounted once in `home-page.tsx`). Each card (in A2, its inner wrapper) has `data-drift` set to 60, 160 or 260px: that offset applies while the card's top is at the viewport's bottom and shrinks linearly to 0 at the top. On from 1024px up, off under reduced motion.
- **Hero figure loop** (`hero/figure-loop.tsx`): after the intro, one candidate moves on every 1.9s (waiting → searching → checked or rejected → waiting). Starting a search sends a dot down its fan line. A checked candidate's line draws to the theorem in one motion, and the theorem's core pulses when it lands. The legend counts are live. Clicking a candidate (or Enter/Space) searches it again, and clicking the theorem re-runs everything; the loop then holds off for 5s. Hover shows a bracket ring and lights that candidate's line. The loop pauses off-screen and in background tabs. Without JS or with reduced motion the loop is off, and Figma's state shows (clicks still work).
- **Small loops:** searching candidates breathe, the terminal cursor blinks, and the route line in A4 marches.

## Rules

- Figma is the source of truth for sizes, colours, spacing and copy (word for word). Figma is read-only.
- One `h1` (hero). Each section: `<Section id labelledBy>` with an `h2`.
- Tokens over raw values. No fixed heights on text containers.
- Visible focus states; hover has a tap equivalent; `prefers-reduced-motion` respected.
- Never push or deploy without being asked.
