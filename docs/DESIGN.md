# Design: the portfolio

Structure: [information-architecture.md](information-architecture.md). Copy:
[voice.md](voice.md). The sites this was measured against: [design-research.md](design-research.md).

The site opens in Editorial, and the menu in the header offers Product. Two others, Mono and Minimalistic, are
finished and commented out, so they can come back ("Showing other modes" below). A mode changes the type, the colours,
the layout and the motion, and never the pages, the words or the links. Only the few words on the first screen differ.

## The idea

One message, everywhere: "I build backends that know what to do when things go wrong". It is the
home headline, the first line of the GitHub profile, the share image and the search description.
About opens with who I am instead, because a visitor has usually read the headline by then. The same
thread runs back to a fire detector: deciding when to sound the alarm when a missed fire costs more
than a false one.

The idea is shown, not only said: a short "When things go wrong" list on each project page, and
demos that let a visitor cause the failure.

## Who it is for

In this order: employers hiring a backend engineer, contract clients. Both
get a route in "Work with me"; employers get the first and largest. Routes are worded from the
visitor's side ("Hiring a backend engineer?").

I am available for remote roles and for contract work. The site says so in 6 places, so change all 6 when
it stops being true: `app/page.tsx`, `components/home/First.tsx`, `app/about/page.tsx`, `components/home/WorkWithMe.tsx`, the printed
contact line in `components/SocialLinks.tsx`, and the small pages on the opening screen in
`components/intro/Miniature.tsx`.

## Editorial

**The portrait is the video.** The home page opens with a picture that 4 workers draw strip by strip. One of them
crashes, another does its strip again, and the portrait is whole. Scrolling turns the same strips into a
scene for Rixl, Eazyfit, Paymax and Busha, and then into the years of all 10 roles. The headline says my backends know
what to do when things go wrong, and the picture does it.

The picture itself is my photo split into square blocks, small where there is detail and large where it is flat, the way
a video encoder splits a frame. `scripts/blocks.mjs` draws it from the photos in `assets/originals/`. The gaps are a
darker shade of each block, so the page never shows through as lines on the face. About keeps the plain photo, so there is always a
page with my real face.

The repair glows gold while it happens and then it is gone. A first version left a gold line where the strip broke, after
kintsugi, where a bowl is mended with gold. The owner asked what the marks on the photo were, so they were taken off:
nothing is drawn over a face, and nothing here needs its idea explained.

### Colour: I am black and white, the work is in colour

The words, the buttons and the portrait are ink. A colour says whose work something is, and nothing else. Each company has
one ink and one paper. They were picked for this site and don't come from anyone's brand guide.

| | Ink, light | Paper, light | Ink, dark | Paper, dark |
|---|---|---|---|---|
| Mine: the portrait, my own projects, Work, Writing and About | `#1a1815` | `#f1d2b3` | `#ece6da` | `#35211a` |
| Rixl | `#1f5a85` | `#cbdde7` | `#8bbbe0` | `#13283a` |
| Eazyfit | `#983556` | `#efcdcc` | `#e597ad` | `#3a1a25` |
| Paymax | `#2c6a49` | `#cddec6` | `#8fc79f` | `#16301f` |
| Busha | `#57488f` | `#d9d2ea` | `#b5a6ea` | `#28213f` |

- **Where the paper goes:** behind a scene of the film, at the top of every page as wide as the window, with the header on
  it, and under a drawing. The rest of a page stays on plain paper, where the reading is.
- **Where the ink goes:** what is finished in a drawing, the bar of a role in the years, and the company's name on About.
- **The page itself** is `#f6f2e9` in light and `#131211` in dark. Lines are `#d5cdbc` and `#38342d`.
- **Gold is work done again after a fault, and red is what broke.** Neither is an accent.
- **Contrast:** words are at 4.5:1 or more on every paper, in both themes.
- The dark theme isn't the light one turned over. Its papers are deep versions of the same hues, the inks get lighter, and
  the scenes are painted again: a morning at sea becomes a night.
