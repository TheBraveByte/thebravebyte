# Portfolio audit, 24 December 2026

Findings were committed before anything was changed (against `68ef79c`); the last column was
filled in afterwards. **Fixed** means corrected and retested. **Open** means verified but not fixed.
**Unverified** means it could not be checked from here.

How it was checked: every tracked file read; 13 routes, 5 redirects and every link requested; 8 pages
rendered in Chrome at 12 sizes from 320x568 to 2560x1080; claims compared with commits, merged
pull requests and code, not with a CV alone.

## Critical

| # | Finding | Where | Result |
|---|---|---|---|
| 1 | The site's own address does not load. Cloudflare reaches Vercel over plain HTTP, Vercel answers "use HTTPS", and Cloudflare returns that to the visitor forever. Vercel itself answers 200 over HTTPS. Every `foldlabs.pro` host tested is affected | Cloudflare SSL/TLS mode for `foldlabs.pro` | **Fixed** by the owner. Both hosts answer 200 on 26 December |
| 2 | The Video exhibit described an early design, and not the one that was built | `WorkExhibit.vue` | **Fixed.** Replaced with the part that takes in payment events |

## High

| # | Finding | Where | Result |
|---|---|---|---|
| 4 | "Paid once, even if asked twice" promises more than the code does. The guard stops a second payout being recorded; a crash between transfer and record could still pay twice | `index.vue`, `BentoEscrow.vue` | **Fixed.** Now "A repeated event, one payout record" |
| 5 | What was said about releases and the SDKs at Rixl was wider than what the commits show | `data/work.ts` | **Fixed.** Narrowed to what the commits show |
| 6 | 2 figures about Rixl were out of date | `data/work.ts`, `index.vue` | **Fixed.** One is corrected, and the other is gone so it can't go stale |
| 7 | The Eazyfit website link is dead: the domain has no DNS records. Google Play works | `data/work.ts` | **Fixed.** Link removed, badge now "On Google Play". Open: the domain itself |
| 8 | One failed Hashnode request, or one bad date, empties the article list for up to an hour | `writing/index.vue`, `utils/hashnode.ts` | **Fixed** in part. Retries three times and skips a bad item. Open: a longer outage still shows the fallback message |
| 9 | The babit tile reserves no space on tablets, so the page jumps when its screenshot loads | `index.vue` | **Fixed.** Same height before and after the image loads |
| 10 | Going to another page from partway down animates the scroll to the top | `tailwind.css`, no router options | **Fixed.** A new page starts at the top at once |
| 11 | Two diagrams animate forever with no way to stop them (WCAG 2.2.2) | `BentoSdks.vue`, `PipelineDiagram.vue` | **Fixed.** Three passes once on screen, then still |
| 12 | 39 packages in the install tree have published security advisories, 8 critical, mostly in build tools | `package-lock.json` | **Fixed** in part. 39 down to 10 (none critical), within existing version ranges |

## Medium

| # | Finding | Where | Result |
|---|---|---|---|
| 13 | On phones, each case-study label sits closer to the value above than to its own | `work/[slug].vue` | **Fixed** |
| 14 | Diagram labels shrink to about 5 to 8px on phones | `BentoSdks.vue`, `PipelineDiagram.vue` | **Fixed.** Redrawn for narrow screens: 9px or more at 375px wide |
| 15 | Article dates depend on the reader's time zone, so server and browser can disagree | `writing/index.vue` | **Fixed** |
| 16 | The menu does not mark its section on case-study and note pages | `TheHeader.vue` | **Fixed** |
| 17 | Anchors on inner pages land under the sticky header | `tailwind.css` | **Fixed** |
| 18 | After filtering on a phone, "How I use AI" links to a hidden tile | `index.vue` | **Fixed** |
| 19 | Notes jump from h1 to h3 | `stories/*.md` | **Fixed** |
| 20 | Page changes are not announced to screen readers; the play button reads "Pause, pressed" | `app.vue`, `CareerPath.vue` | **Fixed** |
| 21 | Dark theme never sets `color-scheme`, so scrollbars stay light | `tailwind.css` | **Fixed** |
| 22 | Work, Writing and About share the home page's social title; server errors are titled "Not found" | pages, `error.vue` | **Fixed** |
| 23 | Weight 550 is requested but not declared, so browsers use 600 | `index.vue` | **Fixed** |
| 24 | `tailwind.config.ts` is never loaded; unused classes, tokens, data fields and 8 image files | several | **Fixed**, except unused text fields in `data/work.ts`, kept as a record of checked claims |
| 25 | `information-architecture.md` describes groups, a CV and a CMS that no longer exist | docs | **Fixed** |

