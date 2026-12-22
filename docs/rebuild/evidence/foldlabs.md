# FoldLabs: evidence

Generated on 2026-12-22 from the engineering-contributions claim store. Each claim is one
fact, written for a CV, with the evidence it rests on. Claims are sorted by strength (5 is
strongest), which is how selection ranks them.

- **FoldLabs:** Co-founder, sole git author of all 30 repos. 495 author-attributed commits, 2026-09 to 2026-09. Design-and-build studio.
  A studio site and 28 self-initiated concept project sites in Vue 3 and Tailwind v4, each deployed on a foldlabs.pro subdomain with a case study and its own accessibility and performance checks. Concept work, not client engagements.

## Claims (6)

### `foldlabs.verification-gates`

Shipped a verification harness with every project from a shared scaffold, in which each check builds before testing and starts its own server so it cannot measure a stale build or another project, tests focus rings by real keyboard navigation rather than programmatic focus, and probes what is painted at each anchor rather than comparing header heights.

- **When:** 2026-09 · **Role:** Designer and engineer · **Strength:** 4/5
- **Evidence:** written report `projects/foldlabs.md` (private claim store); `TheBraveByte/byte-ai-design-stack` (private repo); `TheBraveByte/byte-ai-design-stack@20dc375` (private repo); `TheBraveByte/byte-ai-design-stack@2370771` (private repo)
- **Topics:** verification, testing, accessibility, tooling · **Verified:** 2026-10-01

### `foldlabs.imagery-pipeline`

Built a keyless image search and fetch pipeline over Pexels and Wikimedia Commons that converts each chosen image to AVIF and WebP at three widths and records its licence credit, placing 103 credited images across 25 of the concept sites, served from each site's own origin.

- **When:** 2026-09 · **Role:** Designer and engineer · **Strength:** 3/5 · **Figures:** images 103, sites 25, widths 3
- **Evidence:** written report `projects/foldlabs.md` (private claim store); `TheBraveByte/byte-ai-design-stack` (private repo); `TheBraveByte/byte-ai-design-stack@b96cb23` (private repo)
- **Topics:** tooling, web-performance, licensing · **Verified:** 2026-10-01

### `foldlabs.lcp-settling`

Found that a throttled performance script let a lazily loaded image below the fold, painted only because the script scrolled to it, report as the largest contentful paint, and moved the reading before the scroll pass; as of October 2026 the fix is in 15 of 29 scripts and the rest still overstate LCP.

- **When:** 2026-09 to 2026-10 · **Role:** Designer and engineer · **Strength:** 3/5 · **Figures:** fixed_scripts 15, scripts 29
- **Evidence:** written report `projects/foldlabs.md` (private claim store); `TheBraveByte/portfolio` (private repo)
- **Topics:** web-performance, measurement, verification · **Verified:** 2026-10-01

### `foldlabs.measured-quality`

Re-measured all 29 studio sites with each project's own scripts under slow 4G and a 4x CPU slowdown, finding every one inside the good Core Web Vitals band with LCP at most 1,916 ms and 26 with zero axe violations, and recorded the three contrast failures rather than the older figures that showed none.

- **When:** 2026-10 · **Role:** Designer and engineer · **Strength:** 3/5 · **Figures:** sites 29, lcp_max_ms 1916, zero_axe_sites 26
- **Evidence:** written report `projects/foldlabs.md` (private claim store); `TheBraveByte/portfolio` (private repo)
- **Topics:** web-performance, accessibility, measurement, verification · **Verified:** 2026-10-01

### `foldlabs.scope`

Designed, built and deployed the foldlab studio site and 28 self-initiated concept project sites, each a Vue 3, Vite, Tailwind v4 and TypeScript build with its own written case study, live on its own foldlabs.pro subdomain.

- **When:** 2026-09 · **Role:** Designer and engineer · **Strength:** 3/5 · **Figures:** sites 28
- **Evidence:** written report `projects/foldlabs.md` (private claim store); `TheBraveByte/portfolio` (private repo)
- **Topics:** frontend, design, web-performance, accessibility · **Verified:** 2026-10-01

### `foldlabs.concept-labelling`

Labelled every one of the 28 concept projects as self-initiated, with invented companies, in each site's own source and on the studio site, and gave each case study a required field naming what is not finished, so that none can be read as a client engagement.

- **When:** 2026-09 · **Role:** Designer and engineer · **Strength:** 2/5 · **Figures:** projects 28
- **Evidence:** written report `projects/foldlabs.md` (private claim store); `TheBraveByte/portfolio` (private repo)
- **Topics:** honesty, documentation, product · **Verified:** 2026-10-01
