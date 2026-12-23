# Evidence

Generated on 2026-12-22 from the engineering-contributions claim store: 185 claims across
15 projects. Every fact on the site, the résumé and the profiles should come from
one of these. If it isn't here, it doesn't go out.

## How to read the evidence

| Marker | Meaning |
|---|---|
| A link | Public repository or commit, so anyone can check it |
| `owner/repo` (private repo) | The code exists but is private. Offer a walkthrough in an interview, never a link |
| written report (private claim store) | A dated report mined from git history, behind the claim. Private |

Commit figures are author-attributed: every branch, de-duplicated by `git patch-id --stable`,
counted against my own git identities only. A large part of the work after September 2026 was
made with AI coding agents committing under the same identity, so the counts measure
attributed history, not typing. Keep them off public surfaces. A named decision says more.

## Projects

| Project | Role | Commits | Range | Claims |
|---|---|---:|---|---:|
| [Rixl ecosystem](rixl-ecosystem.md) | Co-lead, principal engineer, team of five | 6,802 | 2025-05 to 2026-12 | 24 |
| [Eazyfit](eazyfit.md) | Principal backend engineer, 88% of the core API | 1,484 | 2025-06 to 2026-08 | 19 |
| [Paymax GPMS](all-in-one-gpms.md) | Principal feature engineer, top two of a 30-plus team | 1,155 | 2025-01 to 2026-11 | 11 |
| [Alvo](alvo.md) | Sole author (proposed claims, see file) | 490 | 2026-10 to 2026-12 | 12 proposed |
| [Scholnet](scholnet.md) | Sole owner, principal architect | 817 | 2026-05 to 2026-09 | 22 |
| [Busha](busha.md) | Backend engineer, employed, existing team | 626 | 2026-06 to 2026-12 | 10 |
| [FoldLabs](foldlabs.md) | Co-founder, sole git author of all 30 repos | 495 | 2026-09 to 2026-09 | 6 |
| [BiTraq](arbitrage-bitraq.md) | Sole, principal author | 393 | 2025-07 to 2026-05 | 14 |
| [omonai](omonai.md) | Sole owner, author | 375 | 2025-11 to 2026-04 | 17 |
| [Personal portfolio and foundations](personal-portfolio.md) | Sole owner of all five repos | 277 | 2024-08 to 2026-08 | 7 |
| [babit](independent-builds-2026.md) | Sole author | 221 | 2026-09 to 2026-09 | 8 |
| [de-zenith](independent-builds-2026.md) | Sole author | 137 | 2026-09 to 2026-09 | 8 |
| [jab](independent-builds-2026.md) | Sole author | 51 | 2026-09 to 2026-09 | 8 |
| [AI and automation](ai-automation.md) | Sole owner of all three repos | 182 | 2025-11 to 2026-04 | 13 |
| [TopTech attendance](toptech-attendance.md) | Principal author, de facto lead, 94% | 173 | 2025-07 to 2026-04 | 8 |
| [Almal](almal-remittance.md) | Sole author, principal architect | 169 | 2026-09 to 2026-09 | 17 |
| [Lura and lura-ai](lura.md) | Sole, principal engineer of both repos | 119 | 2026-01 to 2026-03 | 7 |
| [Cyventa](cyventa.md) | Sole owner, engineer | 40 | 2026-01 to 2026-01 | 2 |

The total is 14,082 commits across 107 repositories, August 2024 to December 2026.

**Alvo** has 12 proposed claims drafted from its report in [alvo.md](alvo.md). Add them to the claim store before use. **Reports with no claims extracted yet:** Linkr (sole author of the app, 76 commits, 2026-11 to 2026-11). Extract claims for these before they appear anywhere public.

## Strongest claims for the site

59 claims are rated 5 out of 5. These are the best candidates for case studies, one or two per project:

