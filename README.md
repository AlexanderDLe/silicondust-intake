# SiliconDust Intake Forms

Two standalone intake forms for SiliconDust engagements, served from one Vite build behind a
selector page. Both are client-only: nothing is submitted anywhere. On submit the answers are
formatted into a plain-text block that the respondent copies and sends over.

| Page              | Audience                            | Purpose                                                                     |
| ----------------- | ----------------------------------- | --------------------------------------------------------------------------- |
| `/`               | anyone                              | Selector — pick one of the two forms                                        |
| `/leadgen.html`   | SiliconDust sales / HDGrandSlam MDU | Lead-generation ICP intake — property types, geography, titles, fit signals |
| `/marketing.html` | SiliconDust marketing hire          | AI automation discovery — remit, stack, time sinks, priorities              |

Send someone straight to a form by linking its page directly; the selector is only for when they
have not been told which one to fill.

## Running it

```bash
pnpm install
pnpm dev        # all three pages
pnpm build      # emits dist/index.html + dist/leadgen.html + dist/marketing.html
pnpm lint
```

pnpm only — never npm.

## Structure

```
index.html               entry for the selector
leadgen.html             entry for the lead-gen form
marketing.html           entry for the automation discovery form
src/
├── main.tsx              mounts FormSelector
├── leadgen.tsx           mounts LeadGenIntake
├── marketing.tsx         mounts MarketingIntake
├── FormSelector.tsx      root page — one card per form
├── LeadGenIntake.tsx     lead-gen ICP form
├── MarketingIntake.tsx   AI automation discovery form
├── theme.ts              Mantine theme + brand colors (GREEN, DARK_BG)
├── components/           shared chrome used by BOTH forms
│   ├── IntakeLayout.tsx   AppShell + brand header + hero + body (IntakeShell = no hero)
│   ├── Hero.tsx           dark hero; optional product lockup via the `image` prop
│   ├── BrandHeader.tsx    SiliconDust logo bar
│   ├── SectionCard.tsx    white card with green icon tile
│   ├── SubmitBanner.tsx   dark CTA panel with the submit button
│   └── IntakeSummary.tsx  post-submit screen + copy-to-clipboard
└── lib/
    ├── summary.ts         line() / section() / document() plain-text builders
    ├── useFormDraft.ts    localStorage autosave + restore
    └── clipboard.ts       copy with a fallback for insecure origins
```

Adding a third form means a new `*.html` entry, a new mount file, a form component, a line in
`vite.config.ts`, and an entry in `FORMS` in `FormSelector.tsx` — the chrome comes from
`src/components/`.

## Behavior worth knowing

- **Answers autosave** to `localStorage` as the respondent types, keyed per form
  (`silicondust-leadgen-intake`, `silicondust-marketing-intake`). The draft survives a closed tab and
  is cleared only by "Start over" — deliberately not by submitting, so a respondent who loses the
  summary screen still has their answers.
- **Clipboard copy degrades gracefully.** `navigator.clipboard` is undefined on insecure origins, so
  the copy falls back to a hidden textarea and the button reports real failure rather than claiming
  success. Deploy over HTTPS anyway.
- **The hero product lockup is opt-in.** The lead-gen form passes the HDGrandSlam MDU TV image; the
  marketing form omits it, since that hire's remit likely spans consumer HDHomeRun too.

## Notes

- Brand images are hot-linked from `silicondust.com`. If those URLs move, both heros break.
- No backend, no tests, no deploy config. Any static host works.