- Values are written once, at the top of `app/designs/editorial.css`. The film reads them from there, and paints again when
  the theme changes. Water, metal and printed paper have shades of their own in `scenes.ts`, because they are pictures.

An earlier version had ink, warm paper and one gold. The owner found that a site of this size needs more than shades of
black.

How it was chosen, and the 5 directions it was compared with: [design-research.md](design-research.md).

### Fills

| Fill | What it says |
|---|---|
| Solid | Done |
| Hatched, as in an engraving | Not finished yet, or only roughly dated |
| Dashed or hollow | Not there |
| Gold | Done again after a fault |
| Red | What went wrong |

Every drawing has its own words, so none needs a key. Fills say it a second time, and colour never says it alone.

### Pattern

Fine lines are used in 2 places, both where a banknote would have them: on the coin in Paymax's scene, and behind the
closing portrait at the end. The rest of the page is clean. There is no pattern behind words, and none that is only
there to fill a space: no waves, paper grain or crests.

### Type, space and lines

- **Type:** Newsreader at weight 400 for headings (at most 44px) and text (17px), Libre Franklin for labels and
  controls (at least 13px). What a company is about stands under its name in italics.
- **Importance comes from size and room,** never from weight or a block of colour.
- **Grid:** 12 columns in 1200px (`75rem`, so it grows with the reader's text). On a window above about 1580px the page takes 76 percent of it, up to `104rem`,
  and from 1600px the type grows a little too, by a quarter at most. Headlines stay at 44px. The roles take 6 and 6, then 3 and 9,
  9 and 3, 7 and 5, and 3, 7 and 2, as stories on a page of a paper. Below 64em there are 2 columns, and below 43.75em one.
- **Lines** are 1px. A darker one opens a section, and a lighter one stands between parts.
- **Edges** are square, and nothing has a shadow.
- **One dark object** ends each project page and About. Home ends with the portrait.

### The film

`components/film/`: `engine.ts` moves the strips, `scenes.ts` paints each picture, and `Film.tsx` has the words and
controls.

- It never holds the scroll. The picture stays and the page moves on at the reader's own speed. A row at the foot
  leads to every scene, and "All 10 roles" goes past all of them.
- It can be paused. In Rixl's scene a worker can be crashed on purpose, and a status line says what happened. The other scenes
  have neither, because their work has no workers.
- With less motion asked for, the pictures change without turning.
- **Without JavaScript, on paper, in a very small window or with text set very large, the words are plain sections**
  (`film-fits` in `lib/boot.ts`).
- The engine is 17 KB before compression and is fetched after the page. The first picture is an ordinary image, so the screen
  is never empty.

## The 4 modes

| | Mono | Minimalistic | Product | Editorial |
|---|---|---|---|---|
| **Idea** | A specification sheet | One thing at a time | A product site: I wear the work, and the visitor picks whose | The portrait is the video: it breaks, and is drawn again in sight |
| **Type** | Schibsted Grotesk, with IBM Plex Mono for labels | Commissioner | Google Sans Flex | Newsreader, with Libre Franklin for labels and controls |
| **Colour** | Black, white and greys | Warm grey and 1 orange | Black, white, and 1 colour for each company | Ink on warm paper, and 1 ink and 1 paper for each company. Gold for what was done again, red for what broke |
| **Page** | Hairlines instead of cards. What is read keeps its title in the margin, and what is looked up has it on top | 2 edges: names start at the left one, and what I say about them starts in the middle | What opens is a card, and everything else is a list | A film, then columns set like a paper, with drawings straight on the page |
| **Experience** | A black ground as wide as the window, with white bars. The open role has its words under the names and its drawing under the bars | On white, as wide as the window, where the rest of the page is a warm grey. In the dark theme it is one step lighter | A dark sheet a little narrower than the window, and a raised slate one in the dark theme. The open role is a card in its company's colour | The years end the film, and all 10 roles stand open under them |
| **The end** | White, with one black box for employers after a longer pause | The request to employers, in the size of the headline | Light grey, with one dark card for employers | The portrait again, beside the ways to reach me |
| **Motion** | One line runs from the headline down to the first demo. A row turns black at once under the pointer | Slow fades | Cards come up as they are reached, and what opens rises a little under the pointer | Scrolling turns the strips of one picture. Below it only the drawings move, once |

### How it works

- `data/designs.ts` names the modes and the one the site opens in.
- `app/styles/tokens.css` is the contract: colour, type, space, shape, drawings and motion. It also
  hands the colours to Rixl UI, so its buttons, tabs, sliders and menus match the page.
- `app/styles/parts.css` builds every part from those tokens. It sits in a CSS layer, so a mode always
  wins over it.
- `app/designs/<mode>.css` fills in the tokens and lays the parts out. `data-design` on `<html>` says which
  one is on.
- A part with a ground of its own (`.opposite`, `.path`, `.route-first`, `.xp-figure`) takes the colours from the
  tokens again, because a custom property is worked out where it is declared. The list is at the end of
  `tokens.css`.
- Home has 3 openings: the film (Editorial), the T-shirt (Product), and a headline with the demo (the other 2). `FILM`,
  `SHIRT` and `OPENING` in `data/designs.ts` say which of them a shown mode needs, so nothing is in the page for a mode that
  is commented out. CSS shows the one that belongs to the mode.
- The code of the film is only fetched when the film can be seen, also when somebody switches to Editorial later.
- `lib/boot.ts` picks the mode before the first paint: from `?design=` in the address, then from the last
  visit, then the default. `lib/design.ts` changes it in place, without a reload, and keeps the line you were
  reading where it was.
- Demos and drawings lay themselves out by the room they are given (container queries).
- Except for that opening, no page asks which mode is on. If a drawing needs to look different, it reads a token.
- Only the typefaces of the mode the site opens in are preloaded. The others are fetched when somebody reaches for the menu or meets the
  opening screen.

### The opening screen

Only there with 3 modes or more (`ASK` in `data/designs.ts`), so nobody sees it now. With 2, the menu is enough.

`components/intro/`. It asks "How would you like to experience my work?" and shows the home page 4 times, small,
each in its own mode.

- It shows once, on the home page, to somebody who hasn't chosen a mode yet. It stays away from links to a
  place on the page, from crawlers, and from browsers that would forget the answer.
- **Product opens by itself after 5 seconds.** A line along its sheet fills up, and that line is the clock. It
  stops while a sheet is pointed at, and starts again after a scroll, a touch or a key. A screen reader hears about
  it before the choices, and hears which mode opened.
- The screen takes on the look of the sheet you point at. After a short rest that small page also moves down to
  its end.
- The choice is kept for the next visit. `?choose` in the address, or the last line of the menu in the header,
  opens the screen again.
- The sheets are links to `?design=`, so they work before the code has arrived. If the code never arrives, the
  page shows by itself.
- The small pages are typed by hand from the real ones, to keep them light. Their roles are in `Miniature.tsx`,
  so change them together with `data/career.ts`.

### The menu in the header

Only there with 2 modes or more.

`components/DesignSwitch.tsx`. Its button shows a small sheet for each mode with the current one filled, and the
name of the mode. The menu lists the modes, each with a small sample of it. With 3 or more, a last line opens the opening screen.

- The menu stays where it opened while the page changes behind it, so several modes can be tried in a row.
- The code of the menu (34 KB) and the other typefaces are only fetched when somebody reaches for the button. If the
  code can't load, the button opens the opening screen instead, or changes to the other mode if there are only 2.
- Where a window is too narrow for the name, the sheets stay. The menu looks like the mode it is in
  (`app/styles/switcher.css`).

### What every mode has to keep

- Text at 4.5:1 or more on every fill, and the edge of a control at 3:1, in light and dark.
- No headline above 44px, and nothing below 13px.
- Touch targets of 44px.
- Colour is never the only sign. A caption or a label says it too.
- Everything still under `prefers-reduced-motion`, and everything visible without JavaScript.
- Every role, every project and every word. A mode may move a part, but it may not leave one out.
- Room for large text. With the browser's text at 200 percent nothing runs out of the window.

### Large text

- Every breakpoint is in `em`, so larger text gets the simpler layout sooner. Container queries stay in their own
  units.
- A drawing has to fit in 14.5rem. Where large text leaves it less, it gets smaller as a whole, and a button under it
  keeps its size (`zoom` in `parts.css`, near the end).
- The margins don't grow with the text on a small window, because the words need that room.
- `zoom` is written twice there. The first is for browsers that can't divide a length by a length. WebKit works that
  one out wrongly, and uses the second.
- Below 20em there is one column. The years and the drawings of Experience go, and every role is still there in words.

### Showing other modes

1. A mode is 3 things: its line in `data/designs.ts`, its `@import` in `app/globals.css`, and its fonts in
   `app/fonts.ts`, also in `fontVariables`. Uncomment them to bring one back.
2. With 2, the menu is in the header. With 3 or more, the opening screen comes back by itself.
3. The site opens in the first mode on the list. The fonts of
   that mode are the ones to preload, so give the others `preload: false`. Its ground goes in the browser colours in
   `app/layout.tsx` and `public/site.webmanifest`.
4. The small page of Editorial on the opening screen (`components/intro/Miniature.module.css`) still draws its first
   version. Draw it again before that screen returns.

To delete a mode, delete those lines and its stylesheet. When only one is left for good, these can go too:
`components/intro/`, `components/DesignSwitch.tsx`, `lib/intro.ts` and `app/styles/switcher.css`. In
`lib/design.ts` keep `atOnce` and `matchBrowserBars`, which the theme button uses. `components/home/SignalLine.tsx`
belongs to Mono, but `WorkExhibit.tsx` takes its `Phase` type from it.

## The shape of the home page

This is about Mono, Minimalistic and Product. Editorial has the film instead, and Product has its T-shirt above all this.

Until 27 December 2026 the page was white for 86 percent of its length, and then "Work with me" turned black.
The largest step came last, under the most important request on the page. Ten company sites were measured to find
out how they avoid that ([design-research.md](design-research.md)), and none of their home pages does it.

- **One part of the page has a ground of its own,** and it stands in the middle: Experience. It has a subject,
  all 10 roles, and then the page is light again.
- **The page ends quietly.** One dark object stands on it, the card or the button for somebody who is hiring.
- **Each section has its own form,** so the page doesn't look like one long list. Selected
  work is 1 wide story and 2 beside each other, Experience is a table under the years, Work with AI is an index, and Writing is
  4 small drawings.
- **A few things are drawn, and the rest are rows.**

## Product's first screen

`components/home/First.tsx`. The same blocks, in my own white T-shirt, printed with the work of the company that
is picked: a coin that was sent twice and paid once, a document that is verified, a tape, and a play sign made of pieces.
The ground is the company's bright shade in light and its deep one in dark. One sentence says what the print means.

## Product's colours

Black, white and grey are mine: the words, my own buttons and my own projects. A colour is a company I worked for,
always the same one. The colours are in `app/designs/product.css`, under each company's name in `data-project`.

| Shade | Where it goes |
|---|---|
| **Deep** | Where I say what I did, under white words: half of a large card, the open role in Experience, and the top of a company's page and its note |
| **Pale** | Under the drawings of that work, and under a small card that opens it |
| **Bright** | Marks on the deep shade, and every mark in the dark theme |

| Company | Deep | Pale | Bright |
|---|---|---|---|
| Busha | `#4a3b86` | `#ebe6fa` | `#b9a8f2` |
| Rixl | `#1b44ae` | `#e4edfe` | `#98baff` |
| Eazyfit | `#851b55` | `#fde6ef` | `#f79ec5` |
| Paymax | `#0d5a38` | `#ddf3e3` | `#7fd6a2` |

babit, bloom-parser and the remittance ledger are my own, so their deep shade is black and their pale one is grey.
The dark sheet of Experience is that same black. The colours were picked for this site and don't come from the
companies' brand guides. Each company has the same hue here as in Editorial. In the dark theme the pale shade is made from the deep one.

- **White keeps the companies apart.** The colours of 2 companies never touch.
- **A page opens on its own colour and ends on the next one's,** so the way on already looks like the page it
  leads to. Below that every page ends in light grey.
- **Red is only for what went wrong.** A safe way out of a failure is not red.
- **What opens has an arrow, or a line under it.** The name of the company stands beside its colour every time.
- **A role without a page has no colour.** Its card in Experience is a dark grey.

7 colours became 4 after the first version. Each of my own projects had one too, but no olive or slate stayed clean
at that depth, and babit's blue-green was close to another company's green. Black for my own work is calmer, and it gives a
colour one meaning.

### A colour for a new company

1. Take a hue away from the other 4. In `product.css`, give it a deep, a pale and a bright shade, and add its name to
   the list that makes the pale shades of the dark theme.
2. Deep: white words at 7:1 or more. Pale: `--p-ink-3` at 4.5:1 and `--p-strong` at 3:1. Bright: 4:1 or more on
   the deep shade.
3. Look at it in the dark theme too, and beside its neighbours on Home and on /work.

Measured on 27 December 2026, over both themes, the lowest are: words on a deep shade 5.2:1, small grey words on a
pale one 4.9:1, the edge of a control 3:1. A link under the pointer stays above 5.6:1. Busha and Paymax got new shades on
28 December. White words on them are at 8.3:1 or more, and axe found nothing on any page.

## How the design was chosen

The owner chose Editorial on 27 December 2026, after seeing all 4 live, and asked for it to be less basic. On 28
December Product came back beside it, as an option. What
follows is the earlier round, in which Product was chosen.

All 4 were built in full first. On 26 December 2026 they were scored on the finished pages, with Busha, Rixl and
the other project pages counting as much as Home. There are 8 criteria: overall quality, professional
presentation, type and readability, hierarchy, how well the work is shown, fit across companies,
desktop and phone, and motion. Each is out of 10, so a total is out of 80. The scores come from AI
reviewers, each in a role such as staff engineer, design director or hiring manager.

| Round | Mono | Editorial | Product | Minimalistic |
|---|---|---|---|---|
| 1, with 4 reviewers | 60.8 | 62.8 | 59.5 | 49.8 |
| 2, with 3 new ones | 62.0 | 59.0 | 54.3 | 47.3 |
| 3, with the same 3 | 64.7 | 63.7 | 58.7 | 58.7 |

**Mono scored highest, and Product opened the site until 27 December.** The reasons
for it:

- Its first screen shows the work. The demo runs beside the headline, where the others start with words. The
  reviewer who read as a hiring manager said that it shows the work sooner.
- Each company has its own colour, so it is clear on every page whose work it is.
- It is the closest to Rixl UI, which the controls come from.

What the reviewers held against it was fixed. All 4 were redrawn on 27 December 2026, and they haven't been scored
since.

## Type

Editorial is set in Newsreader, which Production Type drew for reading on screens, with Libre Franklin for labels and
controls. Both are under the SIL Open Font License. 8 faces were set with the real headline and compared (Newsreader,
Source Serif 4, Spectral, Ibarra Real Nova, Piazzolla, Literata, Gupter, STIX Two Text). Newsreader has optical sizes,
so a headline is cut fine and small text sturdy, and its italic is clear enough for the line under a name. The optical
sizes make the fonts 302 KB in all. They were 184 KB before.

Product is set in Google Sans Flex, the typeface of antigravity.google. Google publishes it under the SIL Open Font
License, so its file may be served from this site and kept in a public repository. Only the weight axis is used, in
1 file, and headings are at weight 500. The optical sizes are another 84 KB, and at these sizes nobody could tell.

It took the place of Instrument Sans, whose narrow spaces needed extra room between the words of a heading. Six paid
faces were compared as well (National 2, Söhne, GT America, Suisse, Untitled Sans, Diatype). None was clearly better
here, and their licences don't suit font files in a public repository.

Every typeface on the site is open source and comes through `next/font`, so no visitor's browser asks Google for it.

## Length

People scan: they read 20 to 28 percent of a page's words (NN/g). The home page works at three
depths: the headline, the project names, and the demos.

The home page was 14 screens long on a desktop and 19 on a phone until 31 December 2026, and is now 9.5 and 11 in
Editorial. The film kept its 6 scenes, with 50% of a window of scrolling for each instead of 115%. The list of other
work moved to `/work`, and the pieces written for companies stay on `/writing`, where they already were. On a phone the
roles are told in words, because the film above them has just drawn that work.

## The home page

In Editorial: the film (headline, Rixl, Eazyfit, Paymax, Busha, the years), what I did in each role with a drawing
for 5 of them, the demos, work with AI, writing, and "Work with me" beside the closing portrait.
The 4 companies with a page are open, and the other 7 roles are behind one line (`MoreRoles.tsx`), which opens for a link to one of
them, for print and without JavaScript. "Selected work"
isn't there, because its 3 projects have a scene in the film and their drawings stand in the roles. Before, the page
told each of them 3 times.

In the other modes:

1. **Hero:** portrait and role, the headline, one sentence with who I am and where, "Email me", then "See the work".
   One quiet line says I am available, and takes contract clients to "Work with me". From 900px, the
   companies with a page stand in a strip at the foot of it, and the last one leads to all 10 roles. The header's Email button
   is an outline on this page only, so the hero has one primary button.
2. **One main demo,** with a tab for the payout and one for the upload. On a wide screen both are as tall as the
   tallest, so nothing moves when a tab is changed. On a phone each has its own height.
3. **Selected work:** Busha, Rixl, Eazyfit, each with a drawing of the work and not of the company, and a link to all of it.
4. **Experience:** all 10 roles under the years, with a bar for each stretch, so overlaps show. A role opens to say what the company
   is, the dates, and what I did, in 1 or 2 sentences, with a drawing where one explains more. One is open at a time,
   and it starts with Paymax, because the companies before it have a card further up. Picking a year dims the roles of
   other years. On a phone the years stay at the top of the window while the roles scroll under them. A role that
   was pressed stays where it is when the one above it closes, and Back finds the same one open.
5. **Work with AI:** what I built, how I use it, what I say about it and what I teach it. Every line but one opens something.
   No logos.
6. **Writing:** the engineering notes, each with its small drawing, and a link to the rest.
7. **Work with me:** the three routes, then contact links.

**Problems I've worked on** was on `/work` until 31 December 2026, and is commented out there (`components/Problems.tsx`). It
said again, as questions, what the list of companies above it says.

The roles are in `data/career.ts`. Home and About both read them from there: Home says what I did, and About has 1 line for each. `result` is one sentence on what the work changed. It
needs code or a public page behind it, and a role without one has no result line.

The encode has a scene in the film, a drawing in the role and a page with its demo, so neither the demos nor the notes on Home
tell it again. The demos open on Payout, from a project of my own, still in development. Upload comes second, because its server
side isn't live yet.

## A project page

The same order everywhere: what it is and what I did, kept apart. Then one demo or drawing, the
problem, the contributions with the kind of engineering each one is, the decisions, and what happens
when things go wrong. These are lists, not cards. The page ends with the way to the next project, then a line for
someone who is hiring.

## Drawings

Each kind of work gets its own kind of drawing, and only where it explains more than the text.
`app/work/[slug]/exhibits.tsx` says which drawing belongs to which page and contribution, and
`components/home/Career.tsx` (Editorial) and `components/home/Experience.tsx` (the others) which one belongs to a role.

| Drawing | What it explains | Where |
|---|---|---|
| Video demo | A crashed worker costs one range | /work/rixl |
| Payout demo | An unclear answer is not a failure | Home, /work/remittance-ledger |
| Upload demo | A dropped upload carries on | Home |
| Versions | A business stays verified while a document is replaced | Home, /work/busha |
| Ladder | One source, cut once and encoded at every size | Home, /work/rixl |
| Measure | The photos, and the measurements estimated from them | Home, /work/eazyfit |
| Split | A payment in full, and the 2 payouts it becomes | Home, Eazyfit's role |
| Chain | A record that was edited no longer fits the one after it | Home, /work/babit |
| Workers | One slow email holds up one worker, and the other 4 carry on | Home, /writing |
| Payouts | 2 payouts, and a repeated event that pays nothing | /work/eazyfit |
| Merge | What there was to run before a move, and after it | /work/paymax |
| Modules | My share of the commits in each module, counted | /work/paymax |
| Flow | The steps of a review, a bill, a booking or a transfer, with what happens when one fails | Home, /work/rixl, /work/remittance-ledger |
| Turns | Two people saving at once: the second is refused and tries again | /work/busha |
| History | Who did what, and when | /work/busha |
| Statement | A request that arrives twice moves money once, and 2 at the same moment can't spend the same money | /work/paymax |
| SDKs | One API spec, and the 8 SDKs generated from it | /work/rixl |
| Passing | A permission handed on, and a request that is refused | /work/babit |
| Pipeline | One path for every file | /work/bloom-parser |
| Alarm | When to sound it | /about |

- Real screenshots, or a drawing of something the work does. No decoration.
- Simulations say they are simulations, and examples say they are examples. What was never built says so.
- Lines, finished work, work in progress and work done again each have a token (`--fig-*`), so every
  drawing follows the mode.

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
headline, and the portrait.

## Motion

A state change moves; nothing moves to decorate. A mode sets the times and distances
(`app/styles/motion.css`).

- **Words are there at once.** Sections don't fade in as they are reached. Only a drawing waits until it is seen.
- A demo starts once most of it is on screen, so the failure is never missed. Demos and failure lines run once,
  then on request.
- In Editorial the film follows the scroll, and its own small movements can be paused.
- "Play the years", in the other modes, goes through the years of Experience one by one. It can be paused, and it isn't there for
  somebody who asked for less motion.
- The headline doesn't fade in either. It is the largest thing on the first screen, and hiding it at first made a
  slow phone wait a second longer for it.

## React and Rixl UI

Pages are server components and are prerendered. Only what moves, answers a press or needs to know which
page is open sends code to the browser: the demos, the replays, the years, the opening screen, the header and the
footer. A role in Experience is a plain `<details>`, so it opens without any.

- Used: Button, Tabs, Dialog, Slider, Breadcrumb and Dropdown Menu, all imported from `components/ui.tsx`.
- Buttons go through `Action`: 44px high, because Rixl's largest is 40px.
- After a change of page the focus is on the new page's `main`, and after Back on the link that was used
  (`Reveal.tsx`), so a keyboard goes on from there.
- A plain `#` link adds a history entry Next's router ignores, which breaks Back. `Reveal.tsx` hands
  those entries over.

## Print

Every page prints in the mode it is in, on white paper and in light colours, without controls or replay buttons
(`app/styles/print.css`; `lib/boot.ts` takes the dark theme off for the print and puts it back). A card
becomes a thin line, and dark grounds are left out.

- **Home** starts with the words of the film in Editorial, then the years and every role in 2 columns. In the other modes it
  starts with the 3 projects. It takes 7 or 8 pages.
- **A project page** keeps its demo and shows how it ends. `useReducedMotion` counts paper as a wish for no motion.
- **About** becomes a short CV: contact line, roles, AI training, degree. "Download CV" gives the résumé
  instead (`public/yusuf-akinleye-cv.pdf`), which is set in LaTeX outside this repository. After a change to
  `data/career.ts`, check that the two still agree.
