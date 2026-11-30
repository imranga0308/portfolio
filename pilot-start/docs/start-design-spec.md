# Start page design spec (pilot)

Status: **blocked on locked sources** — `reference/board/start.html`, `board.css`, reference PNGs, and `interaction-demo.html` were not present on the build VM when this pilot was assembled. Values below marked **(from brief)** come from the pilot task; layout, copy, Rough.js seeds, and per-element metrics marked **(from board)** must be filled from the synced board package before fidelity sign-off.

## Palette f (from brief)

| Token | Hex | Use |
| --- | --- | --- |
| paper | `#F5F2EA` | Start screen ground |
| ink | `#1E1E1C` | Primary text, strokes |
| pencil | `#5F5B54` | Secondary, dot grid, hand lines |
| career blue | `#1C5592` | Career region |
| work teal | `#0E6B66` | Work region |
| services ochre | `#8A5A00` | Services region |
| live green | `#256B35` | Live / shipped accents |
| sticky | `#FFE9A8` | Sticky notes |
| résumé peach | `#FFD9B8` | Résumé card fill |

Rules: no purple, no gradients, one region colour per screen, solid fills only.

## Typography (from brief + pilot fonts)

| Role | Family | Weight | Notes |
| --- | --- | --- | --- |
| UI / body | Familjen Grotesk (OFL) | 400–600 | Self-hosted `woff2`, `font-display: swap` |
| Hand / annotation | Kalam (OFL) | 400, 700 | Self-hosted `woff2`, `font-display: swap` |
| Minimum size | — | — | 14px floor (from brief) |

Per-element sizes, line heights, and heading scale: **(from board)** via `start.html` + `board.css` after sync.

## Layout & grid (from board)

- Desktop target width: 1440px screenshot reference `png/ships/start-desktop.png`
- Mobile target width: 390px reference `png/ships/start-mobile.png`
- Card dimensions, gutters, pin/tape/sticky placement: **(from board)**

## Rough.js (from brief)

- Pre-render at build time to inline SVG with **fixed seeds** (from `rough.js`)
- No client-side Rough.js on the shipped page
- roughness, bowing, stroke widths per drawing: **(from board)**

## Motion K15 (from brief)

- Nothing moves on its own (no autoplay, no loops)
- Drawings may shift ≤ 6px (scroll-linked drift only in pilot `board.js`)
- Text never moves
- `prefers-reduced-motion`: disable drift; reduce pencil opacity cap

## Interactions

### I1 — Pencil nearby (from brief + `interaction-demo.html` when synced)

- Radius: 150px to nearest card only (`[data-board-card]`)
- Max opacity: 0.6 (0.4 reduced motion)
- Implemented in `public/scripts/board.js` (target &lt; 5 KB minified)

### I2 — Board drift (from brief)

- Fixed dot-grid layer (`.board-dots`) translated on scroll, ≤ 6px
- `IntersectionObserver` on `[data-board-region]` sets `data-region` on `.board` for section colour **(from board)**

## Accessibility & QA targets (from brief)

- Tap targets ≥ 24px (links ≥ 44px on phone)
- Lighthouse 100 mobile + desktop, axe 0 violations, CLS 0, no horizontal scroll at 360px

## Fidelity loop

1. `npm run sync-board`
2. `PILOT_BOARD_STUB=0 npm run build && npm run preview`
3. `npm run fidelity` → compare to `reference/board/png/ships/*.png`
4. `npm run a11y` / `npm run lighthouse`

## Deviations (pilot scaffold)

| Item | Severity | Cause |
| --- | --- | --- |
| Page copy & card layout | Major | `start.html` not on VM |
| Pixel diff vs board PNGs | Major | Reference PNGs not on VM |
| `board.css` parity | Major | `board.css` not on VM |
| I1/I2 pixel match to interaction sheet | Major | `interaction-demo.html` / PNG not on VM |
| Rough.js inline art | Major | `rough.js` + seeds not on VM |

Infrastructure (Astro base `/ranga`, fonts, tokens, interaction shell, scripts) is in place under `pilot-start/` only.