## Low

| # | Finding | Result |
|---|---|---|
| 26 | Button and segmented-control styles are copied between components | **Fixed** for buttons. The two segmented controls stay separate: one is a tab list, one a toggle |
| 27 | The Telegram note links to the old `pages.dev` site, still live | **Fixed.** Links to Hashnode. Open: the old site is still online |
| 28 | Manifest and favicon use the previous colours | **Fixed** for the manifest and SVG icon. Open: PNG icons |
| 29 | "API docs" goes through two redirects | **Fixed** |
| 30 | No type-check script; no linter or tests | **Fixed** for types (`npm run typecheck`). Open: no linter or tests |
| 31 | Career playback can stay on if reduced motion is switched on midway | **Fixed** |
| 32 | `og.png` has the previous type and colours | **Fixed** |

## Already correct

- Every internal route returns 200, unknown ones 404, and direct access and refresh work.
- All external links respond apart from item 7. LinkedIn blocks automated checks, so that one is unverified.
- No horizontal overflow at any of the 12 sizes. No third-party requests. No missing assets.
- Fonts are self-hosted variable files with `swap`; layout shift from loading is 0.016 or less.
- axe reported no violations on the pages tested.
- Home is 1184px wide and reading pages 840px, on purpose.

## Routes and links

| Address | Result |
|---|---|
| `/`, `/work`, `/writing`, `/about`, 5 case studies, 4 notes | 200, directly and on refresh |
| `/blog`, `/cv`, `/process`, `/article/*`, two old `/writing/*` | Redirect as intended, checked on the live Vercel address |
| Unknown addresses | 404 with links back |
| `/work/` with a trailing slash | 200, with the canonical link pointing to the version without it |
| GitHub, Hashnode, Earthly, Rixl, babit, bloom-parser, Google Play, Zig | 200 |
| LinkedIn | Unverified: it refuses automated requests |
| `foldlabs.pro`, `yusuf.foldlabs.pro` | 200 since item 1 was fixed |

## Claims

