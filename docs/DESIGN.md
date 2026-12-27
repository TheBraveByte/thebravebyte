# Design: yusuf.foldlabs.pro

Structure: [information-architecture.md](information-architecture.md). Copy:
[voice.md](voice.md).

The site has one design, called Product. For part of 26 December 2026 it had 4, and an opening screen
asked visitors to choose one. The other 3 are switched off, not deleted. This page covers the design, why
it was chosen, and how to bring another one back.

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
visitor's side ("Hiring a backend engineer?").

I am available for remote roles and for contract work. The site says so in 4 places, so change all 4 when
it stops being true: `app/page.tsx`, `app/about/page.tsx`, `components/home/WorkWithMe.tsx` and the
printed contact line in `components/SocialLinks.tsx`.

## Product

| | |
|---|---|
| **Idea** | A product site: the work itself comes first, running, beside a sentence about it |
| **Type** | Instrument Sans for everything |
| **Colour** | Black, white, and 1 colour for each company I worked for, in 3 shades. See [Colour](#colour) |
| **Page** | From 1100px the demo stands beside the headline, and the recent roles end level with it. A card is something to open or to try. Everything else is a list with lines |
| **Drawings** | On the pale shade of their company's colour. My own projects are drawn on grey |
| **Motion** | Cards come up as they are reached. What opens rises a little under the pointer |

### How it works

- `app/styles/tokens.css` is the contract: colour, type, space, shape, drawings and motion. It also
  hands the colours to Rixl UI, so its buttons, tabs and sliders match the page.
- `app/styles/parts.css` builds every part from those tokens. It sits in a CSS layer, so a design always
  wins over it.
- `app/designs/product.css` fills in the tokens and lays the parts out.
- Demos and drawings lay themselves out by the room they are given (container queries).
- No component asks which design is on. If a drawing needs to look different, it reads a token.

### What it has to keep

- Text at 4.5:1 or more on every fill, and the edge of a control at 3:1, in light and dark.
- No headline above 52px, and nothing below 12px.
- Touch targets of 44px.
- Colour is never the only sign. A caption or a label says it too.
- Everything still under `prefers-reduced-motion`, and everything visible without JavaScript.

## Colour

Black, white and grey are mine: the words, my own buttons, my own projects, and the end of every page. A colour is a
company I worked for, always the same one. The colours are in `app/designs/product.css`, under each company's name
in `data-project`.

| Shade | Where it goes |
|---|---|
| **Deep** | Where I say what I did, under white words: half of a large card, and the top of a company's page and its note |
| **Pale** | Under the drawings of that work, and under a small card that opens it |
| **Bright** | Marks on the deep shade, and every mark in the dark theme |

| Company | Deep | Pale | Bright |
|---|---|---|---|
| Busha | `#025936` | `#dcf4e5` | `#63d99b` |
| Rixl | `#1b44ae` | `#e4edfe` | `#98baff` |
| Eazyfit | `#851b55` | `#fde6ef` | `#f79ec5` |
| Paymax | `#8f4102` | `#fee8da` | `#ffb481` |

babit, bloom-parser and the remittance ledger are my own, so their deep shade is black and their pale one is grey. The
colours were picked for this site and don't come from the companies' brand guides. In the dark theme the pale shade is
made from the deep one.

- **White keeps the companies apart.** The colours of 2 companies never touch.
- **Black is the end of every page,** where a visitor can reach me. The card for employers is the one white card on
  it. In the dark theme the end is a lighter grey, so it still shows where the page stops.
- **A page opens on its own colour and ends on the next one's,** so the way on already looks like the page it
  leads to.
- **Red is only for what went wrong.** A safe way out of a failure is not red.
- **What opens has an arrow, or a line under it.** The name of the company stands beside its colour every time.

### Why it is like this

Until 27 December 2026 every page was white cards on a cool grey, and a project's colour was only in small marks:
its name, its drawings and its buttons. All sections weighed the same, and one project's page looked much like
another's. Three things changed after reviewers, all AI, had used the first versions:

- **7 colours became 4.** Each of my own projects had one too. No olive or slate stayed clean at that depth, and
  babit's blue-green was close to Busha's green. Black for my own work is calmer, and it gives a colour one meaning.
- **The demos on Home stand on the pale shade.** On the deep one they took the eye before the headline did, and the
  red mark of a failure turned pink.
- **Contributions, decisions and failures were grey boxes.** They looked like cards that open and didn't, so they
  became lists.

### A colour for a new company

1. Take a hue away from the other 4. In `product.css`, give it a deep, a pale and a bright shade, and add its name to
   the list that makes the pale shades of the dark theme.
2. Deep: white words at 7:1 or more. Pale: `--p-ink-3` at 4.5:1 and `--p-strong` at 3:1. Bright: 4:1 or more on
   the deep shade.
3. Look at it in the dark theme too, and beside its neighbours on Home and on /work.

Measured on 27 December 2026, over both themes, the lowest are: words on a deep shade 5.2:1, small grey words on a
pale one 4.9:1, the edge of a control 3:1. A link under the pointer stays above 5.6:1.

## Why Product

All 4 designs were built in full first. Then they were scored on the finished pages, with Busha, Rixl and
the other project pages counting as much as Home. There are 8 criteria: overall quality, professional
presentation, type and readability, hierarchy, how well the work is shown, fit across companies,
desktop and phone, and motion. Each is out of 10, so a total is out of 80. The scores come from AI
reviewers, each in a role such as staff engineer, design director or hiring manager.

| Round | Mono | Editorial | Product | Minimalistic |
|---|---|---|---|---|
| 1, with 4 reviewers | 60.8 | 62.8 | 59.5 | 49.8 |
| 2, with 3 new ones | 62.0 | 59.0 | 54.3 | 47.3 |
| 3, with the same 3 | 64.7 | 63.7 | 58.7 | 58.7 |

**Mono scored highest, and Product was still chosen.** The site opened in Mono at first. After seeing all 4
live, the owner asked for one design, with no choice for a visitor to make, and liked Product most. The
reasons for it:

- Its first screen shows the work. The demo runs beside the headline, where the others start with words. The
  reviewer who read as a hiring manager said that it shows the work sooner.
- Each company has its own colour, so it is clear on every page whose work it is.
- It is the closest to Rixl UI, which the controls come from.

What the reviewers held against it was fixed before it became the only one: empty space beside the demo,
headings that didn't line up, a headline that changed size between widths, a pill on every problem, a card
for every failure, and slow fades. It hasn't been scored since.

## The other 3 designs, switched off

| | Mono | Minimalistic | Editorial |
|---|---|---|---|
| **Idea** | A specification sheet | One thing at a time | A newspaper |
| **Type** | Schibsted Grotesk, with IBM Plex Mono for labels | Commissioner | Piazzolla, with Libre Franklin for labels and controls |
| **Colour** | Black, white and greys | Light grey and 1 orange | Paper, ink and 1 teal |
| **Page** | Titles stay in the margin while their section goes by | 1 column on 1 left edge, with no cards and no rules | A masthead, ruled columns, numbered figures |
| **Motion** | 1 line runs from the headline to the demo. A row turns black under the pointer | Slow fades | None, apart from the demos |

Every page is built once. `data-design` on `<html>` says which design is on, and a design is one stylesheet
in `app/designs/`. The words, their order, the drawings and the demos are the same in all of them. The
lines that load the other 3 are commented out, and `rg -i "switched off"` in `frontend/` finds each place.

### Showing another one instead

1. `data/designs.ts`: uncomment its line, comment out Product's, and make it `DEFAULT_DESIGN`.
2. `app/globals.css`: uncomment its `@import`.
3. `app/fonts.ts`: uncomment its fonts and put them in `fontVariables`. Take `preload: false` off them.
4. `app/layout.tsx` and `public/site.webmanifest`: change the browser colours to its ground.
5. For Mono, uncomment `SignalLine` in `components/home/WorkExhibit.tsx`, its line from the headline to the
   demo. For Editorial, use the portrait's other `sizes`, which are beside it in `app/page.tsx`.

### Letting visitors choose again

1. Do the steps above for each design, but keep Product's lines and its place as the default. Fonts of any
   design but the default need `preload: false`.
2. `app/globals.css`: uncomment `switcher.css`.
3. `components/Header.tsx`: uncomment `DesignSwitch`, the strip above the header.
4. For the opening screen as well: `app/layout.tsx`, uncomment `Intro`, and in `lib/boot.ts` uncomment
   `first` and write `choose + first`.

With 2 or more designs in `data/designs.ts`, `lib/boot.ts` picks one before the first paint: from `?design=`
in the address, then from the last visit, then the default. `lib/design.ts` changes it in place, without a
reload.

### Deleting them

Delete `mono.css`, `minimal.css` and `editorial.css`, `app/styles/switcher.css`, `components/DesignSwitch.tsx`,
`components/intro/`, `lib/intro.ts`, `components/home/SignalLine.tsx` and its stylesheet, and the lines that
`rg -i "switched off"` finds. In `lib/design.ts` keep `atOnce` and `matchBrowserBars`, which the theme button
uses. `WorkExhibit.tsx` takes its `Phase` type from `SignalLine.tsx`, so move that first.

## Type

Instrument Sans is open source and served from this site by `next/font`: 1 file, 30 KB. Six paid faces were
compared (National 2, Söhne, GT America, Suisse, Untitled Sans, Diatype). None was clearly better here,
and their licences don't suit font files in a public repository.

## Length

People scan: they read 20 to 28 percent of a page's words (NN/g). The home page works at three
depths: the headline, the project names, and the demos.

## The home page

1. **Hero:** portrait and role, the headline, what I do at Busha and Rixl, "Email me", then "See the work".
   One quiet line says I am available, and takes contract clients to "Work with me". From 1100px my
   recent roles stand at the foot of it. The header's Email button is an outline on this page only, so
   the hero has one primary button.
2. **One main demo,** with a tab for each of video, payout and upload.
3. **Selected work:** Busha, Rixl, Eazyfit, each with a drawing of the work and not of the company.
4. **Problems I've worked on:** the breadth, as questions a visitor may have had too. Each one links to
   the project that answers it (`data/problems.ts`).
5. **More work,** then the engineering notes, each with its small drawing.
6. **Experience by year.** A current role runs to a dot at the right edge; an ended one stops.
7. **Work with me:** the three routes, then contact links.

## A project page

The same order everywhere: what it is and what I did, kept apart. Then one demo or drawing, the
problem, the contributions with the kind of engineering each one is, the decisions, and what happens
when things go wrong. These are lists, with a line between one thing and the next. On a wide screen the
titles stand on the left and the words on the right, with a drawing under the words it explains. The page ends with
the way to the next project, then a card for someone who is hiring.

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
  drawing follows the design.

## The dot

The dot in the logo is the one idea every page shares. It is a signal: it runs, meets a fault, then
goes round, tries again, stops or waits. It has the colour of the text, and on a company's page the
colour of that company.

- **Titles** end in it (`Dot.tsx`). On the home page it is the full stop of the headline.
- **"When things go wrong"** draws a failure as three stops, where there is a recovery to draw
  (`Track.tsx`, data in `data/work.ts`). The dot takes a detour or goes back and tries again. The drawing
  says only what the sentence beside it says. Replay runs it again.
- **A link into a project page** leads to one contribution, and its title ends in the dot (`data-led`, set
  in `Reveal.tsx`).
- **About** has the question behind it, as a fire alarm with a movable threshold (`Alarm.tsx`). The
  values are made up and the page says so.
- **Notes** each have one small drawing of their idea (`NoteGlyph.tsx`).

**The mark** is the YA monogram with the dot (`LogoMark.tsx`). The icons in `frontend/public/` are drawn from
the same paths in the site's own colours. The share image, `og.png`, is the first screen again: the
headline, and a worker that crashes while another takes its range, on the deep blue of that company.

## Motion

A state change moves; nothing moves to decorate. A design sets the times and distances
(`app/styles/motion.css`). A demo starts once most of it is on screen, so the failure is never missed.
Demos and failure lines run once, then on request.

The headline doesn't fade in. It is the largest thing on the first screen, and hiding it at first made a
slow phone wait a second longer for it.

## React and Rixl UI

Pages are server components and are prerendered. Only what moves, answers a press or needs to know which
page is open sends code to the browser: the demos, the replays, the header and footer, and the career chart.

- Used: Button, Tabs, Dialog, Slider and Breadcrumb, all imported from `components/ui.tsx`.
- Buttons go through `Action`: 44px high, because Rixl's largest is 40px.
- A plain `#` link adds a history entry Next's router ignores, which breaks Back. `Reveal.tsx` hands
  those entries over.

## Print

Printing shows every section on white paper and in light colours, without controls or replay buttons
(`app/styles/print.css`; `lib/boot.ts` takes the dark theme off for the print and puts it back). A card
becomes a thin line, and the deep shades and the black are left out. About becomes a one page CV: contact
line, roles, degree.
