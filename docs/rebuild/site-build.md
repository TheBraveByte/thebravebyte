# Site build

What to change in `frontend/`. The structure in
[information-architecture.md](../information-architecture.md) stays: Work · Writing ·
About, flat, with everything one click from home.

## 1. Fix the domain first

On 2026-12-22, `https://yusuf.foldlabs.pro` answered with a 308 to itself, and so did
`foldlabs.pro`. The likely cause is the Cloudflare and Vercel HTTPS loop already recorded
for the talk deck: Cloudflare's SSL/TLS mode set to Flexible while the proxy is on. Fix it
in Cloudflare by setting SSL/TLS to Full (strict), or by turning the proxy off for the
record.

`nuxt.config.ts` uses `yusuf.foldlabs.pro` as `siteUrl` and for the `og:image` and
`twitter:image` URLs, so until that is fixed every shared link has a broken preview. The
repository's homepage, and the URL reviewers find, is `thebravebyte.pages.dev`, and it
still serves `/cv`, which the current config redirects. So it looks like an older build.

- [ ] Choose one canonical domain
- [ ] Point `siteUrl`, `og:image` and `twitter:image` at it
- [ ] Redirect the other domain to it, or retire it
- [ ] Update the repository homepage, the README links and every profile link to match

## 2. Structure changes

| Page | Change |
|---|---|
| `/` | Hero, then the first case study right away (on mobile too), two more entries, recent writing, contact. Keep it to about one screen above the first case study |
| `/work` | Group by kind: production systems, ventures, concepts and explorations |
| `/work/[slug]` | The case-study template from [case-studies.md](case-studies.md), with an evidence link beside every claim |
| `/writing` | Unchanged. Add the Earthly article as an external entry |
| `/about` | Short timeline with the scope of each role, how I work, a link to the résumé |
| `/resume` | New. An HTML résumé plus a text-selectable PDF, both generated from the claim store so their facts match |

## 3. Components

Add to `data/work.ts` for each entry: `problem`, `role`, `decision`, `tradeoff`,
`outcome`, `evidence[]` (label, URL, kind: code, PR, article, product) and `kind`
(production, venture, concept).

- [ ] `CaseStudy.vue`: lays out the template sections in order
- [ ] `EvidenceLink.vue`: an outbound link with its kind shown in mono ("commit", "PR", "article")
- [ ] `Outcome.vue`: one verified outcome, or nothing at all
- [ ] `CodeExcerpt.vue`: a short, real excerpt with a link to the line it came from
- [ ] `SystemDiagram.vue`: generalise `PipelineDiagram.vue` so each case study can draw its own flow
- [ ] Reuse `WhenThen.vue` for the "when things go wrong" lines on each case study

## 4. The one interaction

**Follow an upload**, inside the upload case study and never in front of the work: upload
→ queue → processing → ready. A toggle fails a step, and the reader sees the retry or
recovery path. It must be keyboard-accessible, stop under `prefers-reduced-motion`, and
make sense as a static diagram with JavaScript off. It reuses the motion rules in
[DESIGN.md](../DESIGN.md).

Skip a chatbot in v1. It puts a step between readers and the thing they came to see.

## 5. Ship checks

- [ ] Page titles, descriptions, social images, canonical URLs and the sitemap, all on the canonical domain
- [ ] 301s for the old `/cv`, `/blog` and `/process` URLs and any legacy domain I control
- [ ] Visible focus states, alt text on every image, reduced motion respected
- [ ] Tested on a real phone over a throttled connection
- [ ] Every evidence link checked live before launch
- [ ] Home within the length budget in [DESIGN.md](../DESIGN.md) (about one screen, under 150 words)
