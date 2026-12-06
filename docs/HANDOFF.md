# Cadence — handoff to Claude Code

You are picking up work on **Cadence**, a reflective self-assessment for working adults. Live app: https://cadence-five-zeta.vercel.app (Next.js on Vercel; intended domain `cadence.work`).
You have not been given the app repo in this bundle. Start by locating it, reading its structure, and confirming the stack before changing anything.

## What's in this bundle
- `source-design/` — the original design handoff (static HTML): portrait empty state, OG image, favicon sheet, two emails, and the 25-question "sit" flow (`sit/index.html` is the source of truth for all 25 questions, chapters and input types).
- `reference/cadence-demo.html` — a working, self-contained **demo of the redesigned site** (10 of 25 questions, in-browser only). Treat it as the visual and copy reference. It is not production code.
- This file.

## Goal
1. Redesign the marketing/home experience so a first-time visitor learns what the test is, why it exists, who it's for, and what they receive, before being asked to sit it. The current live site drops people straight into an empty Portrait or the questions.
2. Fix the defects found in review (below).
3. Keep the in-app screens (Portrait, Sit, Choice Sheet) visually consistent with the new home.

## Priority order
**P0 — correctness on the live site**
- Preview chrome shipped: `/portrait` and `/choice-sheet` show `you@example.com` and a Portrait / Choice Sheet / Emails nav. In the source design the header is marked "PREVIEW CHROME — not part of the snippet". Replace with the real product nav (About · Portrait · Choice Sheet) and the signed-in user, or nothing when signed out. Remove `/emails` from the production nav (design-review only).
- Possible head-metadata leak: a page-text fetch of both routes showed `meta-description`, `meta-og:image`, `meta-next-size-adjust` etc. as visible text. **Unverified** (it came from a text summariser). Check the rendered DOM; if real, fix how metadata is emitted (Next `metadata` export / `<Head>`), not with CSS.
- Domain inconsistency: OG/footer use `cadence.work`, nav uses the vercel.app host. Make canonical URLs, OG tags and links consistent; set `metadataBase`.
- `og:title` is "Cadence" while `<title>` is "Choice Sheet — Cadence" on `/choice-sheet`; align titles per route.
- Dates: `/portrait` showed 29 May and `/choice-sheet` 24 May, the design mock said 25 May. Confirm these are real data, not hardcoded.
- `/sit` could not be fetched during review (client error). Check it loads and routes from "Begin Cadence".

**P1 — the sit flow (`source-design/sit/index.html`)**
- Answers are never submitted or stored (no fetch, form, email capture or storage), yet the finish screen promises the sheet "by email". Needs a real submit path: persist the sitting, generate the choice sheet, send the email (see `source-design/emails/choice-sheet.html`). Also persist in-progress answers so a refresh doesn't lose them. **Backend choices are the owner's call — see Open decisions.**
- Ranked-triplet questions are auto-marked answered with the default order, so users can pass without ranking. Require a deliberate interaction or an explicit "Keep this order".
- Add a Back button; today there is none.
- `SCALE_CAPTIONS` is dead code (caption is cleared on click) and its keys mix question indices with scale values. Remove it, or implement scale captions properly.
- The `multi` type is labelled "Multiple Choice" but is single-select. Either make it multi-select or relabel.
- Chapter screen repeats the chapter name ("Chapter I · Test of Tempo" then "Test of Tempo").
- Accessibility: question inputs are plain buttons without group/pressed semantics, focus isn't moved on screen change, ranking relies on drag or tap-to-cycle only (the demo uses explicit up/down buttons, which is better).

**P2 — redesign (see spec)**

## Redesign spec (follow `reference/cadence-demo.html`)

### Design tokens
| Token | Value | Use |
|---|---|---|
| paper | `#F8F6F1` | default background |
| sand | `#ece7da` | alternating band |
| forest | `#243D16` | primary, dark band, buttons |
| deep | `#16260d` | closing band |
| ochre | `#b8893a` | accent: the "now" tick, "Changed" markers, numerals |
| sage | `#c9d6a8` | tick marks and emphasis on dark |
| ink / body | `#1c1c1a` / `#3b3b35` | text |
| rule / mute / soft | `#d8d4c7` / `#6b6b62` / `#8a8a7d` | borders, secondary text |

