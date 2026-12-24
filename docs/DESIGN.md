# Design: yusuf.foldlabs.pro

Structure: [information-architecture.md](information-architecture.md). Copy:
[voice.md](voice.md).

## The idea

Yusuf's work has one through-line, and it started with a fire detector: deciding when to
sound the alarm when a missed fire costs more than a false one. Every system since answers
the same question with more at stake: what should a system do when it isn't sure?

The idea is carried, not lectured: one sentence on the home page ("I design them for the
moment things stop going to plan"), one-line pitches that encode it ("Cross-border payouts
that can't go out twice"), and a compact "When things go wrong" list on each system page.
About tells the fire-alarm story in three short paragraphs.

## Length

People scan: they read 20 to 28 percent of a page's words (NN/g). The home page is now longer
than the one-screen budget it had, so it has to work at three depths: the headline, the tile
titles, and the demos. Tile text stays under about 25 words. Other pages stay under two screens
on a phone.

## System

- **Width:** 1184px for the header and home page, 840px for reading pages.
- **Type:** Instrument Sans for reading, IBM Plex Mono for labels and metadata. The home headline
  runs from 38px to 80px at -0.05em. Mono never carries a sentence.
- **Colour:** near-black and off-white. Signal orange still means "what the system, or a person,
  does about it". Each kind of work has one accent (`--accent-*`), used for its label and artefact.
- **Media:** real screenshots, or a drawing of something the work does. No decoration.
- **Simulations** say they are simulations and use example values.

## The grid

`components/bento/`. Six columns from 1060px, two from 700px, one below that, placed with
`grid-template-areas` in `BentoGrid.vue`.

- No two neighbouring rows share a split. Size follows importance, not text length.
- Each tile has one job and one artefact. If it needs two, it is two tiles.
- A tile with a page is one link. Controls inside it sit above that link.
- Three layouts only: copy above, artefact above, side by side.
- Filtering dims; it never reflows the wide layout.

- Reading order and visual order match, and a tile reserves its space before its image loads.

References: Stripe (split rhythm, a working piece of product in each tile), Linear (a bright
statement turned by a quiet second half) and the Bento media library in Rixl's dashboard (rows
keep their order, a pair stacks beside a taller tile, nothing jumps when media arrives).

## Rixl UI

Assessed on 24 December 2026 and not installed. `@rixl/ui` 0.12 is a React library built on
Base UI, and this site is Vue: using it would add React for a handful of buttons. Its Tailwind
preset would also replace the site's radii, shadows and easing with Rixl's product branding.
What carries over is already the practice here: tokens instead of hard-coded values, a `.dark`
class, and `color-scheme` set with the theme.

## Motion

A state change moves; nothing moves to decorate, except the exhibit artwork, which can be paused
and stops off screen. Diagram flows run three times, then stop. Tiles rise in once. Pages cross-fade in 130ms. Everything is off under
`prefers-reduced-motion`.

## Mark and motion (2026-10-03)

**Mark:** a Y drawn as a fork: two paths meet at one decision point and continue as one.
The node is the signal orange, the same colour the site uses for "what the system does".
Source: `frontend/components/LogoMark.vue`; favicons in `frontend/public/` (`favicon.svg`
adapts to dark mode; PNGs and `favicon.ico` are rendered from the same paths).

**Motion:** one curve (`--ease-out`), transform and opacity only, everything off under
`prefers-reduced-motion`.
- The mark draws itself once per visit (the header persists across routes).
- The home headline's words rise out of a mask; the rest of the hero follows with a short stagger.
- Below the fold, `data-reveal` elements fade up as they enter view. The variants are `wipe` for
  images and `chain` for the ownership trail. The "→" in each "When things go wrong" line lands
  just after its line. Hiding is opt-in via `html.js-reveal`, so content never depends on JS.
- Arrows lean toward their destination on hover (fine pointers only).
- Notes show a reading-progress hairline (CSS scroll-driven animation, where supported).
