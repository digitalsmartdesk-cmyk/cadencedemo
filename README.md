# Cadence

A reflective self-assessment for working adults. Next.js (App Router) + TypeScript. Implements `docs/HANDOFF.md`
using `design/cadence-demo.html` as the visual/copy reference and `design/source-design/sit/index.html` as the source of the 25 questions.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build   # static export to ./out (GitHub Pages workflow sets the base path)
```

Set `NEXT_PUBLIC_SITE_URL` (default `https://cadence.work`) for canonical/OG URLs (`metadataBase`).

## Routes

| Route | What |
|---|---|
| `/` | Redesigned home: hero, try-one, idea, who, how, chapters, what you receive, FAQ, closer |
| `/sit` | 25-question sitting: Back, resume after refresh, ranked questions need a deliberate action |
| `/portrait` | Empty state, or list of sittings with links and Retake |
| `/choice-sheet[?sitting=n]` | The sheet, with Unchanged / Changed against the previous sitting |

## What changed from the handoff's defect list
- No preview chrome: real nav (About · Portrait · Choice Sheet), no placeholder email, no `/emails` route.
- Metadata via Next `metadata` exports: `metadataBase`, per-route `<title>`, `og:title`, canonical, OG image.
- Dates come from each sitting's stored timestamp, nothing hardcoded.
- Sit: Back button; `SCALE_CAPTIONS` removed; the single-select `multi` type is relabelled "Pick One"; chapter screen no longer repeats the name; options expose `aria-pressed`; focus moves to the new heading on every screen; ranking uses explicit up/down buttons plus "Keep this order".

## NOT done: backend (owner decisions, see `docs/HANDOFF.md` → Open decisions)
Sittings and the in-progress draft are saved in the browser's `localStorage` only, all behind `lib/store.ts`
(`submitSitting`, `loadSittings`, `loadDraft`, `saveDraft`). **No email is sent** and there is no auth, so the finish
screen says the sheet is "saved on this device". To go live, replace those functions with the real store and add the
email trigger (`design/source-design/emails/` holds the templates). Production observations are also undecided:
`lib/content.ts` carries the demo's template strings for 10 of 25 questions; the rest show the answer only, and the sheet says so.

## Copy to confirm with the owner before launch
Target audience (mid-career / new leaders / turning point), the "reflective tool, not psychometric; not for hiring or
clinical decisions" positioning, the "choices are harder to flatter" premise (no citation, by design), the per-chapter
"what it looks at" text, and the FAQ answer to "Who sees my answers?" (currently describes only this build).

## Not verified
Lighthouse scores were not run. Layout was checked for horizontal overflow at 360 / 768 / 1440px, and the full sit → sheet → portrait flow
was exercised in headless Chromium. Fonts load from Google Fonts at runtime.

## Hosting on GitHub Pages (custom domain)
`.github/workflows/pages.yml` builds the static export and deploys it to `https://cadence.quizykoo.online/`.
One-time setup:
1. **DNS** (at the registrar for `quizykoo.online`): add a `CNAME` record, host `cadence`, value `digitalsmartdesk-cmyk.github.io`.
2. Repo **Settings → Pages**: Source = **GitHub Actions**; Custom domain = `cadence.quizykoo.online`; then tick **Enforce HTTPS** once the certificate is issued.

To host at `https://<owner>.github.io/cadencedemo/` instead, build with `NEXT_PUBLIC_BASE_PATH=/cadencedemo` and `NEXT_PUBLIC_SITE_URL=https://<owner>.github.io`.
