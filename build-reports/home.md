# Landing page (`/`) — build report

**Status:** done, with open items below.
**Figma:** Direction A (3114:3722). Built the first option of each section; the "· 2" alternates (A1 Hero 2, A4 Proof 2, A6 Trust 2) are not built.

## Breakpoints
- Desktop 1440: from design. Every section measured within 0–2px of Figma. Full page is 8523px tall; Figma is 8524.
- 1024–1439: desktop composition, scaled (derived).
- Tablet 768, phone 375/320: derived, no design (rules in `CLAUDE.md`).
- No horizontal overflow at 320, 375, 768, 1024, 1280, 1440 and 1920 (Chromium), or at 375 and 1440 in WebKit. No console errors or failed requests.

## Sections
| Section | Module | 1440 |
|---|---|---|
| Header + A1 Hero | `components/layout/site-header.tsx`, `modules/home/sections/hero` | matches |
| A2 Why it matters | `sections/why-it-matters` | matches (≤1px) |
| A3 How it works | `sections/how-it-works` | matches (≤2px; ELF byte rows 8px wider, font metrics) |
| A4 Proof & artifacts | `sections/proof` | matches (≤2px) |
| A5 Team | `sections/team` | matches (≤1px) |
| A6 Trust & open science | `sections/trust` | matches (≤1px) |
| A7 Get involved (+ tab states) | `sections/get-involved` | matches (≤1px); one accessible tabbed card |
| A8 Footer | `components/layout/site-footer.tsx` | matches (≤1px) |

## Decisions
- **Halftone clouds, green plates and code tiles:** these use Figma's 2x PNG exports, which have the risograph shader baked in. The live shader needs WebGPU + HTML-in-Canvas, and browsers don't support that yet. Where an export baked the stepped mask corner in flat paper colour, that corner was made transparent.
- **Diagrams:** each is a typed SVG component composed from Figma's vector exports. Their labels are HTML text.
- **Ink panels:** plain `bg-ink`. Figma's 5% dot texture was left out everywhere except the team band.
- **Fonts:** Season Mix Regular, Season Sans SemiBold and Paper Mono Regular/Medium were copied from other local projects. Geist is loaded via `next/font/google`.

## Open items / needs from you
- **Season Mix Italic** file is missing, so "every input?" uses a synthesized italic. Season Sans **Bold** is also missing, so the logo uses SemiBold. A Paper Mono **SemiBold** is needed for the 10px tags, which use Medium for now.
- **Real URLs:** the nav "Blog", the LinkedIn links, careers, legal and the blog are `#`. The generic GitHub CTA points to `https://github.com/` (set it in `src/config/site.ts`).
- **Researchers email form:** it doesn't submit anywhere yet; it needs a mailing-list endpoint.
- **Motion:** Figma specifies none. A subtle motion layer was added on request; see "Motion" in `CLAUDE.md`. It was checked in headless Chromium at 1440 and 375 (no console errors, no horizontal overflow), with reduced motion on, and with JS off. The scroll-drawn spine needs `animation-timeline` (Chrome/Edge, Safari 26). Firefox shows the spine fully drawn.

## Not verified
- Real-device iOS Safari (only WebKit in Playwright).

Screenshots: `build-reports/home-1440.png`, `build-reports/home-375.png`.
