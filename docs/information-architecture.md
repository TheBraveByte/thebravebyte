# Information architecture: the portfolio

## Summary

The site is Yusuf's personal engineering home. GitHub holds the code; this site holds the narrative:
what I've built, how I think about it, and my history. Three sections, one
URL pattern per content type, and the engineering notes come from one source of
truth shared with the GitHub profile.

## Audience and what they came for

In priority order. Where two of them pull apart, the first wins.

| Reader | Arrives from | Wants within 10 seconds |
|---|---|---|
| Employer: hiring engineer or recruiter | LinkedIn, GitHub, a CV | Role, domain, strongest work, experience, a way to email |
| Contract client | Contra, GitHub | Proof of the same kind of work, then a way to email |

Senior engineers also arrive from the README or a shared note, to see how I reason about failures.
They are usually reading for the first group.

Mental model: people look for **work**, **writing** and **about/CV**. Nobody
looks for "process" or "architecture notes" as a separate place; those belong
inside work and writing.

## Sitemap

Flat. Everything is one click from home.

```
/                     Home: a film (who I am, Rixl, Eazyfit, Paymax, Busha, the years), what I did in every role,
                      the demos, problems I've worked on, more work, writing, work with me
/work                 Companies, the other roles, independent projects, client systems
/work/[slug]          One company or project, opened by its demo where it has one
/writing              What I wrote for companies, engineering notes, then articles listed from Hashnode
/writing/[slug]       One note (articles open on Hashnode)
/about                Short bio, the full record of roles, education, the alarm, how I work with AI, contact
```

Removed: `/process` (its useful content moves into `/work` entries and notes),
`/blog` and `/article/[slug]` (renamed, see redirects), `/cv` (merged into
`/about`, which prints as a CV of 2 pages, and links to the résumé as a PDF).

Articles live on Hashnode (ayaacodes.hashnode.dev), the only article CMS. The site
reads the blog's RSS feed and links straight to each post; the old Go/Mongo CMS and
its admin were removed on 2026-10-03.

## URL rules

- One pattern per type: `/writing/[slug]`, lowercase, hyphenated, no dates.
- Note slugs match the filenames in the repo's `stories/` folder, so GitHub and
  the site point to the same piece by the same name.
- Redirects (301, in `data/moved.ts`): `/blog` → `/writing`, `/process` → `/work`,
  `/cv` → `/about`; the two articles that lived here (`/article/` and `/writing/`
  slugs) → their Hashnode posts; any other `/article/*` → `/writing`.
- Each contribution has an address of its own, made from its title: `/work/busha#document-history`. The
  work page and the problems on Home link straight to it.
- Companies live under `/work`. `/company` → `/work`, and `/company/[slug]` → `/work/[slug]`.
- A role without enough to show for a page has no address of its own. It opens in its place in the timeline on
  Home, and stands in full on About.
- A mode is not a page. `?design=mono` puts the site in that mode and `?choose` opens the choice, and both are
  taken out of the address again. Every mode has the same addresses, so search engines see one site.

## Navigation

- **Primary:** Work · Writing · About, then the theme and Email buttons. The name links home.
  Email is an outline button on Home, where the hero has the primary one, and solid elsewhere.
- **Utility:** the theme toggle. The site follows the system's light or dark until somebody presses it, and again once they press back. A switch between modes is only there while the site shows more than one. Search is dropped: with about ten
  pages, it adds chrome without helping anyone find anything.
- **Footer:** the same menu, plus email, GitHub, LinkedIn and Hashnode. Home and About end
  with those contact links, so there the footer keeps only the menu.
- The menu and profile links come from one file, `data/site.ts`.
- **Booking a call:** `components/BookCall.tsx` goes beside the email buttons. `CALL_OPEN` in `data/site.ts` shows or
  hides all of it. It is off until the calendar takes bookings.
- **foldlab:** one link, in the introduction on About. It is something I'm building on the side, not a registered company, so it isn't among
  the roles and has no section of its own.
- **Breadcrumb:** on project pages and notes, back to Work or Writing.

## Content types and metadata

| Type | Source | Fields |
|---|---|---|
| Project | `data/work.ts` in the repo | see the `WorkItem` type; private client work is a separate list on /work, one line each, with no client names. Home links to it with one row |
| Role | `data/career.ts` in the repo | see the `Role` type. One source for Home, About, /work and the structured data |
| Writing for a company | `data/writing.ts` in the repo | title, one line, the company, link |
| Engineering note | `stories/*.md` in the repo | title, context line, seven sections |
| Article | Hashnode RSS feed, refreshed hourly | title, date, excerpt, link |

Writing lists what I wrote for companies first, then notes, then articles by date. No categories or tags: with
fewer than twenty pieces, they would be empty scaffolding. Revisit at around twenty.

## Labels

| Use | Not |
|---|---|
| Work | Projects, Portfolio, Case studies |
| Writing | Blog, Articles, Insights, Resources |
| About | Story, Journey, CV (as a nav label) |
| Engineering notes | Developer stories (fine in prose, too long for a heading) |

## Relationship to other surfaces

- **GitHub profile:** opens with the same message, then the two public projects. It links
  here for the rest.
- **foldlabs.pro:** has its own site. This one links to it once and does not sell its services.
- **Hashnode:** where articles live. Linked from Writing and the footer.

## Where it runs

- **akinleye.dev** is the site since 31 December 2026, a Cloudflare Pages project called `thebravebyte`. www.akinleye.dev and
  thebravebyte.pages.dev forward to it, with `functions/_middleware.js`. A push doesn't change it. Someone has to
  deploy it by hand, in `frontend/`:

  ```
  npm run build:pages
  npx wrangler pages deploy out --project-name thebravebyte --branch main
  ```

  It is made of files only, so its article list is the one from the day it was built. Visits are counted with Cloudflare Web
  Analytics, which is turned on in the Pages project and uses no cookies.
- **yusuf.foldlabs.pro** was the site until 30 December 2026. It mixed up foldlab and the person, so now it only
  forwards to the same page on the new address. Vercel does that, with a rule in `next.config.ts`.

## Content rules

Every fact and figure must exist in the engineering-contributions claim store.
Not supported, so removed: "2,100+ concurrent users", "ten-feature model",
"nightly reconciliation against Stripe". Copy follows [voice.md](voice.md).

## Gaps

No card sort or tree test was run; the structure follows the conventions of the
engineering sites studied (brandur, simonw, jvns) and the reader table
above. The cheapest check after launch: ask two engineers to find how retries are
handled, and the CV, and watch the first click.
