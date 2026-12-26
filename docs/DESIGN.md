# Design: yusuf.foldlabs.pro

Structure: [information-architecture.md](information-architecture.md). Copy:
[voice.md](voice.md).

The site has 4 presentation modes, and a visitor chooses one. This page covers what they share, how
they differ, how the default was chosen, and how to add or remove one.

## The idea

One message, everywhere: "I build backends that know what to do when things go wrong". It is the
home headline, the first line of the GitHub profile, the share image and the search description.
About opens with who I am instead, because a visitor has usually read the headline by then. The same
thread runs back to a fire detector: deciding when to sound the alarm when a missed fire costs more
than a false one.

The idea is shown, not only said: a short "When things go wrong" list on each project page, and
demos that let a visitor cause the failure.

## Who it is for

In this order: employers hiring a backend engineer, contract clients, FoldLabs customers. All three
get a route in "Work with me"; employers get the first and largest. Routes are worded from the
visitor's side ("Hiring a backend engineer?") and never claim I am looking or available.

## Four modes, one site

Every page is built once. `data-design` on `<html>` says which mode is on, and a mode is one
stylesheet in `frontend/app/designs/`. The words, their order, the drawings and the demos are the
same in all 4.

| | Mono | Minimalistic | Product | Editorial |
|---|---|---|---|---|
| **Idea** | A specification sheet | One thing at a time | A product site | A newspaper |
| **Type** | Schibsted Grotesk, with IBM Plex Mono for labels | Commissioner | Instrument Sans | Piazzolla, with Libre Franklin for labels and controls |
| **Colour** | Black, white and greys | Light grey and 1 orange | Cool grey, white cards, 1 colour for each project | Paper, ink and 1 teal |
| **Page** | Titles stay in the margin while their section goes by | 1 column on 1 left edge, with no cards and no rules | Cards, and the demo beside the headline | A masthead, ruled columns, numbered figures |
| **Drawings** | 1 black panel on a page. Hatching means done again | No frame | In the colour of their project | Between 2 rules, and named in the text |
| **Motion** | 1 line runs from the headline to the demo. A row turns black under the pointer | Slow fades. What you point at stays, and its neighbours step back | Cards come up as they are reached, and rise under the pointer | None, apart from the demos |

### How it works

- `data/designs.ts` lists the modes and names the default.
- `lib/boot.ts` runs before the first paint. The mode comes from `?design=` in the address, then from
  the last visit, then from the default. So a link can open a page in one mode:
  `/work/rixl?design=product`.
- `lib/design.ts` changes the mode in place. Nothing reloads, and what you were reading stays where
  it was.
- `app/styles/tokens.css` is the contract: colour, type, space, shape, drawings and motion. It also
  hands the colours to Rixl UI, so its buttons, tabs and sliders change with the page.
- `app/styles/parts.css` builds every part from those tokens. It sits in a CSS layer, so a mode always
  wins over it.
- `app/designs/<id>.css` fills in the tokens and lays the parts out its own way.
- Demos and drawings lay themselves out by the room they are given (container queries), because each
  mode gives them a different amount.
- `data-design` works on any element. The previews on the opening screen carry it, so each one is drawn
  from its own mode's tokens.

No component asks which mode is on, except the switcher and the opening screen. If a drawing needs to
look different, it reads a token.

### What every mode has to keep

- Every page, contribution, demo and drawing. A mode may lay a part out differently, or drop a
  repeated ornament, but not leave content out.
- Text at 4.5:1 or more on every fill, and the edge of a control at 3:1, in light and dark.
- No headline above 52px, and nothing below 12px.
- Touch targets of 44px.
- The switcher's size and place, so a visitor can go from one mode to the next without looking for it.
- Colour is never the only sign. A caption or a label says it too.
- Everything still under `prefers-reduced-motion`, and everything visible without JavaScript.

### Adding one

1. Add a line to `data/designs.ts`. The switcher and the opening screen follow it.
2. Add its fonts to `app/fonts.ts` with `preload: false`, and to `--all-faces` in `tokens.css`, which is
   the list fetched ahead of a switch.
3. Copy `app/designs/mono.css`, the shortest one. Change the tokens first, then the layout. Import it in
   `app/globals.css`.
4. Add its name to the rules in `parts.css` that mark the switcher's active option, and draw its
   preview in `components/intro/Miniature.module.css`.

