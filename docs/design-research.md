# Design research, 27 December 2026

The question came from the site itself: most of the home page was white, and then "Work with me" turned
black. How do good company sites keep a long page from being one white sheet with a dark end?

10 sites were opened in Chrome at 1440 × 900 and 390 × 844, with inner pages as well as home pages:
Stripe, Linear, Vercel, Figma, Notion, Ramp, Retool, Raycast, Framer and Supabase. Grounds, sizes and
spacing were measured from the pages and from pictures of them. Lightness runs from 0 (black) to 100
(white). The reasons given here are a reading of the pages, not something the companies say.

## What was wrong here

- The home page took **one step of 96 points** of lightness, on a straight line across the window, at 86%
  of the page. The lightest screens came just before it.
- The black part held the most important request on the page. **None of the 10 home pages** puts its main
  request on a ground that appears there for the first time. On the first 5 sites 48 pages were recorded:
  38 are light, and all 38 keep that request on a light or a coloured ground.
- White was not the problem. Supabase is lighter from top to bottom and stays quiet for longer. The order
  was the problem.

## What the sites do

| Site | Ground of the page | How it ends | The idea worth having |
|---|---|---|---|
| **Stripe** | White, with one navy chapter from 60% to 76% | Light. The request and the footer are one surface | A dark chapter has a subject, and then the page is light again |
| **Linear** | Dark from the start | On the same ground | One frame, cut a new way in each section. Pictures for a few, rows for the rest |
| **Vercel** | One light ground | On the same ground, after a long gap | The side changes from section to section, not the ground. Black is rare, so it points |
| **Figma** | White, then a black footer | A black slab with the request stands before the footer | One colour always means "start here" |
| **Notion** | One white ground | On the same ground, after its longest gap | A story ends on the tint it opened with |
| **Ramp** | White, with one loud panel in each chapter | The request on white, then a black footer with rounded corners | One loud thing, then 2 or 3 quiet ones |
| **Retool** | Dark from the start | On the same ground, with the first request again | What isn't being read is dimmed |
| **Raycast** | Dark from the start | On the same ground | One part speaks another language: visible lines and mono type for developers |
| **Framer** | Black | On the same ground | One bright event, about two thirds down |
| **Supabase** | Near white, divided by thin lines | On the same ground | The only loud object is a customer's card, in the customer's colour |

2 rules hold across all of them:

- **A step that divides a page is small,** under 11 points. A step of 25 or more belongs to an object with
  corners. Below the bar at the top, a large step across the whole window happens in 2 places only: at a
  chapter in the middle that ends light again, and at a footer that is mostly the site map.
- **A page has a dark chapter across the window or a dark ending,** never both.

## What this site took from it

| Idea | Where it is |
|---|---|
| One dark chapter with a subject, then light again | Experience, in the middle of the home page: a dark sheet in Product, a black ground in Mono, darker paper in Editorial, and one light step in Minimalistic |
| End light, with one dark object | "Work with me" and the footer share one quiet ground. In Product and Mono the card for employers is the one dark card on it. Editorial puts a frame round it, and Minimalistic sets it in the size of the headline |
| A change of split or side in each section | In Product, Selected work is 1 and 2, Experience is a list beside a panel, the problems are text, More work is 2 and 1, Writing is 7 and 5 |
| 2 tones in one block of text | The problems: the question in ink, and the answer after it in grey |
| Pictures for a few, rows for the rest | 3 projects have a drawing. The other work is small cards or rows |
| One loud thing, then quiet ones | In Product, only babit is dark and has a drawing in More work |
| Dim what isn't being read | Picking a year in Experience dims the roles of the others |
| Words are there at once | Sections no longer fade in. Only a drawing waits until it is seen |
| Redraw for a phone | The panel beside the list becomes a card under its row |

## What it left alone

- **More colour.** Strong colour was already 8% of the page, more than on 8 of the 10, and each colour
  means a company.
- **Larger type.** The headline is 40px. Linear uses 44 and Stripe 48.
- Photographs as grounds, gradients, walls of logos, moving rows, video heroes, a third level of cards
  inside cards, and a footer longer than the page before it.

## The typeface of antigravity.google

| | |
|---|---|
| **Face** | Google Sans Flex, for all text on the page |
| **Weights** | 400 and 500, nothing heavier |
| **Headings** | 72/72px, then 54/56, 48/52 and 42/44, and small ones from 24/30 to 20/26. Letter spacing −0.01em |
| **Text** | 17.5/22.75px for an introduction, 15/22 and 14.5/21 for the rest. Menus 14.5 to 15px at weight 500 |
| **Phone** | Headline 37.4/38.9px |
| **Licence** | SIL Open Font License 1.1. It may be served from this site and kept in a public repository |

What makes the page look the way it does is the light weight at large sizes, tight lines and a lot of
room. The sizes themselves are too large for this site.

**It is used here for Product.** Product had Instrument Sans, whose spaces are narrow, so headings needed
extra word spacing. Google Sans Flex doesn't, and it is friendlier beside round corners. Headings are at
weight 500 with −0.03em, because they are smaller here. One file, Latin only, with the weight axis. The
other modes keep their own faces: a serif for Editorial and mono labels for Mono are part of what those
modes say.

## Limits

- These are the English versions for the United States, seen on one day. Stripe changes a section with the
  time of day, and Ramp shows 2 home pages at random.
- How smoothly the pages scroll was not judged.
- The measurements and the pictures are not in this repository.
