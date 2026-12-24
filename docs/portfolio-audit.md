# Portfolio audit, 24 December 2026

Findings recorded before anything was changed, on commit `68ef79c`. The result of each one is in
the last column. **Fixed** means corrected and retested. **Open** means verified but not fixed.
**Unverified** means it could not be checked from here.

How it was checked: every tracked file read; 13 routes, 5 redirects and every link requested; 8 pages
rendered in Chrome at 12 sizes from 320x568 to 2560x1080; claims compared with commits, merged
pull requests and code, not with a CV alone.

## Critical

| # | Finding | Where | Result |
|---|---|---|---|
| 1 | The site's own address does not load. Cloudflare reaches Vercel over plain HTTP, Vercel answers "use HTTPS", and Cloudflare returns that to the visitor forever. Vercel itself answers 200 over HTTPS. Every `foldlabs.pro` host tested is affected | Cloudflare SSL/TLS mode for `foldlabs.pro` | Open: owner's Cloudflare account. Set the mode to Full (strict) |
| 2 | The Video exhibit said "I put each rendition record and its encode job in one Postgres transaction". That pull request was closed without merging | `WorkExhibit.vue` | Pending |
| 3 | Public files name a client in the same sentence that says it is confidential | `docs/voice.md`, `data/work.ts` | Pending |

## High

| # | Finding | Where | Result |
|---|---|---|---|
| 4 | "Paid once, even if asked twice" promises more than the code does. The guard stops a second payout being recorded; a crash between transfer and record could still pay twice | `index.vue`, `BentoEscrow.vue` | Pending |
| 5 | "Owned" canary releases and all eight SDKs. Commits show the shared canary library and the start of all eight; colleagues did the rollout setup and now lead several SDKs | `data/work.ts` | Pending |
| 6 | "16 months" at Rixl and "210 operations" were right in October. Commits now span 19 months and the spec has 238 operations | `data/work.ts`, `index.vue` | Pending |
| 7 | The Eazyfit website link is dead: the domain has no DNS records. Google Play works | `data/work.ts` | Pending |
| 8 | One failed Hashnode request, or one bad date, empties the article list for up to an hour | `writing/index.vue`, `utils/hashnode.ts` | Pending |
| 9 | The babit tile reserves no space on tablets, so the page jumps when its screenshot loads | `index.vue` | Pending |
| 10 | Going to another page from partway down animates the scroll to the top | `tailwind.css`, no router options | Pending |
| 11 | Two diagrams animate forever with no way to stop them (WCAG 2.2.2) | `BentoSdks.vue`, `PipelineDiagram.vue` | Pending |
| 12 | 39 packages in the install tree have published security advisories, 8 critical, mostly in build tools | `package-lock.json` | Pending |

## Medium

| # | Finding | Where | Result |
|---|---|---|---|
| 13 | On phones, each case-study label sits closer to the value above than to its own | `work/[slug].vue` | Pending |
| 14 | Diagram labels shrink to about 5 to 8px on phones | `BentoSdks.vue`, `PipelineDiagram.vue` | Pending |
| 15 | Article dates depend on the reader's time zone, so server and browser can disagree | `writing/index.vue` | Pending |
| 16 | The menu does not mark its section on case-study and note pages | `TheHeader.vue` | Pending |
| 17 | Anchors on inner pages land under the sticky header | `tailwind.css` | Pending |
| 18 | After filtering on a phone, "How I use AI" links to a hidden tile | `index.vue` | Pending |
| 19 | Notes jump from h1 to h3 | `stories/*.md` | Pending |
| 20 | Page changes are not announced to screen readers; the play button reads "Pause, pressed" | `app.vue`, `CareerPath.vue` | Pending |
| 21 | Dark theme never sets `color-scheme`, so scrollbars stay light | `tailwind.css` | Pending |
| 22 | Work, Writing and About share the home page's social title; server errors are titled "Not found" | pages, `error.vue` | Pending |
| 23 | Weight 550 is requested but not declared, so browsers use 600 | `index.vue` | Pending |
| 24 | `tailwind.config.ts` is never loaded; unused classes, tokens, data fields and 8 image files | several | Pending |
| 25 | `information-architecture.md` describes groups, a CV and a CMS that no longer exist | docs | Pending |

## Low

| # | Finding | Result |
|---|---|---|
| 26 | Button and segmented-control styles are copied between components | Pending |
| 27 | The Telegram note links to the old `pages.dev` site, still live | Pending |
| 28 | Manifest and favicon use the previous colours | Pending |
| 29 | "API docs" goes through two redirects | Pending |
| 30 | No type-check script; no linter or tests | Pending |
| 31 | Career playback can stay on if reduced motion is switched on midway | Pending |
| 32 | `og.png` has the previous type and colours | Pending |

## Already correct

- Every internal route returns 200, unknown ones 404, and direct access and refresh work.
- All external links respond apart from items 1 and 7. LinkedIn blocks automated checks, so that one is unverified.
- No horizontal overflow at any of the 12 sizes. No third-party requests. No missing assets.
- Fonts are self-hosted variable files with `swap`; layout shift from loading is 0.016 or less.
- axe reported no violations on the pages tested.
- Home is 1184px wide and reading pages 840px, on purpose.
