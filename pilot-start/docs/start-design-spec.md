# Start page design spec (decoded from locked board)

Source: `reference/board/pages-ships/start.html`, `reference/board/assets/board.css`, `reference/board/assets/board.js`, `02-board-flow.md`, `png/ships/start-*.png`, `interaction-sheet.png`.

## Palette f (no purple, no gradients)

| Token | Hex | Usage on Start |
| --- | --- | --- |
| `--paper` | `#F5F2EA` | Page background |
| `--dot` | `#D6D0C2` | Dot-grid points |
| `--ink` | `#1E1E1C` | Primary text, default strokes |
| `--pencil` | `#5F5B54` | Secondary text, dashed rules, ghosts |
| `--career` | `#1C5592` | Career region strokes, roadmap, door1 border |
| `--work` | `#0E6B66` | Work hatched fills (other pages) |
| `--services` | `#8A5A00` | Services region |
| `--live` | `#256B35` | “Went live” ellipse in legend |
| `--peach` | `#FFD9B8` | Résumé sticky fill |
| `--accent` | dynamic | Link underlines; Start ships with `#1E1E1C` on `<html>` |

## Typography

| Element | Family | Weight | Size / line-height |
| --- | --- | --- | --- |
| Body | Familjen Grotesk (`--read`) | 400 | 18px / 1.55 (17px phone) |
| H1 (hero) | Kalam (`--hand`) | 700 | clamp(36px, 4.6vw, 62px) / ~1.1 inline on Start |
| H2 | Kalam | 700 | 36px desktop · 30px phone |
| H3 | Kalam | 700 | 27px desktop · 24px phone |
| Wordmark | Kalam | 700 | 26px |
| Nav links | Familjen Grotesk | 600 | 18px |
| Résumé sticky label | Kalam | 700 | 28px desktop · 22px phone |
| Hero keyword line `.kw` | Familjen Grotesk | 400 | 19px, `--pencil` |
| Footer | Familjen Grotesk | 400 | 16px, `.slabel` 14px |

`font-display: swap` on all `@font-face` rules (OFL woff2 in `/ranga/assets/fonts/`).

## Layout & grid

- **Max content width:** 1240px (`.wrap`, `footer.foot`).
- **Page padding:** 28px 40px 120px desktop · 16px 16px 110px phone.
- **12-column board grid:** `gap: 40px 44px` (30px phone, single column).
- **Hero:** full-width card, padding 46px 56px 34px (inline).
- **Door row:** career door `span 7`, project door `span 5`.
- **Cards:** default `span 6`; `.wide` full width; `.small` `span 5`; quote card `span 6`.

## Rough.js drawing system

Client `board.js` + `rough.js` (fixed `seed` counter from 7). Attributes on nodes:

| `data-r` | Stroke / fill | Typical `data-c` | `data-w` |
| --- | --- | --- | --- |
| `heavy` | Thick rectangle | `ink`, `career` | 2.6–3 |
| `ink` | Standard ink box | — | 1.8–2.2 |
| `box` | Region box | `career` | default |
| `sticky` | Peach fill + ink stroke | — | résumé |
| `note` | Pinned card (fill + pin dot) | — | testimonial |
| `dash` | Dashed rect | `pencil` | next node |
| `hatch` | Hachure fill + border | region color | legend |
| `btn` | Copy-email outline | `ink` | — |
| `ul` | Hand underline | `pencil` | “Hiring…” title |

Rotations: `data-rot` in degrees (résumé 3°, cards ±1.5° / −0.8°).

Figures: `data-fig="heroarrows"`, `roadmini` — SVG paths drawn in `board.js` with dedicated seeds (800, 210).

## Motion (K15)

- Nothing moves on its own after load except reader-driven I1/I2.
- **I1:** `.card[data-i1]` — pointer within 150px → CSS vars `--near` (≤0.6), `--dx`/`--dy` (≤6px). Ghost SVG in `.ghost`. Disabled for coarse pointer except `:focus-visible`/`:active`.
- **I2:** `body::before` dot grid — `animation-timeline: scroll(root)` translates 0 → −240px; disabled when `prefers-reduced-motion`.
- **Text never moves** (only rough layers / ghosts).
- Draw-on on first visit is specified in `02-board-flow.md` (pilot defers to shipped `board.js` ready overlay).

## Interactions sheet

- Focus: 3px ink outline, 4px offset (shared rule in `board.css`).
- Copy email: `data-copy` button unhidden by JS; label becomes “Copied” for 2s.
- Section ink via `--accent` on `<html>` (Start default ink).

## Breakpoints

- Phone: `max-width: 767px` — single column, `.hide-m` hidden, `.hide-d` shown for next-arrow.
- Desktop: `min-width: 768px`.

## Pilot build mapping

- Astro `base: /ranga`, static output.
- Locked body HTML from `start.html`; styles/scripts served from `public/assets/` (prepared at build).
- Fidelity targets: `png/ships/start-desktop.png` (1440×2311), `start-mobile.png` (390×3484).