### Keeping one

1. Make it `DEFAULT_DESIGN`, and delete the others from `data/designs.ts`, `app/designs/`, `globals.css`,
   `app/fonts.ts` and `--all-faces`.
2. Delete `components/DesignSwitch.tsx`, `components/intro/` and `lib/intro.ts`, their lines in
   `Header.tsx` and `layout.tsx`, and the `.strip` and `.switch` rules in `parts.css`. Set `--strip-h`
   to `0px`.
3. Delete the design and intro lines from `lib/boot.ts`. In `lib/design.ts` keep `atOnce` and
   `matchBrowserBars`: the theme button uses them.

## The opening screen

On a first visit, the home page opens with a question: "How would you like to experience my work?"
Under it is the home page 4 times, small, once in each mode (`components/intro/`).

- **Choosing one** grows that preview into the page. **Left alone,** the default opens after 5 seconds,
  and a line filling on its preview shows the time.
- Pointing at a preview, or reaching one with the keyboard, puts the whole screen in that mode and
  stops the clock. It starts again from 0 when you leave, scroll or touch.
- **One record.** The mode is kept in `localStorage` as `design`, whether it was chosen here, opened by
  itself or picked in the switcher. So the question comes once, and the ways to change mode can't
  disagree.
- It never stands in front of an inner page, a link that names a mode or a place on the page, or a
  crawler. A browser that blocks storage would be asked every time, so it isn't asked at all.
- **"Design"** in the strip above the header brings it back from any page, and the page shrinks into its
  own preview. Escape returns to it. `/?choose` opens the same screen from an address.
- The previews are links to `?design=<id>`, so they work before React has started. If the code never
  arrives, the page shows after 9 seconds. Without JavaScript the page is simply there.
- With reduced motion nothing grows or fades.

## How the default was chosen

All 4 were built in full first. Then they were scored on the finished pages, with Busha, Rixl and the
other project pages counting as much as Home. There are 8 criteria: overall quality, professional
presentation, type and readability, hierarchy, how well the work is shown, fit across companies,
desktop and phone, and motion. Each is out of 10, so a total is out of 80.

The scores come from AI reviewers, each in a role such as staff engineer, design director or hiring
manager. What they found was fixed between rounds.

| Round | Mono | Editorial | Product | Minimalistic |
|---|---|---|---|---|
| 1, with 4 reviewers | 60.8 | 62.8 | 59.5 | 49.8 |
| 2, with 3 new ones | 62.0 | 59.0 | 54.3 | 47.3 |
| 3, with the same 3 | 64.7 | 63.7 | 58.7 | 58.7 |

**Mono is the default.** It led the last 2 rounds, and 5 of those 6 reviews would open with it. The lead
over Editorial is small, 1 point in the last round. What decided it:

- Every contribution, decision and failure starts at the same edge, with the section's title still in
  view. Hierarchy scored 8.7 against 7.7.
- Black and white suits a bank, a video platform or an infrastructure team. Fit scored 8.0 against 7.3.
- It downloads the least: 66 KB of fonts, against 199 KB.

Editorial reads better (8.3 against 7.7 for type) and looks the most like one person's own site, so it is
the one to try next.

To change it, change `DEFAULT_DESIGN` in `data/designs.ts`, and move `preload: false` in `app/fonts.ts`.

## Type

Every typeface is open source, served from this site by `next/font`. Six paid faces were compared
(National 2, Söhne, GT America, Suisse, Untitled Sans, Diatype). None was clearly better here, and
their licences don't suit font files in a public repository.

Only the default mode's fonts are preloaded. The others are fetched when the opening screen shows them, or
when someone reaches for the switcher, so everyone else downloads only what they see. Mono type is for
labels and never carries a sentence.

## Length

People scan: they read 20 to 28 percent of a page's words (NN/g). The home page works at three
depths: the headline, the project names, and the demos.

## The home page

1. **Hero:** portrait, one line on who I am, the headline, "Email me", then "See the work". One quiet
   line sends contract and design customers to "Work with me". The header's Email button is an outline
   on this page only, so the hero has one primary button.
2. **One main demo,** with a tab for each of video, payout and upload.
3. **Selected work:** Busha, Rixl, Eazyfit, each with a drawing of the work and not of the company.
4. **Problems I've worked on:** the breadth, as questions a visitor may have had too. Each one links to
   the project that answers it (`data/problems.ts`).