Fonts: **Cormorant Garamond** (headings, body copy; italic for emphasis), **JetBrains Mono** (numerals), **Helvetica Neue/Arial** (small uppercase labels, buttons; 9–12px, letter-spacing .18–.28em). Buttons: 2px radius, 12px uppercase, .24em tracking. Brand motif: vertical tick marks (the 5×5 grid, one tick "now" in ochre). Respect `prefers-reduced-motion` (the demo disables all animation under it).

### Home page, section by section
1. **Hero** (forest band; header turns forest too): eyebrow "A reflective instrument for working life"; H1 "What your working life reveals about who you *actually* are."; lede; CTAs "Try the demo"/"Begin Cadence" and "Try one question"; a slow pulsing 5×5 tick grid with one ochre tick; stat strip (25 choices · ~8 minutes · 5 chapters · 0 scores).
2. **Try one** (paper): the first real question, live, inline. Selecting an option reveals its observation. Link onward to the full sitting.
3. **The idea** (sand): "Quizzes tell you what you *are*. Cadence shows you what you *choose*." Two paragraphs plus a "typical personality quiz vs Cadence" comparison table.
4. **Who it's for** (paper): three persona rows (Mid-career, New leaders, At a turning point) phrased as the visitor would say them, plus a forest strip: not a score, not a type, not a hiring tool, not clinical.
5. **How it works** (sand): timeline with tick markers — Sit (about 8 min) → Receive (by email, minutes later) → Return (months to a year).
6. **What it asks** (forest): five chapters as a tab list with a detail panel (name, subtitle, what it looks at, sample question); row of the five question formats.
7. **What you receive** (paper): sample sheet entry with observation, beside an "illustrative two sittings" comparison with changed answers marked.
8. **FAQ** (sand): details/summary list.
9. **Closer** (deep): CTA.
Exact copy for every section is in the reference file. Use it as the starting copy, but see "Claims to confirm".

### In-app screens
- Sit intro gains a "How to sit" list (answer as you are now; trust first instinct; alone, no lookups; sheet comes back to compare later).
- Choice Sheet gains a "How to read this sheet" note, and per-answer "Unchanged / Changed since sitting N" once a previous sitting exists.
- Portrait after a sitting: list of sittings with links to each sheet and a Retake action. Empty state is unchanged from the source design.
- Header: forest on the home page, paper elsewhere.

## Claims to confirm before shipping copy
The demo copy makes statements the owner has not verified. Do not ship them as facts without confirmation:
- Target audience (working adults, mid-career/new leaders/turning point) was **inferred** from the live tagline. Confirm or replace.
- "A reflective tool, not a psychometric one; shouldn't be used for hiring or clinical decisions" — positioning, confirm.
- "Choices are harder to flatter than self-ratings" — framed as Cadence's premise, not as research. No study is cited; don't add a citation unless one exists.
- "Who sees my answers?" is a placeholder. Real data handling/privacy copy must be written.
- The per-answer observations in the demo are **template strings**, not analysis. Production observations (the real product's) must come from whatever the live app uses.
- Sample question descriptions per chapter ("what it looks at") were written from the question wording; check they match the intended meaning of each chapter.

## Open decisions (ask the owner; don't guess)
- Where do sittings and answers live (DB, provider)? Auth model (magic link per `emails/magic-link.html`)? Retention and deletion?
- Which email provider sends the sheet and magic link?
- How are observations produced in production (static templates, rules, an LLM)? If an LLM, that is a privacy and cost decision.
- Final domain (`cadence.work`?) and whether vercel.app stays as a preview only.

## Acceptance criteria
- A first-time visitor on `/` can state what Cadence is, who it's for, how long it takes and what they get, without starting the test.
- No placeholder email, preview nav, or raw meta text on any route; canonical/OG/title consistent per route.
- Completing the sit flow persists the sitting and triggers the sheet email; refreshing mid-sitting does not lose answers.
- Ranked questions can't be skipped unranked; Back works; no dead code left from `SCALE_CAPTIONS`.
- Keyboard and screen-reader usable: question options expose pressed/selected state, focus moves to the new heading on each screen change.
- Layout holds from 360px to 1440px with no horizontal scroll; `prefers-reduced-motion` honoured.
- Lighthouse accessibility ≥ 95 on `/`, `/sit`, `/portrait`.

## Known limits of the review that produced this
- The review fetched the live site through a text summariser and could not run it in a browser; visual and metadata findings above should be re-checked in the real DOM.
- The shell could not reach the Vercel host, so no response codes, headers or page weights were measured.
- The demo's 10 questions are a subset (2 per chapter); the production flow keeps all 25 from `source-design/sit/index.html`.
