# Design: yusuf.foldlabs.pro

Structure: [information-architecture.md](information-architecture.md). Copy:
[voice.md](voice.md).

## The idea

Yusuf's work has one through-line, and it started with a fire detector: deciding when to
sound the alarm when a missed fire costs more than a false one. Every system since answers
the same question with more at stake: what should a system do when it isn't sure?

The idea is carried, not lectured: a short "When things go wrong" list on each project page, and
demos that let a visitor cause the failure.

## Length

People scan: they read 20 to 28 percent of a page's words (NN/g). The home page is now longer
than the one-screen budget it had, so it has to work at three depths: the headline, the tile
titles, and the demos. Tile text stays under about 25 words. Other pages stay under two screens
on a phone.

## System

- **Width:** 1184px everywhere. Inner pages put the section heading on the left and text on the
  right, no wider than 46rem.
- **Titles:** every inner page opens with the same large title (`.page-title`), flush left like
  the home headline.
- **Type:** Schibsted Grotesk for reading, IBM Plex Mono for labels and metadata, self-hosted by
  `next/font`. Twelve Google fonts were rendered with this site's copy and measured. Schibsted
  Grotesk had the clearest difference between capital I and lowercase l, so "AI" can't be read as
  "Al", and a large x-height. Mono never carries a sentence.
- **Corners:** panels use `--radius-panel`, things inside them `--radius-inner`, buttons are pills.
- **Arrows:** right for a page here, diagonal for another site, down for a place on this page.
- **Colour:** near-black and off-white. Signal orange still means "what the system, or a person,
  does about it". Each kind of work has one accent (`--accent-*`), used for its label and artefact.
- **Media:** real screenshots, or a drawing of something the work does. No decoration.
- **Simulations** say they are simulations and use example values.

## The grid

`components/bento/`. Six columns from 1060px, two from 700px, one below that, placed with
`grid-template-areas` in `BentoGrid.module.css`.

- No two neighbouring rows share a split. Size follows importance, not text length.
- Each tile has one job and one artefact. If it needs two, it is two tiles.
- A tile with a page is one link. Controls inside it sit above that link.
- Three layouts only: copy above, artefact above, side by side.
- Filtering dims; it never reflows the wide layout.

- Reading order and visual order match, and a tile reserves its space before its image loads.

References: Stripe (split rhythm, a working piece of product in each tile), Linear (a bright
statement turned by a quiet second half) and the Bento media library in Rixl's dashboard (rows
keep their order, a pair stacks beside a taller tile, nothing jumps when media arrives).

## React and Rixl UI

The site moved from Nuxt to Next.js on 26 December 2026 so it could use `@rixl/ui`, a React library.
Pages are server components and are prerendered; only the demos, filters, header and career chart
send code to the browser.

- Used: Button, Tabs, Card, Dialog, Slider and Breadcrumb, all imported from `components/ui.tsx`.
- Colours, corners and easing come from Rixl's tokens. The typeface, the orange signal colour and the
  accent for each kind of work are this site's own.
- Buttons go through `Action`: 44px high, because Rixl's largest is 40px, and flat, to match the
  Email link in the header.
- A plain `#` link adds a history entry Next's router ignores, which breaks Back. `Reveal.tsx` hands
  those entries over.

## The dot

The orange dot in the logo is the one idea every page shares. It is a signal: it runs, meets a fault,
and either finds a way round or stops.

- **Titles** end in it. It rolls in under the last word and stops (`Dot.tsx`). On the home page it is
  the full stop of "AI that knows when to stop".
- **"When things go wrong"** draws each failure as three stops (`Track.tsx`, data in `data/work.ts`).
  The drawing says only what the sentence beside it says. Replay runs it again.
- **About** has the question behind it, as a fire alarm with a movable threshold (`Alarm.tsx`). The
  values are made up and the page says so.
- **Notes** each have one small drawing of their idea (`NoteGlyph.tsx`). Orange marks its subject.
- A project page's facts panel carries the colour of its tile.

## Motion

A state change moves; nothing moves to decorate, except the exhibit artwork, which can be paused
and stops off screen. Diagram flows run three times, then stop. Tiles rise in once. A failure line plays once in view, then on Replay. A new page fades in over 130ms. Everything is off under
`prefers-reduced-motion`.

## Mark and motion (2026-10-03)

**Mark:** the YA monogram from the prototype, with one orange dot. Source:
`frontend/components/LogoMark.tsx`; favicons in `frontend/public/` are rendered from the same paths.

**Motion:** one curve (`--ease-out`), transform and opacity only, everything off under
`prefers-reduced-motion`.
- The home headline's words rise out of a mask; the rest of the hero follows with a short stagger.
- Below the fold, `data-reveal` elements fade up as they enter view. The `wipe` variant is for
  images. The "→" in each "When things go wrong" line lands
  just after its line. Hiding is opt-in via `html.js-reveal`, so content never depends on JS.
- Arrows lean toward their destination on hover (fine pointers only).
- Notes show a reading-progress hairline (CSS scroll-driven animation, where supported).