5. **More work, as rows,** then the engineering notes, each with its small drawing.
6. **Experience by year.** A current role runs to a dot at the right edge; an ended one stops.
7. **Work with me:** the three routes, then contact links.

## A project page

The same order everywhere: what it is and what I did, kept apart. Then one demo or drawing, the
problem, the contributions with the kind of engineering each one is, the decisions, and what happens
when things go wrong.

## Drawings

Each kind of work gets its own kind of drawing, and only where it explains more than the text.
`app/work/[slug]/exhibits.tsx` says which drawing belongs to which page and contribution.

| Drawing | What it explains | Where |
|---|---|---|
| Video demo | A crashed worker costs one range | Home, /work/rixl |
| Payout demo | An unclear answer is not a failure | Home, /work/remittance-ledger |
| Upload demo | A dropped upload carries on | Home |
| Versions | A business stays verified while a document is replaced | Home, /work/busha |
| Ladder | One source, cut once and encoded at every size | Home, /work/rixl |
| Escrow | Two payouts, and a repeated event that pays nothing | Home, /work/eazyfit |
| Merge | What there was to run before a move, and after it | /work/paymax |
| Flow | The steps of a review, a bill or a transfer, with what happens when each fails | /work/busha, /work/rixl, /work/remittance-ledger |
| History | Who did what, and when | /work/busha |
| Measure | The photos, and the measurements estimated from them | /work/eazyfit |
| Modules | My share of the commits in each module, counted | /work/paymax |
| Passing | A permission handed on, and a request that is refused | /work/babit |
| Pipeline | One path for every file | /work/bloom-parser |
| Alarm | When to sound it | /about |

- Real screenshots, or a drawing of something the work does. No decoration.
- Simulations say they are simulations, and examples say they are examples.
- Lines, finished work, work in progress and work done again each have a token (`--fig-*`), so every
  drawing changes with the mode.

## The dot

The dot in the logo is the one idea every page shares. It is a signal: it runs, meets a fault, then
goes round, tries again, stops or waits. Each mode gives it its own accent colour.

- **Titles** end in it (`Dot.tsx`). On the home page it is the full stop of the headline.
- **The line** on the home page runs from that full stop to the demo (`SignalLine.tsx`), where a worker
  crashes and another takes its range. It plays once a visit, only while on screen. Only Mono draws
  it, from 1184px.
- **"When things go wrong"** draws a failure as three stops, where there is a recovery to draw
  (`Track.tsx`, data in `data/work.ts`). The dot takes a detour or goes back and tries again. The drawing
  says only what the sentence beside it says. Replay runs it again.
- **A link into a project page** leads to one contribution, and its title ends in the dot (`data-led`, set
  in `Reveal.tsx`).
- **About** has the question behind it, as a fire alarm with a movable threshold (`Alarm.tsx`). The
  values are made up and the page says so.
- **Notes** each have one small drawing of their idea (`NoteGlyph.tsx`).

**The mark** is the YA monogram with the dot (`LogoMark.tsx`). The favicons and the share image in
`frontend/public/` are drawn from the same paths. They stand for all 4 modes, so they keep the logo's own
orange dot.

## Motion

A state change moves; nothing moves to decorate. A mode sets the times and distances, or turns a
kind of entrance off (`app/styles/motion.css`). A demo starts once most of it is on screen, so the
failure is never missed. Demos and failure lines run once, then on request.

No headline fades in, on a page or on the opening screen. It is the largest thing on the first screen, and
hiding it at first made a slow phone wait a second longer for it.

## React and Rixl UI

Pages are server components and are prerendered. Only the demos, the header, the switcher, the
opening screen and the career chart send code to the browser.

- Used: Button, Tabs, Dialog, Slider and Breadcrumb, all imported from `components/ui.tsx`.
- Buttons go through `Action`: 44px high, because Rixl's largest is 40px.
- A plain `#` link adds a history entry Next's router ignores, which breaks Back. `Reveal.tsx` hands
  those entries over.

## Print

Printing shows every section in Mono and in light colours, without controls or replay buttons
(`app/styles/print.css`; `lib/boot.ts` puts Mono on for the print and takes it off again). About becomes
a one page CV: contact line, roles, degree.
