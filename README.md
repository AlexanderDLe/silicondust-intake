# SiliconDust Intake Forms

Two standalone intake forms for SiliconDust engagements, served from one Vite build behind a
selector page. On submit the answers are emailed to alexl@silicondust.com via Web3Forms and the
respondent gets a simple confirmation — the form is the whole interaction on their end.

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
cp .env.example .env.local   # then paste the Web3Forms key in
pnpm dev        # all three pages
pnpm build      # emits dist/index.html + dist/leadgen.html + dist/marketing.html
pnpm lint
```

pnpm only — never npm.

## Where submissions go

Both forms POST to [Web3Forms](https://web3forms.com), which emails the intake to
**alexl@silicondust.com**. Setup is one step: enter that address at web3forms.com and the access key
arrives by email. Put it in `.env.local` as `VITE_WEB3FORMS_KEY`, and set the same variable on
whatever static host serves the build — it is read at build time, not runtime, so the host needs it
before the build runs.

Without a key every send fails and the respondent lands on the copy-and-send fallback, which is not
what you want anyone to see. Treat the key as required for any deployed build.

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
│   └── IntakeSummary.tsx  post-submit confirmation; copy-to-clipboard on failure only
└── lib/
    ├── summary.ts         line() / section() / document() plain-text builders
    ├── submit.ts          POSTs the finished intake to Web3Forms
    ├── useIntakeSubmit.ts submit / retry / reset state shared by both forms
    ├── useFormDraft.ts    localStorage autosave + restore
    └── clipboard.ts       copy with a fallback for insecure origins
```

Adding a third form means a new `*.html` entry, a new mount file, a form component, a line in
`vite.config.ts`, and an entry in `FORMS` in `FormSelector.tsx` — the chrome comes from
`src/components/`.

## Behavior worth knowing

- **Success is just a confirmation.** No instructions, no wall of text to copy — they submitted, it
  arrived, they are done. The copyable block appears only when the send failed, alongside a retry
  button, where it is the difference between a retry and a lost intake.
- **The send never blocks the respondent.** The confirmation screen appears the moment they submit;
  the POST resolves behind it and the banner updates to sent or failed.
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
- **Submissions can land in Spam.** Web3Forms mails from `notify@web3forms.com`, a shared sender
  across every site using the service, so Gmail judges it on that address's reputation rather than
  ours. The fix is a Gmail filter on `from:notify@web3forms.com` set to "Never send it to Spam".
  Sending from a SiliconDust domain instead requires their paid tier.
- The Web3Forms access key ships in the client bundle — that is how the service is designed, and the
  key only lets someone send mail to the registered inbox. If the forms get scraped for spam,
  restrict the key to your domain or turn on hCaptcha in the Web3Forms dashboard.
