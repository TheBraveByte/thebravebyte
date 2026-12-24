# Prototype gap analysis

The baseline is `prototypes/portfolio/index.html`, a compiled React export. It is kept as the
design reference and is not deployed. This compares it with `main` and records what the Nuxt
build in `frontend/` did about each gap.

## Kept from the prototype

- Instrument Sans with IBM Plex Mono labels, the near-black and off-white palettes, and one accent per kind of work.
- The headline, "Reliable backends. AI that knows when to stop."
- The selected-work exhibit: its canvas artwork, pause control and three tabs.
- Filters, light and dark themes, and an animated career section.

## Gaps and what was done

| Gap in the prototype | Done |
|---|---|
| Two near-equal columns of cards, each with a decorative line drawing | A composed grid: 2/3 + 1/3, flipped, thirds beside a tall column, flipped again. Every tile shows the thing itself: a real receipt, a working escrow, a before and after |
| Choosing a filter rebuilt the grid, so the layout fell apart | Filters dim what doesn't match and the composition holds. On a phone, tiles that don't match are hidden |
| Project detail lived in pop-ups with no URL | Tiles with a case study link to its page, so work can be shared and indexed |
| No portrait, developer stories, availability, GitHub or Hashnode links | All present, from `main` |
| Rixl reduced to uploads and video | A tile for billing, passkeys, authorization, canary releases, tracing, gRPC and the SDKs |
| Five milestones, shown one at a time | All ten roles on one chart. Pick or play a year to see what overlapped |
| "Compare upload methods" hidden under the demo | The choice between resumable and single request is part of the demo |
| Tabs were plain buttons | A real tablist with arrow, Home and End keys |
| Checkout demo | Replaced by the payout decision, which has a published note behind it |
| No metadata, sitemap, redirects or prerendering | Kept from `main` |
| Export needed about 1 MB of inline script | Vue components with no new dependencies |

## Left out on purpose

- Work that [voice.md](voice.md) says not to name. Private client systems are listed by what they are.
- FoldLabs concept pages: their links don't load while the domain redirects to itself.
- Claims that disagree with `frontend/data/work.ts`. The site's checked data wins, so Eazyfit is "principal backend engineer".

## Not done

- **ClickUp.** The brief asks for the grid to follow references there. They could not be reached
  when this was built, so the grid follows Stripe and Linear instead and still needs checking
  against those references.
- **Social image.** `og.png` still has the previous type and colours.
- **Domains.** `yusuf.foldlabs.pro`, the canonical URL, and `foldlabs.pro` redirect to themselves.
  `eazyfitfashion.com` has no DNS records. Existing links to them stay until that is fixed.