- [`rixl.river-pipeline`](rixl-ecosystem.md#rixlriver-pipeline): Built the media transcoding pipeline on a durable Postgres-backed job queue with an explicit state machine, atomic claiming to prevent double-processing, stale-job reconciliation and backoff retries.
- [`rixl.policy-authz`](rixl-ecosystem.md#rixlpolicy-authz): Rebuilt authorization from roles to a policy model, design document first: the identity service stores permissions opaquely while each service owns its catalogue and per-route enforcement.
- [`rixl.storage-rewrite`](rixl-ecosystem.md#rixlstorage-rewrite): Rewrote the upload path into one pipeline with a single persisted upload type, finalizers dispatched by context, storage webhooks routed through the gateway, idempotent finalization, and a reconciler that survives a delete race.
- [`rixl.token-atomicity`](rixl-ecosystem.md#rixltoken-atomicity): Closed a refresh-token replay window by consuming tokens atomically with a single get-and-delete operation, adding the primitive to the shared library rather than to one call site.
- [`rixl.shutdown-flush`](rixl-ecosystem.md#rixlshutdown-flush): Fixed the graceful-shutdown defect where an analytics flush inherits the already-cancelled context and silently drops buffered data, replacing it with a bounded flush on a fresh context that reports its result.
- [`rixl.openapi-sdk-fleet`](rixl-ecosystem.md#rixlopenapi-sdk-fleet): Generated one OpenAPI 3.1 spec from the service protos and eight language SDKs from that spec, with CI that fails the pull request when the checked-in spec goes stale.
- [`eazyfit.two-stage-escrow`](eazyfit.md#eazyfittwo-stage-escrow): Built a two-stage escrow releasing the stylist fee on order-status transitions, made safe under retry by a unique index on order and stage so a replayed transition cannot double-pay.
- [`eazyfit.transactional-webhooks`](eazyfit.md#eazyfittransactional-webhooks): Wrapped the webhook to payment-verification to order-status critical section in a database transaction so a partial failure cannot leave an order paid but not advanced, and later fixed cart settlement with idempotency rather than a lock or a retry cap.
- [`eazyfit.defense-in-depth-moderation`](eazyfit.md#eazyfitdefense-in-depth-moderation): Designed chat moderation to fail safe by taking the maximum of a language model and a deterministic keyword floor, so hard-coded patterns still fire when the model times out or under-scores.
- [`busha.no-vector-db`](busha.md#bushano-vector-db): Declined a retrieval stack for that assistant after measuring the corpus at roughly thirty pages, choosing a cached system prompt over a vector database and writing the condition that would reverse the decision into the repository README.
- [`busha.read-routing`](busha.md#busharead-routing): Applied replication-lag reasoning per query rather than as blanket policy: lookups moved to the replica with a safe primary fallback, and status writes moved back to the primary after a read-your-writes problem.
- [`busha.snackbox`](busha.md#bushasnackbox): Built a public reference integration for the company payments API, a small shop covering catalogue, cart, hosted checkout and order-status polling, and documented the integration flows and the friction found while building it from the vendor's own side.
- [`almal.compliance-ordering`](almal-remittance.md#almalcompliance-ordering): Corrected both the ordering and the failure semantics of compliance in one change, so risk rules evaluate before money moves and no longer fail open.
- [`babit.explicit-authority`](independent-builds-2026.md#babitexplicit-authority): Modelled agent authority as an explicit, enumerable and signed capability grant rather than ambient permission, so what an agent was allowed to do is a checkable artifact rather than an assumption about its configuration at the time.
- [`bitraq.cost-model`](arbitrage-bitraq.md#bitraqcost-model): Built the decision layer as an explicit cost model over venue fees, slippage, live gas and bridge fees, so an apparent arbitrage is only an opportunity once its true cost is subtracted.
- [`cvmes.confidence-scoring`](personal-portfolio.md#cvmesconfidence-scoring): Scored confidence per individual measurement rather than per request, so downstream consumers can tell which specific dimensions to trust, treating uncertainty as a first-class output of the system rather than a property of the call.
- [`lura.abstention`](lura.md#luraabstention): Tuned the match threshold toward precision so that below it the service returns alternatives and lets the model ask a clarifying question rather than asserting a wrong match, choosing not to lie to a buyer over maximising apparent recall.
- [`omonai.audit-chain`](omonai.md#omonaiaudit-chain): Built an append-only audit log capturing actor, action, before-and-after diffs and a cross-entity reference chain, stored flat because audit lookups need constant time.
- [`ona.human-takeover`](ai-automation.md#onahuman-takeover): Streamed the agent's live browser view to the operator and accepted takeover messages, so a human can interrupt an autonomous run, with personal data redacted before any screenshot leaves the process.
- [`paymax.monolith-migration`](all-in-one-gpms.md#paymaxmonolith-migration): Made the founding architectural pivot in one 83-file change, collapsing an event bus, external policy engine and search cluster into a modular monolith for operational simplicity and transactional locality.
- [`scholnet.conventions-as-code`](scholnet.md#scholnetconventions-as-code): Codified the engineering contract as an executable specification rather than afterthought documentation: 50-line functions, 200-line files, typed errors with one write-error exit point, identity read only from the token, and mandatory pagination on list endpoints, all enforced by commit hooks and linters.
- [`toptech.biometric-fallback`](toptech-attendance.md#toptechbiometric-fallback): Treated biometric face comparison as an unreliable signal rather than an authority, consuming confidence scores against per-threshold maps in the attendance verification flow and degrading gracefully when the service is unavailable rather than blocking a check-in.

## Do not use

These are asserted in older résumés but the reports don't support them. Each one stays off
every surface until it is verified and turned into a claim.

- Private-bucket playback behind short-lived signed media tokens at Rixl. Still in design, not shipped.
- Automatic multi-language subtitles with word-level timing at Rixl. In flight. Shipped: subtitle variants in HLS playlists.
- 217 RPCs, 156 endpoints, 23 packages, the eight-rung rendition ladder, TOTP backup codes with salted hashes. None of them traces to a report yet.
- "2,100+ concurrent users", "ten-feature model", "nightly reconciliation against Stripe". Already removed from the site.
- The approximately 3,400-commit line on the public CV.
