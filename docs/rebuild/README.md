# Rebuild: portfolio, profiles and headline

Started 2026-12-22. This folder is the working list for rebuilding the portfolio and
bringing every public profile into line with it. It comes from a review of the current
site, GitHub, LinkedIn, Contra and Hashnode, and it builds on the existing
[DESIGN.md](../DESIGN.md), [information-architecture.md](../information-architecture.md)
and [voice.md](../voice.md) rather than replacing them.

## The idea, in one line

AI makes a polished site and convincing copy cheap. What it can't fake is a real
engineering decision: what broke, what I changed, why, and a link someone can click to
check it. So every piece of work on the site shows **the decision, my part in it, and the
evidence**, and the work is visible on the first screen.

## Files

| File | What it holds |
|---|---|
| [positioning.md](positioning.md) | The headline, the hero copy, one identity across every surface, and the AI angle |
| [case-studies.md](case-studies.md) | The case-study template and the first five drafts, public evidence only |
| [site-build.md](site-build.md) | What to change in `frontend/`: domain, structure, components, résumé, SEO, checks |
| [profiles.md](profiles.md) | LinkedIn, GitHub, Contra, Hashnode, X and the old sites, surface by surface |
| [facts-to-confirm.md](facts-to-confirm.md) | Facts that disagree across profiles and must be settled before anything ships |
| [evidence/](evidence/README.md) | Every claim from the contributions claim store, per project, with its evidence |

## Rules that hold for all of it

- Every fact and figure comes from the engineering-contributions claim store, as the
  information architecture already says. If it isn't there, it doesn't go on the site.
- This repository is public. The claims in [evidence/](evidence/README.md) are written for CVs and
  name private repositories without linking them. Nothing beyond that goes in here, or on the
  site, without the company's approval: no private code, no customer data, no internal links,
  no screenshots of internal tools.
- Keep three kinds of work apart, because they prove different things: production systems
  I helped build and run, ventures I co-founded, and concepts or explorations.
- Commit counts stay off the public surfaces. They mix hand-written work, merges and
  generated code, and a named decision says more than a number.

## Order of work

Each step ends with something that ships.

1. **Fix the domain** ([site-build.md §1](site-build.md#1-fix-the-domain-first)). Right now
   the canonical URL points at a domain that redirects to itself.
2. **Settle the facts** ([facts-to-confirm.md](facts-to-confirm.md)). One record for names,
   titles, dates, engagement types and location. Everything else is written from it.
3. **Write the first two case studies**: the Rixl upload helpers and the video pipeline
   handoff. Both already have public evidence.
4. **Build the case-study template and the résumé page** ([site-build.md](site-build.md)).
5. **Publish the site, then update every profile in one pass** ([profiles.md](profiles.md)),
   so they all go live saying the same thing.
6. **Publish one small, reproducible AI reliability experiment**
   ([positioning.md §4](positioning.md#4-the-ai-angle-something-people-can-inspect)).
7. **Add motion last**, and only where it makes a case study clearer.

## Master checklist

### Identity
- [ ] Pick one canonical domain and use it everywhere
- [ ] Settle name, location, availability and the title for each role ([facts-to-confirm.md](facts-to-confirm.md))
- [ ] Adopt the headline and hero copy ([positioning.md](positioning.md))
- [ ] New portrait photo and LinkedIn banner, following the visual direction

### Content
- [ ] Case study: what happens when an upload is interrupted (Rixl Go SDK)
- [ ] Case study: a video pipeline handoff that can't lose work (Rixl)
- [ ] Case study: one document model across formats (bloom-parser)
- [ ] Founder story: Eazyfit, once dates and scope are confirmed
- [ ] Case study: cross-service authorization, only if Rixl approves a sanitized version
- [ ] Writing: list the Earthly Go concurrency article beside its companion repo
- [ ] HTML résumé plus a text-selectable PDF, generated from the claim store

### Site
- [ ] Case-study template and the components it needs ([site-build.md §3](site-build.md#3-components))
- [ ] Optional "follow an upload" interaction inside the upload case study
- [ ] Page titles, descriptions, social images, canonical URLs, sitemap, redirects
- [ ] Accessibility, reduced motion, and a run on a real phone over a slow connection

### Profiles
- [ ] LinkedIn: headline, About, experience, Featured, photo, banner
- [ ] GitHub: profile README, pinned repositories, repository descriptions
- [ ] Contra: client-facing profile; find out whether the second account is mine
- [ ] Hashnode, Earthly author page, X: same name, photo, short bio and link
- [ ] Old sites: redirect or mark the Netlify and Vercel portfolios I control

### Visibility
- [ ] AI reliability experiment, published with its test set, method and limitations
- [ ] One technical post per case study, each linking back to the site
