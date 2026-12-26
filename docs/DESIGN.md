# Design: yusuf.foldlabs.pro

Structure: [information-architecture.md](information-architecture.md). Copy:
[voice.md](voice.md).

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

## Length

People scan: they read 20 to 28 percent of a page's words (NN/g). The home page works at three
depths: the headline, the project names, and the demos. Other pages aim for two screens on a phone.
About runs longer because it holds the full list of roles, so that list comes first.

## System

- **Width:** 1184px everywhere. Inner pages put the section heading on the left. Rows on the right run to
  the page's edge; paragraphs stop at 46rem.
- **Titles:** every inner page opens with the same title (`.page-title`), flush left like the home
  headline.
- **Sizes**, desktop then phone: home headline 52 / 29px, page title 40 / 28, demo and home section
  titles 28 / 24 (`--text-title`), company names 24 / 22 (`--text-name`), section titles 19, note text 17,
  body 16, secondary 15, labels 13. Nothing is smaller than 13px. Reuse a size before adding one.
- **Type:** Schibsted Grotesk for reading, IBM Plex Mono for labels and metadata, self-hosted by
  `next/font`. Twelve Google fonts were rendered with this site's copy and measured. Schibsted
  Grotesk had the clearest difference between capital I and lowercase l, so "AI" can't be read as
  "Al", and a large x-height. In a blind test of 7 faces on 26 December 2026 it came first again. Six paid
  faces were compared too (National 2, Söhne, GT America, Suisse, Untitled Sans, Diatype): none was
  clearly better here, and their licences don't suit font files in a public repository. Mono never
  carries a sentence.
- **Corners:** panels use `--radius-panel`, things inside them `--radius-inner`, buttons are pills.
- **Arrows:** right for a page here, diagonal for another site, down for a place on this page.
- **Colour:** near-black and off-white. Signal orange still means "what the system, or a person,
  does about it". It is the only accent. Projects had a colour each until 26 December 2026, which made
  the drawings look like separate products.
- **Media:** real screenshots, or a drawing of something the work does. No decoration.
- **Simulations** say they are simulations and use example values.

## The home page

1. **Hero:** small portrait, one line on who I am, the headline, "Email me", then "See the work". One
   quiet line sends contract and design customers to "Work with me". The header's Email button is an
   outline on this page only, so the hero has one primary button.
2. **One main demo,** with a tab for each of video, payout and upload.
3. **Three lead projects,** shown large: Busha, Rixl, Eazyfit. Busha leads because it is my current
   employer.
4. **More work, as rows:** babit first, marked "Live site", then Paymax, bloom-parser and the
   remittance ledger. Private client systems share one row, which opens the list on /work.
5. **Engineering notes,** each with its small drawing.
6. **Experience by year.** A current role runs to an orange dot at the right edge; an ended one stops.
7. **Work with me:** the three routes, then contact links.

The bento grid and its filters left this page on 26 December 2026. They gave ten things the same
weight, so nothing led. The small demos were kept.

## Where the demos live

| Demo | Home | Its own page |
|---|---|---|
| Video | main demo | /work/rixl |
| Upload | main demo | |
| Payout | main demo | /work/remittance-ledger |
| Replacing a verified document | Busha | /work/busha |
| SDKs in 8 languages | Rixl | |
| Escrow in 2 stages | Eazyfit | /work/eazyfit |
| Moving delivery into the main application | | /work/paymax |
| A receipt for one action | | /work/babit |
| One path for every file | | /work/bloom-parser |
| When to sound the alarm | | /about |

`app/work/[slug]/exhibits.tsx` maps each project page to its demo.

## React and Rixl UI

The site moved from Nuxt to Next.js on 26 December 2026 so it could use `@rixl/ui`, a React library.
Pages are server components and are prerendered; only the demos, header and career chart send
code to the browser.

- Used: Button, Tabs, Dialog, Slider and Breadcrumb, all imported from `components/ui.tsx`.
- Colours, corners and easing come from Rixl's tokens. The typeface and the orange signal colour are this
  site's own.
- Buttons go through `Action`: 44px high, because Rixl's largest is 40px.
- Controls are flat. `globals.css` sets Rixl's two shadow tokens to nothing and gives tabs and sliders
  plain fills, so no component needs its own override.
- A plain `#` link adds a history entry Next's router ignores, which breaks Back. `Reveal.tsx` hands
  those entries over.

## The dot

The orange dot in the logo is the one idea every page shares. It is a signal: it runs, meets a fault,
then goes round, tries again, stops or waits.

- **Titles** end in it. It rolls in under the last word and stops (`Dot.tsx`). On the home page it is
  the full stop of the headline.
- **The signature move** is on the home page. When the full stop lands, a second dot leaves it, runs
  down a 2px line to the top edge of the demo card (`SignalLine.tsx`) and starts the Video demo. A
  worker crashes by itself, another takes its range, and the drawing rests with that one repaired range
  in orange. The demo takes under 5 seconds and plays once a visit, only while on screen. The line needs 1184px;
  below that the demo starts without it. With reduced motion the finished drawing is there at once.
- **"When things go wrong"** draws each failure as three stops (`Track.tsx`, data in `data/work.ts`).
  It ends one of four ways: a detour (goes round), a loop back to the same stop (tries again), a bar
  (stops), or a half dot (holds until more is known). The drawing says only what the sentence beside it
  says. Replay runs it again.
- **Project drawings** use the same parts: 2px lines, right angles with a small bend, hollow stops, thick
  bars for work or time in use, dashes for a way not taken. No boxes joined by arrows. A filled dot is
  live and a half dot is waiting.
- **About** has the question behind it, as a fire alarm with a movable threshold (`Alarm.tsx`). The
  values are made up and the page says so.
- **"How I review code with AI"**, also on About, is one line: dashed while AI suggests what to check,
  solid from the dot on, where I read the code and decide.
- **Notes** each have one small drawing of their idea (`NoteGlyph.tsx`). Orange marks its subject.
- **The share image** (`frontend/public/og.png`) is the headline and the dot, on the dark canvas.

## Motion

A state change moves; nothing moves to decorate. Diagram flows run a few times, then stop. Sections
rise in once. A failure line plays once in view, then on Replay. A new page fades in over 130ms.
Everything is off under `prefers-reduced-motion`.

## Print

Printing, or saving as PDF, shows every section in light colours without the header controls or replay
buttons (`@media print` in `globals.css`; the script in `layout.tsx` takes the dark theme off for the
print). About becomes a one page CV: contact line, roles, degree. Its styles are in
`app/about/page.module.css`.

## Mark and motion (2026-10-03)

**Mark:** the YA monogram from the prototype, with one orange dot. Source:
`frontend/components/LogoMark.tsx`; favicons in `frontend/public/` are rendered from the same paths.

**Motion:** one curve (`--ease-out`), transform and opacity only, everything off under
`prefers-reduced-motion`.
- The home headline's words rise out of a mask; the rest of the hero follows with a short stagger.
- Below the fold, `data-reveal` elements fade up as they enter view. The "→" in each "When things go
  wrong" line lands just after its line. Hiding is opt-in via `html.js-reveal`, so content never depends on JS.
- Arrows lean toward their destination on hover (fine pointers only).
- Notes show a reading-progress hairline (CSS scroll-driven animation, where supported).
