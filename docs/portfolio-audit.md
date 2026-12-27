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
| 2 | The Video exhibit said "I put each rendition record and its encode job in one Postgres transaction". That pull request was closed without merging | `WorkExhibit.vue` | **Fixed.** Replaced with the Stripe event inbox: same idea, the owner's commits, merged |
| 3 | Public files name a client in the same sentence that says it is confidential | `docs/voice.md`, `data/work.ts` | **Fixed** in the current files. Open: `main` and git history still have them |

## High

| # | Finding | Where | Result |
|---|---|---|---|
| 4 | "Paid once, even if asked twice" promises more than the code does. The guard stops a second payout being recorded; a crash between transfer and record could still pay twice | `index.vue`, `BentoEscrow.vue` | **Fixed.** Now "A repeated event, one payout record" |
| 5 | "Owned" canary releases and all eight SDKs. Commits show the shared canary library and the start of all eight; colleagues did the rollout setup and now lead several SDKs | `data/work.ts` | **Fixed.** Narrowed to what the commits show |
| 6 | "16 months" at Rixl and "210 operations" were right in October. Commits now span 19 months and the spec has 238 operations | `data/work.ts`, `index.vue` | **Fixed.** 19 months; the operation count is gone so it cannot go stale |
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

Verified in code, commits or merged pull requests: largest contributor to four Rixl services by
commits, billing and client authentication, resumable uploads in the Go SDK, 70/30 escrow, babit,
bloom-parser's 11 formats, the Paymax consolidation, sole engineer on the remittance ledger.

Unverified, and left as they were:

- Four of the five private client systems, and the browser agent. The parcel platform is verified.
- Dates and titles for FoldLabs, Volomn, NHIA, SQE.io, 1go Technologies and Fiverr; the degree dates.
- "Principal backend engineer" as a title at Eazyfit, and its award.
- The linked Hashnode article on Rixl's video pipeline describes the unmerged design from item 2. It lives on Hashnode and only its author can edit it.

## Type and fonts

Instrument Sans was replaced by Schibsted Grotesk on 26 December, and is back since the eighth pass (docs/DESIGN.md). IBM Plex Mono is kept. Both are self-hosted with system fallbacks. Only declared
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
| Rixl | Current | Wrote the chunk planner, splitter, encoder and assembler, and the queue queries behind them, all merged in December 2026. The wider pipeline is shared with a teammate | Present tense, video work listed first |
| Paymax | Part-time | Largest contributor to the first codebase: 542 of its non-merge commits, against 227 for the next person. Wrote all of transport, group management and medical, nearly all of delivery, elections and health insurance, and about half of voting contests. Returned in September 2026 | "One of the largest" corrected to "largest"; "project management" corrected to "group management"; return added |
| FoldLabs | Founder | Its own brief says every project shown is a concept project | "For clients" removed |
| Remittance ledger | Independent, private | Sole author. Holds, replay and failure cases have tests | Moved out of client work, given its own page |
| Parcel delivery platform | Client | Sole author, ongoing | One line, no detail |

**Corrected:** the note "Explicit work, not polling" described a queue design that never merged. The
merged video workers do ask for work on a timer. "One range, one retry" replaces it, and the old
address redirects. The Video demo is back, on the merged design, and the Billing demo's claim moved
to the Rixl page.

**Still open**

- FoldLabs' brand sheet says the name is "foldlab", lowercase. The site keeps "FoldLabs", which matches the domain and the owner's usage.
- Whether Rixl is a contract or a permanent role. The site says contract, as before.
- ClickUp was not read. Nothing here relies on it.

## Third pass: one site, Busha and search

**Why old and new appeared together.** Three separate causes:

| Cause | Result |
|---|---|
| The home page had the new design. Every other page still used the previous narrow layout and label column | **Fixed.** All pages share one width, title style, tiles, menu and footer. The old styles are deleted |
| `prototypes/` held a 1 MB export of the first prototype | **Fixed.** Deleted, with its gap analysis. Git history has both |
| The previous site is still online at `thebravebyte.pages.dev`, and the owner's GitHub profile links to it. `main` also deploys the previous home page until this branch merges | Open: both are the owner's to change |

There were no duplicate routes. `/company` never existed; it now redirects to `/work`.

**Busha** is added as a current role, checked against merged pull requests. Pull requests that are
open or were closed are not mentioned. The page stays at feature level.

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

For the owner to decide:

- Eazyfit's "Type" says "Startup", which is not a kind of employment.
- Several roles overlap in 2026, and two senior titles fall inside the degree years. The site doesn't
  explain either.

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

For the owner to decide:

- What NHIA stands for on the site. Nothing in the repository spells it out, so the pages don't. (Answered
  in the eighth pass.)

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

**Answers from the owner:**

| Question | Answer | On the site |
|---|---|---|
| Available for a new role? | Yes, remote | It says so in 4 places, listed in [DESIGN.md](DESIGN.md) |
| Is usage billing on for Rixl's customers? | Yes | The billing section says what customers are billed for |
| What does NHIA stand for? | Nigeria's national health insurance body | About gives its official name, the National Health Insurance Authority |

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
[DESIGN.md](DESIGN.md#colour).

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
- With browser text at twice its size, some labels in the drawings are cut on a phone.
- Five earlier roles say little or nothing about the work: Volomn, NHIA, SQE.io, Earthly and 1go Technologies.
- `thebravebyte.pages.dev` still serves the first version of the site.
