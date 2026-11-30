# 02. How the board runs, screen by screen

**Move** = one tap, one click or one screen of scroll.
**Widths:** desktop is 1280px or more; tablet is 768 to 1279px and follows the desktop layout at a narrower column; phone is 360 to 767px.

## 1. Entry points (where people actually arrive)
| Entry | Who | Lands on | What they need first | Evidence |
|---|---|---|---|---|
| LinkedIn profile link, résumé link, name search | A | / | Name, role, employers, the résumé | E1, E2 |
| A link in a recruiter email, straight to a case | A | /work/... | Role, team and outcome in the doc card above the fold | E3 |
| Google "website developer Bangalore" [ASSUMPTION: a new domain won't rank for months; IA-10] | B | /services/website-development-bangalore | Price, examples, how to start | E4, E6 |
| Google "Spring Boot 3 upgrade" / "SQL tuning" [ASSUMPTION: as above] | C | /services/... | Scope, proof, how to start | E3 |
| Early, realistic entries: LinkedIn posts, WhatsApp shares, JTN members | A, B, D | / or the shared page | The OG card, then the page's first screen | IA-10 |
| A shared link on WhatsApp or LinkedIn | any | any page | Its OG card names the page | none |
| A bad link | any | /404 | A way back | none |

Every page works as a landing page:
- **Nav card, top left:** Career, Work, Services, Contact.
- **Résumé sticky, top right.**
- **Board map: a fifth item in the nav card**, set apart by a pencil divider (ChatGPT design fix 6: the fixed button collided with content on desktop and phone). No fixed or floating control.
- **Below the H1:** a breadcrumb ("Start › Work › People 2.0").

## 2. Start (/), desktop
**First paint (0s): all text is present.** The LCP is the H1, in Kalam.
- **The H1:** the hero box with "Hand me the whole problem. / I analyse it, build it, and take it live." (break after "problem.").
- **The keyword line** as a `<p>` right after the H1 (not inside it; CI checks the H1 text exactly).
- **The two doors:**
  - "Hiring for a role?", hatched, with Career blue arrows. It holds 4 links, in this order in copy and render: Career roadmap, Case studies, Skills and Résumé ("Skills" added 30 Nov 2026, IA-12; ChatGPT asked for the word recruiters scan for).
  - "Have a project?", in ink. It reads "Websites from ₹20,000. / Java work: scope first, then a fixed price." and holds 3 links: Services, Websites I've built, and Tell me the problem.
- **The email line** with "Copy email".
- **Pencil hints:** "scroll to walk the board" and "or zoom out to the whole board".
- **Peeking at the screen edges:** the "Career roadmap ↓" label and the corner of the "Case studies" frame.

**Draw-on (first visit in the tab only, T2-2):**
- 0 to 0.6s: the hero box strokes.
- 0.6 to 1.0s: the arrows.
- 1.0 to 1.3s: the doors.
- 1.3 to 1.5s: the sticky and the hints.
- After that, nothing moves on its own (K15). **The draw-on is K15's single, stated exception:** it plays once per tab on load, takes under 1.5s, and never runs with reduced motion. Coming back, or pressing Back, shows it already drawn.

**I1 (fine pointer only):** a pencil ghost on the nearest door or card within 150px of its edge, opacity up to 0.6, leaning 6px or less.
**I2:** the dot grid pans with scroll.

**Below the fold (1 scroll):**
1. "Where I came from": a mini roadmap strip, linked to /career (career first, IA-7).
2. Two case stickies (People 2.0; Spring Boot 2.x to 3.x POC), each a link.
3. A small "Beyond the day job" frame.
4. The next node: "next: Career roadmap ↓".

## 3. Start, phone (360 to 390px)
Stacked in the same order:
1. The nav card (wordmark plus 4 links in one row; at 360px the links wrap to a second row inside the card, never behind a menu).
2. The résumé sticky.
3. The hero box (the H1 is 34px or more).
4. The arrow, then the career door (full width, hatched).
5. The client door.
6. The email.
7. "next: Career roadmap" with an arrow peeking off the right edge.

Changes from desktop:
- **Board map:** on the phone, "Board map" sits at the left of the Résumé sticky's row (CSS grid row; the link stays after Contact in the DOM, so tab order is skip, Résumé, wordmark, nav, Board map). No second nav row, no fixed circle, target 24px or more (ChatGPT S2).
- **Hints:** none ("scroll" is obvious on a phone). The peeking arrow does that job.
- **Doors:** no I1; the ghost shows on :active and :focus-visible instead.

## 4. The walk (scroll path) and region transitions
**Spine order:** Start → Career → Work → People 2.0 → Spring Boot POC → Beyond → Services → Contact.
**Branch off Career:** /career/skills ("What I bring to the table"). It is a branch, not a spine stop: its breadcrumb is Start › Career › What I bring to the table, "Previous" goes back to Career, and its next node goes to the case studies, as Career's does. On the board map it sits beside Career in Career blue.

**Within a page:**
- Scrolling down reveals each node group, and its strokes draw once as they enter (IntersectionObserver; skipped under reduced motion).
- I2 swaps the marker colour at mid-screen.

**At the end of a page:**
- A drawn arrow runs into a labelled node: "next: {region} →".
- On desktop, the arrow points in the board direction of the next region (right, down or left, from its coordinates). On a phone it always points down.

**Tapping the next node, a door or a nav link:**
- **Navigation:** a normal link.
- **Desktop, with cross-document View Transitions:** the page pans 350ms in the board direction (old page out, new page in, as one camera move). The dot grid travels with it.
- **Phone:** a 250ms vertical slide.
- **Reduced motion, or no support:** an instant page load.
- **Browser support** [check at build]: Chromium 126+ and Safari 18.2+; Firefox falls back to a plain load.

**Back button:**
- It returns to the previous page and its scroll position (browser default).
- No draw-on replay (T2-2).

## 5. Board map
**Open:**
- The Board map button (all pages), or `M` when no field has focus (hint text inside the map: "Press M to open this map from any page").
- With JS: `<dialog>` showModal, plus a 300ms View Transition pull-back. The current region scales out into its place on the whole board.
- Without JS: the button is a plain link to /map.

**Contents:**
- The whole board drawn small: 6 region nodes, each a link with its name.
- The current region carries a hand-drawn "You are here" pin.
- Visited regions get a pencil tick, from sessionStorage, for this tab only.
- DOM order is a plain ordered list of the regions, for keyboards and screen readers.

**No drag-to-pan, and no "Your path so far" redraw** (cut after ChatGPT P0.5, issue 13 and CR3). The map fits the dialog at every size.

**Loading:**
- map.ts prefetches /map on pointerenter or focus of the button, and caches it.
- If the fetch fails or hasn't finished on click, the button follows its link to /map.

**Close:**
- Esc, the "Close map" button, or picking a region.
- Focus returns to the button that opened it. The pull-back reverses.

**Phone:** the same dialog at full screen. The map is laid out vertically in spine order, and nothing pans.

## 6. Element inventory (UX Engineer specs)
| Element | HTML / ARIA | States | Trigger and threshold | Reduced motion | No JS | JS cost (gzip) |
|---|---|---|---|---|---|---|
| Nav card | `<nav aria-label="Main">`, `<a>` ×4, `aria-current="page"` | Current: a hand underline in the region colour. Hover/focus: the pre-drawn ghost at opacity 1, plus a 3px outline | none | No ghost transition | Works | 0 |
| Résumé sticky | `<a href="/resume.pdf" download>`; text "Résumé", then a small "PDF" | Hover/focus: tilts 1° using a pre-drawn variant (a swap, not an animation) | none | No tilt | Works | 0 |
| Doors and cards (I1) | Card = `<article>` with a heading and real links inside; the ghost SVG is `aria-hidden` | Default, near (opacity 0 to 0.6), focus-visible (opacity 1 plus outline), active | Fine pointer; nearest card within 150px of its edge; rects cached on load, resize and scroll | The ghost is static at a 5px offset, with no lean | The ghost shows on :focus-visible and :active only | about 0.45 KB |
| Dot grid drift (I2) | `body::before`, fixed, 100% + 240px tall | none | `animation-timeline: scroll(root)`, translateY 0 to -240px | none | CSS only | 0 |
| Section ink (I2) | `--accent` with `@property`, set per region | Colour changes over 0.4s | IntersectionObserver at rootMargin -45% top and bottom | Instant | Each page's own region colour is the static default | about 0.2 KB |
| Draw-on | Strokes with stroke-dashoffset | Draws once per page per tab (sessionStorage flag) | On entering the viewport | Shown drawn | Shown drawn | about 0.3 KB |
| Next node | `<a>` with visible text "next: Career roadmap" and an `aria-hidden` arrow | Hover/focus: ghost plus outline | none | Instant load | Works | 0 |
| View Transitions | `@view-transition { navigation: auto }`; `view-transition-name` on the board layer | Pan 350ms (desktop) or 250ms (phone) | Same-origin navigation | Off (`@media (prefers-reduced-motion)`) | n/a | 0 |
| Board map | `<a href="/map" id="map-btn">`; JS swaps in `<dialog aria-labelledby>` with the same content, prefetched on pointerenter or focus | Closed, open, "you are here", visited ticks; fetch failed (the link is followed) | Click, or M (not in fields) | No pull-back | /map page | about 0.6 KB (no drag) |
| Copy email | `<button>` next to a mailto `<a>` | The label "Copy email" changes to "Copied" in pencil for 2s; announced with `aria-live="polite"` | Click | Same | Hidden (`hidden` until JS); the mailto remains | about 0.2 KB |
| Contact form | `<form method="post" action="/api/contact">`, labels, `<fieldset><legend>` with radios as chips, honeypot `website` | Default; focus (the underline draws on, plus an outline); invalid (a zigzag underline plus a text error linked with aria-describedby); sending; sent; error; rate-limited | Native validation first | No underline animation | Native POST, then 303 to /contact/sent or /contact/error | about 0.6 KB, optional (in-place states) |
| Character count | `<p>` "0 of 2,000" (aria-live off) | Updates on input | Input event | Same | Hidden | inside the form script |
| Print | `@media print` | Strokes, dots and stickies hidden; one column; URLs printed after links | Print | n/a | Works | 0 |
| Console note | `console.info` | none | Load | n/a | n/a | about 0.1 KB |
| Shortcuts card (T3-3, optional) | `?` opens a small non-modal popover | none | Not in fields | none | Hidden | about 0.2 KB |
| **Total** | | | | | | **about 2.7 to 3.1 KB of the 5 KB budget** (drag removed) |

**Focus order on every page (DOM order):**
1. Skip link ("Skip to the board").
2. **Résumé** (2nd; the sticky comes first in the header's DOM and is placed top-right with CSS `order`).
3. Wordmark.
4. Nav: Career, Work, Services, Contact (Contact is the 7th stop), then Board map (ChatGPT design fix 6: Board map lives in the nav, no fixed button).
5. Main content.
6. Footer.

The résumé sticky is visually top-right but 2nd in the DOM, so it meets the concept rule (résumé within 3 tab stops). Contact is the 7th stop.

**Merge decision MD-1:** the concept rule "résumé and contact within 3 tab stops" becomes "résumé within 3 tab stops; Contact within 7". Contact can't also sit in the first 3 without crowding the nav. ChatGPT agreed (P0.5 §5). **Its phone condition:** on a phone the sticky sits visually under the nav card but before it in the DOM. **Decision:** accept this small visual and DOM mismatch knowingly. The meaning is kept (WCAG 2.4.3), and moving the sticky above the nav would push the H1 down on 360px screens.

## 7. No-JS experience
Everything is readable and reachable:
- **Drawing:** strokes are shown already drawn.
- **Board map:** the button goes to /map.
- **Form:** a native POST with 303 pages.
- **Copy email:** hidden; the mailto link and the selectable address remain.
- **Section ink:** each page uses its own region colour.
- **Drift and transitions:** the drift is CSS (it still works); View Transitions are CSS (they still work where supported).

## 8. Paths, counted
| Path | Moves | Route |
|---|---|---|
| A: role and employers | 0 | Start shows the keyword line and the H1; the career door names the case studies, the roadmap and the résumé |
| A: résumé | 1 | Start → résumé sticky (or the door link) |
| A: one case with his part | 2 | Start → the door's "Case studies" → People 2.0. The doc card (My part, Team) is above the fold. |
| A: from a direct case link back to the résumé | 1 | Sticky |
| B: price | 0 | The client door shows "Websites from ₹20,000" |
| B: live example | 2 | Start → Services and prices → the website service → Reva (3 moves). **Fix MD-2:** the client door adds a third link, "Websites I've built" → /beyond, which makes it 2. |
| B: contact | 1 | Client door → "Tell me the problem" |
| C: proof | 2 | Service page → "Proof: the Spring Boot POC" |
| C: contact | 1 | Service page → "How to start" |

## 9. Test plan for the assumptions (T3-6, 5 people)
**Who:** 2 recruiters (Java backend), 2 Bengaluru small-business owners, 1 Java developer.

**1. 5-second test on Start (phone for the business owners, desktop for the recruiters).** Hide the screen, then ask:
- "What does he do?"
- "What would you click first?"
- "Did anything look like a toy?"

**2. Tasks:**
- Recruiter: "Find what he did on People 2.0, and get his résumé."
- Owner: "Find what a website costs and one he has built, then send him a message."
- Developer: "Find how to book a call."

**3. Measure:**
- moves taken;
- time;
- wrong turns;
- the words they use for the doors.

**Pass bar:** a fix is required when 2 or more people stumble at the same point.

**Assumptions under test:**
- [ASSUMPTION-1] Recruiters read the hatched/outlined legend without help.
- [ASSUMPTION-2] "Hiring for a role?" and "Have a project?" are understood as the two doors.
- [ASSUMPTION-3] The phone map circle labelled "Map" is found.
- [ASSUMPTION-4] Owners accept "scope first" for the Java work (E5 suggests buyers want prices).