This list is from 24 December. Every role was checked again in the [tenth pass](#tenth-pass-27-december-2026-every-role-and-4-modes-again),
and where the two differ, the tenth pass is right.

Verified in code, commits or merged pull requests: billing and client authentication at Rixl, resumable uploads in
the Go SDK, 70/30 payouts, babit, bloom-parser's 11 formats, the Paymax consolidation, sole engineer on the
remittance ledger.

## Type and fonts

Instrument Sans was replaced by Schibsted Grotesk on 26 December and came back in the eighth pass. Since the tenth pass Product is set in Google Sans Flex, and each of the other modes has its own typefaces ([DESIGN.md](DESIGN.md#type)). All are self-hosted with system fallbacks. Only declared
weights are used now. Every inner page shares one title style, `.page-title`. Rendering was checked in Chrome only.

## Responsive, accessibility and performance

- 8 pages at 12 sizes (320, 360, 390, 430, 768, 844 landscape, 1024, 1180, 1280, 1440, 1920, 2560): no overflow or spill. Home at 9 widths: no overlapping tiles.
- axe: no violations on home (dark, light, phone), work, a case study, writing and about. Tabs work by keyboard, content shows without JavaScript, and motion stops under reduced motion.
- On a throttled connection (1.6 Mbps, 150 ms): largest paint 0.9 to 1.5s, down from 3.4s on case studies. Layout shift 0.016 or less.
- Build and type check pass.
- Not tested: Safari, Firefox, real phones or a screen reader.

## Rixl UI and the Bento reference

"Rekizel UI" was read as Rixl UI, `@rixl/ui`. The assessment and the comparison with the Rixl
dashboard's Bento library are in [DESIGN.md](DESIGN.md). ClickUp itself could not be opened.

## Second pass: experience and ownership

The owner confirmed each relationship on 24 December 2026. The work itself was checked against
commits, `git blame` on main branches, and merged pull requests.

| Entry | Relationship | What the evidence shows | Change |
|---|---|---|---|
| Rixl | Current | Wrote most of the video encoding work. The wider pipeline is shared with a teammate | Present tense, video work listed first |
| Paymax | Part-time | Largest contributor to the first codebase. Wrote all of transport, group management and medical, nearly all of delivery, elections and health insurance, and about half of voting contests. Returned in October 2026 | "One of the largest" corrected to "largest"; "project management" corrected to "group management"; return added |
| FoldLabs | Founder | Its own brief says every project shown is a concept project | "For clients" removed |
| Remittance ledger | Independent, private | Sole author. Holds, replay and failure cases have tests | Moved out of client work, given its own page |
| Parcel delivery platform | Client | Sole author, ongoing | One line, no detail |

**Corrected:** the note "Explicit work, not polling" described an early design. "One range, one retry" replaces it,
and the old address redirects. The Video demo is back, on the merged design, and the Billing demo's claim moved
to the Rixl page.

**Still open**

- FoldLabs' brand sheet says the name is "foldlab", lowercase. The site keeps "FoldLabs", which matches the domain and the owner's usage.
- ClickUp was not read. Nothing here relies on it.

## Third pass: one site, Busha and search

**Why old and new appeared together.** Three separate causes:

| Cause | Result |
|---|---|
| The home page had the new design. Every other page still used the previous narrow layout and label column | **Fixed.** All pages share one width, title style, tiles, menu and footer. The old styles are deleted |
| `prototypes/` held a 1 MB export of the first prototype | **Fixed.** Deleted, with its gap analysis. Git history has both |
| The previous site is still online at `thebravebyte.pages.dev`, and the owner's GitHub profile links to it. `main` also deploys the previous home page until this branch merges | Open: both are the owner's to change |

There were no duplicate routes. `/company` never existed; it now redirects to `/work`.

**Busha** is added as a current role, checked against merged work. The page stays at feature level.

**Removed from project pages:** the "Owned end to end" and "Impact" sections, which repeated the list
above them, and the Eazyfit award, which could not be verified. **Reworded:** the attendance, WhatsApp,
arbitrage, compliance and parcel entries, now one sentence each. The arbitrage, compliance and parcel
roles read "Backend engineer". The home page no longer says "available for roles and contract work".

**Search and answer engines:** each page has its own title, description, canonical address and social
text. Structured data covers the person, FoldLabs, the work list, breadcrumbs, notes and the two
open repositories, and says only what the page shows. Note dates are in the sitemap.

## Fourth pass (26 December 2026): React, and an independent review

Fixed:

- Back could leave the wrong page on screen after a `#` link (new in the port, caught by the test).
- Picking a filter on a phone could jump to the top of the page. Demo tabs and buttons changed the
  page height. Three demo values were 2.47:1 in the light theme.
- The Eazyfit page showed a marketing screenshot with delivery and rating figures this site can't
  support. Removed. The babit page showed a pricing menu for a personal project; it now shows a receipt.
- The first demo was the one whose server side was not live when it merged. Video now comes first.
- The browser agent tile is gone at the owner's request.
- The home page lists client systems without repeating the descriptions on /work.

## Fifth pass (26 December 2026): four independent reviews

Fixed:

- Printing left most sections blank, because they are hidden until scrolled to. Every page now prints in
  full and in light colours, and About prints as a one page CV on A4 and Letter.
- Busha was in a plain list. The lead projects are now Busha, Rixl and Eazyfit.
- The site said the first version of all 8 Rixl SDKs was written by the owner. The public commits show the
  owner started all 8 repositories, and the Go client is generated from one spec. The site now says that.
- About opened with the home headline word for word. It now opens with name, role and country.
- The first role on About had a 37px target. It is 49px.
- Buttons, tabs and the slider kept a shadow or gradient from Rixl UI. They are flat.
- Unused styles, colours, exports and one original image are gone.

## Sixth pass (26 December 2026): size, colour and drawings

Fixed:

- The type was too large. The home headline went from 80px to 52px and page titles from 56px to 40px, and
  the other sizes came down with them (docs/DESIGN.md).
- Each project had a colour of its own beside the orange. Orange is now the only accent.
- "Try again" and "another worker" were drawn the same way. A failure line now ends in one of 4 ways.
- The Rixl page repeated the SDK drawing from the home page. It opens with the video encoding demo.
- After the upload demo finished, it still said "The next try starts where the last one dropped."
- The career chart drew whole years, so a 14-month job filled two. Rixl, Eazyfit and Paymax are now drawn
  by month. The other roles still cover whole years.
- The GitHub profile and its README link to this site and to the first version, as the owner asked.

Checked in Chrome: 15 pages at 7 widths, light and dark, every control pressed. axe found nothing once the
animations had ended. Not tested: Safari, Firefox, a real phone, a screen reader.

## Seventh pass (26 December 2026): four presentation modes

The site had 4 modes, with the same words, pages and demos in each. A first visit opened with the choice, and
a strip above the header changed it afterwards. Mono was the default. The eighth pass replaced this with one
design.

Also changed:

- A project page keeps what the company does apart from what the owner did. Each contribution has a title,
  the kind of engineering it is, and an address of its own.
- Home lists 14 problems as questions. Each one opens the contribution that answers it.
- Rixl links to rixl.com instead of its API docs, and Paymax to paymax.ng.
- The site can also be built as plain files for Cloudflare Pages
  ([information-architecture.md](information-architecture.md)).

**Claims corrected.** Every contribution was compared again with merged code. These were wrong or too broad:

| Where | It said | It says now |
|---|---|---|
| Eazyfit | Front, side and back photos in place of a tape measure | Measurements are estimated from a front photo. Side and back are optional |
| Eazyfit | Verified stylists | Approved stylists |
| Eazyfit | The last 30 percent is paid on delivery | It is paid when the order is completed |
| Paymax | Built by about 20 engineers | Built by a team |
| Remittance ledger | Every movement of money is a double entry | Each payment in is. Payouts aren't in it yet, and refunds aren't built |
| Rixl | Distributed encoding, without saying who did what | Most of the encoder settings are a teammate's |
| Rixl | Resumable uploads in the Go SDK | The same, and that the server side isn't live yet |
| Rixl note | The joined video has the same segments as one encoded in a single pass | Removed |
| Busha | Stocks in the staff platform: the catalogue, holdings and transactions | The staff view of a customer's holdings and transactions |
| Busha | Staff audit logs for each business | Most of the history that shows who did what |

Checked in Chrome on the final build: 15 pages in 4 modes at 7 widths, light and dark, with no overflow,
clipped text or script errors. axe found nothing at the 2 widths it ran on. The opening screen passed 64
checks, among them blocked storage, no JavaScript and reduced motion. Links inside a page land on their
title, and Back returns to the same place. Choosing and switching also work in WebKit, the engine Safari
uses. Not tested: Safari itself, Firefox, a real phone, a screen reader.

Still open: the reviewers who scored the modes were AI.

## Eighth pass (26 December 2026): one design

The owner saw the 4 modes live and asked for one design, with no choice for a visitor to make. Product stays. The
other 3, the opening screen and the switcher are commented out and not deleted. Why Product, and how to bring one
back, is in [DESIGN.md](DESIGN.md). Both sets of steps there were followed on a copy. With all 4 back on, the
opening screen and the switcher passed the same 64 checks as before. Mono by itself builds and works too.

Also changed:

- On a wide screen the headline, the demo and my recent roles fill the first screen and share their edges. The
  line beside the portrait gives the role, where it repeated the name above it.
- The failures on a project page share one card. A problem on Home names its project in that project's colour,
  without a pill.
- The babit receipt was shown larger than the picture is sharp. The portrait on Home came as a file of up to
  800px for a circle of 48px. Both are fixed.
- The icons and the share picture still had an orange dot and a typeface the site no longer uses. They match it
  now.
- Printing no longer changes to Mono. Cards print as a thin line on white paper, and About still fits one page.

**Missing work.** The owner's GitHub organizations were checked for work the site left out. Two things are added to
About: the ride-booking API at 1go Technologies, and recent work in Rust at Rixl.

Checked in Chrome on the final build: 15 pages at 14 widths, light and dark, with no overflow, clipped text or
script errors. axe found nothing at the 3 widths it ran on. Nothing moved while loading, on 64 loads. On slow 4G
the headline shows after 0.9 seconds on a phone. A browser that remembers another mode, or a link with
`?design=`, gets the page as it is. The pages were also looked at in WebKit. Not tested: Safari itself, Firefox,
a real phone, a screen reader.

Still open:

- Home is long on a phone, close to 12 screens.
- The design hasn't been scored again since the fixes.
- `thebravebyte.pages.dev` still serves the first version of the site.

## Ninth pass (27 December 2026): colour

The owner asked for the use of colour to be thought through again, on every page. Black, white and grey are now the
owner's own, and a colour is a company they worked for. The palette, the rules and the reasons are in
[DESIGN.md](DESIGN.md#products-colours).

Also changed:

- A project page ends with the way to the next project, then a card for someone who is hiring.
- In the lists on a project page, titles stand on the left and words on the right. They used to swap sides.
- A note links to the project it comes from.

Faults that were there before and are fixed:

| Where | What was wrong |
|---|---|
| Work | The arrow on a company's card didn't open its page |
| About | The line in the fire detector looked movable and wasn't. A mouse or a finger can drag it now |
| Demos | The chosen option was hard to tell from the others |
| Experience by year | The years didn't look like buttons |
| Larger browser text | The menu, the footer's address and Home were wider than a small screen |
| Without JavaScript | The name of the chosen demo couldn't be read |

Checked in Chrome on the final build: 15 pages at 9 widths, light and dark, with no overflow, clipped text or script
errors. axe found nothing at the 3 widths it ran on. Nothing moved while loading, on 21 loads. The words of every link
and button were measured under the pointer, 1,102 in all, and none fell below 5.6:1. Larger text, forced colours,
print and WebKit were looked at too. With the other 3 designs switched on in a copy, only the end of a page, "Read
more" and the details of a note look different. Not tested: Safari itself, Firefox, a real phone, a screen reader.

Three reviewers looked at an earlier version of these colours, all AI: one compared it blind with the live site, one
used every page as a visitor, one read the code. Most of what they found is fixed. The result hasn't been scored since.

Still open:

- Home is long on a phone.
- With browser text at twice its size, some labels in the drawings are cut on a phone. (Fixed in the tenth pass.)
- Five earlier roles say little or nothing about the work: Volomn, NHIA, SQE.io, Earthly and 1go Technologies. (Answered in the tenth pass.)
- `thebravebyte.pages.dev` still serves the first version of the site.

## Tenth pass (27 December 2026): every role, and 4 modes again

The owner asked for every role to be checked against its evidence, for the 4 modes and the opening screen to come
back, and for a page that isn't one white sheet with a black end.

**The roles.** All 11 were checked against commits, reviews and documents. The reports stay private, because they
name private repositories and colleagues. What changed on the site:

| Role | It said | It says now |
|---|---|---|
| Busha | ID checks on the owners of a business | The type and expiry date of an owner's ID, and a daily job that finds the ones about to expire |
| Rixl | The largest contributor to the core API, auth, gateway and analytics services | The main author of the core API and the analytics service. Sign-in and the gateway are shared with a teammate |
| Eazyfit | Escrow in 2 stages, and guest checkout | Payouts in 2 parts. Guest checkout is a colleague's work that the owner reviewed and merged |
| Paymax | Back in September and October 2026 | Back for October 2026. What teammates started is named as theirs |
| Volomn | A title and a year | A software studio, about 3 months in 2024 |
| NHIA | Senior software engineer | Software engineer on a contract, who built the whole server of a complaints app. 2 colleagues built the app |
| SQE.io | Applied ML researcher | Python developer of research prototypes. The neural networks stayed experiments |
| Earthly | Technical writer, 2023 to 2024 | Contributing writer: 1 tutorial, published in August 2023 |
| 1go Technologies | An API for booking campus rides | The API behind the booking site of a bus service for students, and most of the server code for a marketplace for tours |
| The Telegram bot note | 3 payment providers, and every payment event kept | Code for 3 providers, of which the last version uses 1. Nothing about keeping events |

Home shows every role now, with what the company does and what the owner did there. Several ran at the same time. Their
bars overlap, and the site never adds them up to a number of years.

**The page.** 10 company sites were measured ([design-research.md](design-research.md)). Home now has one part with a
ground of its own, Experience, in the middle, and a quiet end with one dark card or button. Every mode builds that in
its own way ([DESIGN.md](DESIGN.md)). Product is set in Google Sans Flex, the typeface of antigravity.google. The
switch between the modes is a menu in the header, where it was a strip above it.

Faults that were found on the way and are fixed:

| Where | What was wrong |
|---|---|
| Work | Replay on a company's card opened the project's page |
| About | The names of companies were small targets on a phone |
| Experience by year | The names of dimmed roles were too faint to read |
| Forced colours | The bars of the roles, and the broken link in babit's drawing, disappeared |
| Without JavaScript | "Play the years" and Replay were there and did nothing |

Five reviewers then used the finished pages, all AI: a hiring manager with one minute, a contract client, a recruiter on a
phone, somebody with a keyboard and a screen reader, and an engineer who read the code. Each finding was checked, and nearly all
are fixed. The ones that mattered most:

| Where | What was wrong |
|---|---|
| Experience, in Product | On a wide screen the links in the open role couldn't be clicked |
| Experience, on a phone | A role that was pressed jumped away when the one above it closed, and the years scrolled out of sight |
| Experience by year | The end of a current role's bar and the word "now" didn't line up |
| Opening screen | It stayed empty when it was opened from a page other than Home, and Escape during its movement changed the choice |
| Keyboard | A change of page lost the place. The ring round a few links was invisible |
| Back | After a link to a part of the page, it went to that part and not to where the page was left |
| Large text | At twice the size, drawings were cut on a phone |

Checked on the final build, in all 4 modes:

- In Chrome, 15 pages at 12 widths from 320 to 1920px, light and dark, 1,440 loads: no overflow, cut text or script
  errors, and axe found nothing on 360 of them. One flaw is left: in Mono, on the narrowest phones, 2 words in babit's
  drawings come close to the edge of their box.
- 228 links that lead to a part of a page land on its title, and Back returns to the same place.
- 1,560 words of links and buttons under the pointer: none below 4.5:1.
- The opening screen passed 110 checks, among them blocked storage, no JavaScript, a finger, and less motion.
- With browser text at up to twice its size, 396 loads: nothing leaves the window or its card.
- Nothing on a page moves by more than 0.01 while it loads. On a slow phone connection the headline shows after about
  1 second.
- Every link to another site answers. LinkedIn refuses automated checks.
- Paper: Home takes 7 or 8 pages, About 2. Forced colours, no JavaScript, a build with 3 modes and one with 1 were
  looked at too.
- Home, About and one project were also opened in WebKit, the engine of Safari.

Not tested: Safari itself, Firefox, a real phone, a real screen reader.

Still open:

- Whether the site keeps 4 modes or shows one. (Answered in the eleventh pass.)
- What the owner still has to confirm about the older roles.
- The modes haven't been scored since they were redrawn.
- `thebravebyte.pages.dev` still serves the first version of the site.

## Eleventh pass (27 December 2026): Editorial, and only Editorial

The owner chose Editorial, found it too basic, and asked for 2 or 3 significant things about SQE.io.

- **One design.** Mono, Minimalistic and Product are commented out, not deleted. The opening screen and the menu in the
  header are gone with them. A visitor who had chosen another mode now gets this one.
- **Editorial was drawn again.** The first version was thin lines on one cream sheet. Now yellow marks what is mine,
  black is the drawing a page leads with, and grey is every other one ([DESIGN.md](DESIGN.md)). The mark is back beside
  the name in the header.
- **SQE.io** is one sentence: 2 small PyTorch networks, called experimental because neither was measured on data it
  hadn't seen, and the module that reads blockchain test networks. The dot code and its drawing are gone, as the owner
  asked.
- **The icons and the share picture** are in the new colours.

Checked in Chrome on the final build:

- 15 pages at 12 widths, light and dark, 360 loads: no overflow, cut text or script errors, and axe found nothing on 90
  of them. One flaw is left: at 768px, 2 words in babit's drawing come close to the edge of their box.
- 57 links to a part of a page land on its title, and 1,326 words under the pointer stay above 4.5:1.
- With text at up to twice its size, 99 loads: nothing leaves the window. The name and the portrait did at first.
- Paper, forced colours, no JavaScript, and 5 pages in WebKit were looked at.
- A copy with all 4 modes switched on again passes the type check. It was not built or looked at.

Not tested: Safari itself, Firefox, a real phone, a real screen reader.

## Twelfth pass (27 and 28 December 2026): a quiet Editorial

The owner found the yellow and black Editorial too busy, too bold and heavy, and asked for something learned from
engraving and editorial design without copying it.

**The first answer was wrong.** The rules of the page became the drawing: lines across the first screen parted where a
role started, and each project had a strip of lines that did what its system does. It passed every check in the list
below, and the owner's reaction was to ask what it was. The faults, seen afterwards:

- A third of the first screen was a pattern that needed a caption.
- The oldest and least important role was one of its largest shapes, because it was the longest.
- The names in it stood again right below, in words.
- The strips on the project pages weren't explained at all.

15 sites of engineers and of companies that sell backends were studied before anything was changed
([design-research.md](design-research.md)). Then all of it was taken out.

| | Yellow and black | Now |
|---|---|---|
| First screen | Words and a portrait | The headline beside a running demo, with the roles under it |
| Headings | Piazzolla at weight 800 | Newsreader at weight 400 |
| Rules | 6, 5 and 1px | 1px |
| Colour | Black, white and solid yellow | 1 ink on ivory. Gold only for what was done again |
| Texture | None | Hatching for what isn't finished, inside labelled drawings |
| Experience | Bars | Bars again. Where one isn't solid, the dates are rough |
| The end | A yellow notice | One dark panel |
| Fonts | 184 KB | 302 KB, for the optical sizes and a real italic |

No word about the work changed.

Checked in Chrome on the final build:

- 15 pages at 11 widths from 320 to 1920px, light and dark, 330 loads: no overflow, cut text or script errors, and axe
  found nothing on 60 of them.
- The keyboard reaches everything on 6 pages with a visible ring. 17 links to a part of a page land on its title.
- Picking a year, opening every role and the 3 demos work.
- When the fonts are 2 seconds late the page moves by 0.02 at most. On a slowed connection and processor the largest part
  of the first screen is there after 1.2 seconds. It was 2.0 with the lines.
- With text at twice its size on a phone of 320px, nothing leaves the window on 5 pages.
- About prints on 2 pages. Forced colours were looked at.
- 4 pages in WebKit, the engine of Safari, and the static build for Cloudflare.
- A copy with all 4 modes switched on builds, and its menu works.

Not tested: Safari itself, Firefox, a real phone, a real screen reader. And nobody who hires has been asked what they see
in the first seconds.

Still open: the small page of Editorial on the opening screen shows an older version. Nobody sees it while there is one
design. With 4 modes on, the first screens of Editorial and Product have the same layout.

## Thirteenth pass (28 December 2026): the film, the roles and a colour system

The owner rejected the headline beside a demo as not creative, chose the idea in which the portrait is the video, and then
approved how it scrolls. This pass built it into the site, asked again how 11 roles should be shown, and replaced one gold with a
colour system. The research is in [design-research.md](design-research.md) and the system in [DESIGN.md](DESIGN.md).

| | Before | Now |
|---|---|---|
| First screen | The headline beside a demo | A portrait that breaks and is drawn again. It turns into the projects, then into the years |
| Experience | A table whose rows open | The years as the end of the film, then all 11 roles open under them |
| Selected work | A third telling of Busha, Rixl and Eazyfit | Gone from Editorial. Its drawings stand in the roles |
| Colour | Blue-black ink, ivory and gold | Warm paper and ink. Gold for a repair, red for a fault, in both themes |
| Pattern | None | An engraving on a coin and behind the portrait |
| The end | A dark panel | The portrait again, beside the 3 ways to reach me |

No claim about the work changed.

**Found and fixed on the way:**

- Gold lines stayed on the portrait where a strip had been mended. The owner asked what they were, so they are gone.
- The demos stood in the right half of the page with nothing beside them.
- On a small or low window the headline ran under the header, and the years were cut off.
- With text set to 150 percent or more on a phone, the words of the film ran over the header. They are plain sections there now.
- In forced colours the bars of the years couldn't be seen.
- About printed on 3 pages, and Home on 10. They take 2 and 7.
- The list of roles had no heading of its own for a screen reader. It has one now.
- The film's row of names slid under the clear header as the film left. The header gets its ground before that.

**Checked in Chrome on the final build:**

- 15 pages at 11 widths from 320 to 1920px, light and dark, 330 loads: no overflow, cut text or script errors, and axe found
  nothing on 60 of them.
- The film at 8 window sizes, from 320 by 568 to 1920 by 1080, and a phone on its side.
- The theme follows the system, live, until one is chosen. The choice is kept, is set before the first paint, and repaints the film.
- Every scene can be reached from the row at its foot and by keyboard. Pause, "Crash a worker", links into the years, a bar
  that leads to its role, Back and Forward work.
- Less motion, no JavaScript, forced colours, paper, and the browser's own text size at 150 and 200 percent.
- On a slowed connection and a processor 4 times slower, the largest part of the first screen is there after 2 seconds on a
  desktop and 0.6 on a phone, the page moves by 0.005 at most, and the film runs at 60 frames a second.
- Home, Work and Writing in WebKit, the engine of Safari, and the static build for Cloudflare.
- A copy with all 4 modes switched on: Mono, Minimalistic and Product open with their own first screen and have nothing of
  the film on it, and the menu works.

Not tested: Safari itself, Firefox, a real phone, a real screen reader. There are no automated tests or lint rules in this
repository; the type check and the build stand in for them.

Still open:

- With all 4 modes on, the other 3 also fetch the cut-out portrait, though they don't show it.
- The small page of Editorial on the opening screen shows an older version.
- Nobody who hires has been asked what they see in the first seconds.

## Fourteenth pass (28 December 2026): colour, large windows and Product as an option

The owner liked the film, and found 3 things: every variant was a shade of black, the page didn't use a large window, and the
pages other than Home had no colour.

| | Before | Now |
|---|---|---|
| Colour in Editorial | Ink, warm paper and gold | The same ink for my words, and one ink and one paper for each company |
| Work, Writing, About, notes and projects | Plain paper | Each opens on the paper of the work it is about, and its drawings lie on it |
| Large windows | 1200px, whatever the window | Up to 76 percent of the window, and type that grows a little |
| Portrait | An older photo | A newer one, black and white |
| Modes | Editorial | Editorial, with Product as an option in the header |
| Product's first screen | The headline beside a demo | The photo in a T-shirt that wears the work of the company that is picked |

No claim about the work changed. The share image shows the same photo and colours as the site. The rules are in
[DESIGN.md](DESIGN.md). `thebravebyte.pages.dev` no longer serves the first version of the site: it was replaced today.

**Found and fixed on the way:**

- The bars of current roles ran far past the years on a wide window.
- In the dark theme the text of the first screen ran over the white shirt on tall windows.
- The film threw an error, or came back in the wrong size, when somebody changed mode or resized the window in Product.
- Roles were printed in a very narrow column.

**Checked in Chrome, in both modes:**

- 10 pages at 8 widths from 320 to 3440px, light and dark, 320 loads: no overflow, cut text or script errors, and axe found
  nothing in 120 scans.
- The film at 11 window sizes, theme, pause, "Crash a worker", links, Back and Forward, the keyboard, less motion and no JavaScript.
- Changing mode in both directions, on Home and on Work, and after a resize. The choice is kept on the next visit.

Not tested: Safari itself, Firefox, a real phone, a real screen reader.

Still open:

- Product also fetches the portrait of Editorial, which it doesn't show. On a slowed connection its own photo is there after 3.4
  seconds on a desktop, against 1.9 for Editorial.
- The small page of Editorial on the opening screen shows an older version. Nobody sees it with fewer than 3 modes.

## Fifteenth pass (29 December 2026): facts first

A review of the live site gave the concept and the look high marks, and proof of impact and a quick read for recruiters low ones.
The design stayed. This pass put facts on top of it.

| | Before | Now |
|---|---|---|
| First screen | What I do at 2 companies | "Mostly in Go", what I build, where I am, the tools, and "Download CV" |
| Roles in Editorial | 11, all open | The 4 companies with a page, and 7 more behind one line |
| A role | What I did | One sentence on what changed, then what I did |
| Volomn | "Backend work in Go" | The product, Wayg, and what people did with it |
| AI | babit in "More work" | A section of its own, a note on writing the spec first, and AI training on About |
| AI work | Mercor | Mercor and Turing, named as contracts, with no project, client or rate. The skills I use with coding agents are public and linked |
| Real figures | None at a company | A film of 2 hours 35 minutes kept all 222,877 frames in a test at Rixl |
| The talk | "Slides of a talk" | The event and the date, on Home and About |
| CV | None to download | The résumé, 2 pages, checked by reading its text back in order |
| AI on About | "How I review code with AI", 3 steps and 2 | "How I work with AI": what coding agents do first, and the 4 decisions that stay with me |
| The encode on Home | 6 times | 4 times |

**New numbers, measured on 29 December 2026 on an Apple M4:** bloom-parser reads a CSV of 10,000 rows in about 11 milliseconds and
the same rows in XLSX in about 50. babit checks a receipt, with 2 permissions in its chain, in about 0.06. Both are my own projects.

**Found and fixed on the way:** in print, About showed its contact section although it was marked as hidden.

**Checked in Chrome, in both modes:** 16 pages at 8 widths from 320 to 3440px, light and dark, 512 loads and 128 axe scans, no faults.
The 7 roles opened, at 7 widths. The film at 11 window sizes. A link to a folded role from the years and from outside, the keyboard, print and
no JavaScript. The years were complete after each of 3 jumps to "All 11 roles", on a desktop and a phone size.

Not tested: Safari, Firefox, a real phone, a real screen reader.

**Confirmed by the owner on 29 and 30 December 2026:** the talk was given, the film test may be published, there is no start date on
the site, and the role at Eazyfit is co-founder and principal backend engineer.

**A review of the places this site links to, 30 December 2026.** On this site: the demos open on Video, babit is called an early project and
credits Solari with a link to the public post about it, Eazyfit is called an early launch, and the skills links open the skill and the page they talk about. bloom-parser's demo
has a note that it starts slowly. The sites of babit and bloom-parser live in their own repositories.

**Decided by the owner on 30 December 2026:** the site gives no hours, and asks people to get in touch. The upload demo links to the code on the main branch, not to a pull request.

**The studio's name** is foldlab, as on its own site and in its brand guide. Its domain is foldlabs.pro.

**Decided by the owner on 31 December 2026:** foldlab is something they are building, not a registered company, and it is not in the spotlight here. It left the
roles, the Work page, "Work with me" and the structured data, and keeps one link in the introduction on About.

**Needs the owner:** a quote that a colleague agrees to publish, what AI got wrong in a real change, and an email address on the own domain.
