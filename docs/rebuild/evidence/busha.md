# Busha: evidence

Generated on 2026-12-22 from the engineering-contributions claim store. Each claim is one
fact, written for a CV, with the evidence it rests on. Claims are sorted by strength (5 is
strongest), which is how selection ranks them.

- **Busha:** Backend engineer, employed, existing team. 626 author-attributed commits, 2026-06 to 2026-12. Digital assets, payments.
  Compliance review tooling, a stocks asset class end to end, search indexing, replication-aware read routing, and versioned KYB document history kept consistent across three services.

## Claims (10)

### `busha.busy-bot`

Built an internal Slack support assistant that answers product questions from the documentation corpus and opens a ticket when it is not confident or the question trips a severity keyword, with every external dependency behind a small interface and a pluggable model provider so the same code runs against any OpenAI-compatible endpoint.

- **When:** 2026-07 · **At:** Busha · **Role:** Backend Engineer · **Strength:** 5/5
- **Evidence:** written report `projects/busha.md` (private claim store); `TheBraveByte/busy-bot` (private repo)
- **Topics:** llm-agents, abstention, integration, slack, architecture · **Verified:** 2026-09-19

### `busha.no-vector-db`

Declined a retrieval stack for that assistant after measuring the corpus at roughly thirty pages, choosing a cached system prompt over a vector database and writing the condition that would reverse the decision into the repository README.

- **When:** 2026-07 · **At:** Busha · **Role:** Backend Engineer · **Strength:** 5/5 · **Figures:** corpus_pages 30
- **Evidence:** written report `projects/busha.md` (private claim store); `TheBraveByte/busy-bot` (private repo)
- **Topics:** architecture, judgment, llm-systems, simplicity · **Verified:** 2026-09-19

### `busha.read-routing`

Applied replication-lag reasoning per query rather than as a blanket policy: moved staff contact and entity-name lookups to the replica with a primary fallback and row resetting so the fallback cannot duplicate, then moved status writes back to the primary after a read-your-writes problem surfaced.

- **When:** 2026-07 to 2026-09 · **At:** Busha · **Role:** Backend Engineer · **Strength:** 5/5
- **Evidence:** written report `projects/busha.md` (private claim store)
- **Topics:** replication, consistency, databases, distributed-systems · **Verified:** 2026-09-19

### `busha.stocks-asset-class`

Built out a stocks asset class end to end on a digital-assets platform: catalogue and detail endpoints, customer holdings and exposure with pagination and validated sort, transaction listing, daily returns, holdings-import tracking and administrative status transitions, folding stock transactions into the shared transactions module rather than maintaining a parallel implementation.

- **When:** 2026-07 to 2026-09 · **At:** Busha · **Role:** Backend Engineer · **Strength:** 5/5
- **Evidence:** written report `projects/busha.md` (private claim store)
- **Topics:** fintech, api-design, domain-modelling, consolidation · **Verified:** 2026-09-19

### `busha.compliance-tooling`

Built the internal review workflow used by compliance and support staff: reviewer notes with member tagging and notification, role-scoped access to the review log, and identity-verification link generation for customer onboarding.

- **When:** 2026-06 to 2026-09 · **At:** Busha · **Role:** Backend Engineer · **Strength:** 4/5
- **Evidence:** written report `projects/busha.md` (private claim store)
- **Topics:** compliance, regtech, access-control, internal-tools · **Verified:** 2026-09-19

### `busha.failure-semantics`

Tightened failure semantics at integration boundaries: validating that a tagged member identifier is well-formed and known before accepting it, preserving the upstream error when an external verification call fails rather than flattening it into a generic failure, and degrading a missed contact lookup to an empty result with a logged error rather than failing the whole request.

- **When:** 2026-06 to 2026-09 · **At:** Busha · **Role:** Backend Engineer · **Strength:** 4/5
- **Evidence:** written report `projects/busha.md` (private claim store)
- **Topics:** failure-modes, reliability, integration, error-handling · **Verified:** 2026-09-19

### `busha.role`

Worked as a backend engineer inside an established team on a mature production Go platform, contributing 202 commits across five repositories in the first four months.

- **When:** 2026-06 to 2026-09 · **At:** Busha · **Role:** Backend Engineer · **Strength:** 4/5 · **Figures:** commits 202, repositories 5
- **Evidence:** written report `projects/busha.md` (private claim store)
- **Topics:** teamwork, production-systems, go · **Verified:** 2026-09-19

### `busha.search-indexing`

Indexed the stock catalogue and customer holdings into the platform search engine so they surface in global search by name and symbol, including the join and identifier-casting work needed to make holdings searchable alongside existing entities.

- **When:** 2026-07 to 2026-09 · **At:** Busha · **Role:** Backend Engineer · **Strength:** 3/5
- **Evidence:** written report `projects/busha.md` (private claim store)
- **Topics:** search, indexing, databases · **Verified:** 2026-09-19

### `busha.snackbox`

Built a public reference integration for the company payments API, a small shop covering catalogue, cart, hosted checkout and order-status polling, and documented the integration flows and the friction found while building it from the vendor's own side.

- **When:** 2026-06 to 2026-07 · **At:** Busha · **Role:** Backend Engineer · **Strength:** 3/5
- **Evidence:** written report `projects/busha.md` (private claim store); [TheBraveByte/busha-snackbox](https://github.com/TheBraveByte/busha-snackbox)
- **Topics:** developer-experience, payments, documentation, api-design · **Verified:** 2026-09-19

### `busha.revert`

Shipped an administrative transaction-status endpoint and then reverted it cleanly a few days later when it proved unnecessary.

- **When:** 2026-08 · **At:** Busha · **Role:** Backend Engineer · **Strength:** 2/5
- **Evidence:** written report `projects/busha.md` (private claim store)
- **Topics:** intellectual-honesty, judgment, maintenance · **Verified:** 2026-09-19
