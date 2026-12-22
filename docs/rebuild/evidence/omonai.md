# omonai: evidence

Generated on 2026-12-22 from the engineering-contributions claim store. Each claim is one
fact, written for a CV, with the evidence it rests on. Claims are sorted by strength (5 is
strongest), which is how selection ranks them.

- **omonai:** Sole owner, author. 375 author-attributed commits, 2025-11 to 2026-04. RegTech, AML.
  Multi-jurisdiction AML, KYC and fraud platform: real-time monitoring, sanctions and PEP screening, ML risk scoring, regulatory filing, audit log.

## Claims (17)

### `omonai.audit-chain`

Built an append-only audit log capturing actor, role, action, entity, before-and-after diffs and a cross-entity reference chain, deliberately stored flat rather than as a graph because audit lookups need constant time and the true graph shape is derivable from the business identifiers, with the trade-off documented at the point of decision.

- **When:** 2026-01 to 2026-04 · **Role:** Sole owner and architect · **Strength:** 5/5
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** audit, provenance, accountability, data-modelling, trade-offs · **Verified:** 2026-09-19

### `omonai.explainable-risk`

Replaced binary risk logic with a composite scored policy that returns the rating together with its contributing factors, persisted alongside the customer so onboarding shows exactly why a rating was assigned rather than asserting it.

- **When:** 2026-01 to 2026-04 · **Role:** Sole owner and architect · **Strength:** 5/5
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** explainability, interpretability, risk-scoring, accountability, trustworthy-ai · **Verified:** 2026-09-19

### `omonai.jurisdiction-as-data`

Modelled regulatory variation across four jurisdictions as configuration data rather than branching code, with a jurisdiction type carrying its financial-intelligence unit, default currency and language, and per-country reporting thresholds and retention, so adding a country is data rather than new code paths.

- **When:** 2026-04 · **Role:** Sole owner and architect · **Strength:** 5/5 · **Figures:** jurisdictions 4
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** variability-management, software-product-lines, compliance, configuration · **Verified:** 2026-09-19

### `omonai.scope`

Designed and built a multi-jurisdiction anti-money-laundering, KYC and fraud-detection platform single-handedly, all 375 commits across a Go backend of roughly 30 service modules, a Python machine-learning service and a Vue front end.

- **When:** 2025-11 to 2026-04 · **Role:** Sole owner and architect · **Strength:** 5/5 · **Figures:** commits 375, service_modules 30
- **Evidence:** written report `projects/omonai.md` (private claim store); `TheBraveByte/omonai` (private repo)
- **Topics:** regtech, aml, compliance, architecture, ownership · **Verified:** 2026-09-19

### `omonai.typology-detection`

Built money-laundering typology detection for structuring, smurfing, rapid in-out and round-trip patterns, each implemented as a database aggregation rather than an in-memory scan so thousands of transactions are never pulled into the process, with conservative tuning constants documented and findings mirrored into the analyst queue alongside model and rule hits.

- **When:** 2026-01 to 2026-02 · **Role:** Sole owner and architect · **Strength:** 5/5
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** pattern-mining, anomaly-detection, temporal-patterns, aggregation, financial-crime · **Verified:** 2026-09-19

### `omonai.api-key-lifecycle`

Built public API-key lifecycle management with keys stored only as hashes and never in plaintext, a display prefix, separate test and production environments, per-key scopes and rate limits, usage tracking and a revoke path.

- **When:** 2026-02 to 2026-04 · **Role:** Sole owner and architect · **Strength:** 4/5
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** security, api-design, access-control, key-management · **Verified:** 2026-09-19

### `omonai.atomic-rate-limiting`

Implemented sliding-window rate limiting as a single atomic script in the cache layer, trimming, counting and recording in one round trip to avoid the race inherent in a read-then-write limiter, keyed per address, user or API key.

- **When:** 2026-01 to 2026-02 · **Role:** Sole owner and architect · **Strength:** 4/5
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** rate-limiting, atomicity, concurrency, redis, correctness · **Verified:** 2026-09-19

### `omonai.idempotency-middleware`

Required an idempotency key on every state-changing request and replayed the stored status and body within its lifetime, so a client retry cannot produce a duplicate filing or transaction in a domain where duplication is a regulatory event.

- **When:** 2026-01 to 2026-02 · **Role:** Sole owner and architect · **Strength:** 4/5
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** idempotency, reliability, api-design, money-movement · **Verified:** 2026-09-19

### `omonai.ml-observability`

Instrumented the fraud scorer with prediction and error counters, a latency histogram and an explainability-coverage gauge, so how often the model can explain itself is a monitored metric rather than an assumption.

- **When:** 2026-02 to 2026-04 · **Role:** Sole owner and architect · **Strength:** 4/5
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** observability, ml-monitoring, explainability, metrics · **Verified:** 2026-09-19

### `omonai.ml-provider-abstraction`

Abstracted model serving behind one provider interface so the same orchestration code calls either a managed cloud endpoint or a self-hosted scorer, keeping the language boundary at a process edge while the Go side owns orchestration, persistence and the API surface.

- **When:** 2026-02 to 2026-04 · **Role:** Sole owner and architect · **Strength:** 4/5
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** mlops, polyglot, abstraction, deployment, ml-systems · **Verified:** 2026-09-19

### `omonai.regulatory-filing`

Built the regulatory filing core: a suspicious-activity report pipeline with a multi-step wizard and approval state machine, currency-transaction reports with server-side threshold enforcement per jurisdiction, and three separate exporters emitting the correct national XML schema per country.

- **When:** 2026-01 to 2026-04 · **Role:** Sole owner and architect · **Strength:** 4/5
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** compliance, regtech, state-machines, interoperability · **Verified:** 2026-09-19

### `omonai.sanctions-screening`

Built sanctions and politically-exposed-person screening across four public list feeds, parsing and normalising names, aliases and identifier numbers and matching with a Jaro-Winkler similarity implementation, with a nightly sync running each feed under per-feed failure isolation so one broken source cannot abort the others.

- **When:** 2026-01 to 2026-04 · **Role:** Sole owner and architect · **Strength:** 4/5
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** screening, string-matching, resilience, compliance, batch-processing · **Verified:** 2026-09-19

### `omonai.bulk-import`

Built bulk customer and transaction import with per-row screening, optional external verification and a dry-run pre-flight pass, so an operator can see what a large import would do before committing it.

- **When:** 2026-02 to 2026-03 · **Role:** Sole owner and architect · **Strength:** 3/5
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** batch-processing, validation, operator-experience · **Verified:** 2026-09-19

### `omonai.identity-providers`

Abstracted customer verification behind a normalised identity-provider interface with three vendor implementations routed by jurisdiction, recording verification failures as non-fatal so the customer record still persists rather than losing the onboarding attempt.

- **When:** 2026-01 to 2026-03 · **Role:** Sole owner and architect · **Strength:** 3/5
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** kyc, integration, abstraction, failure-semantics · **Verified:** 2026-09-19

### `omonai.kyc-expiry-sweep`

Ran a periodic sweep flipping verified customers to expired past their due date, closing the ongoing customer-due-diligence obligation that a one-time onboarding check leaves open.

- **When:** 2026-03 to 2026-04 · **Role:** Sole owner and architect · **Strength:** 3/5
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** compliance, batch-processing, scheduled-jobs · **Verified:** 2026-09-19

### `omonai.living-status-doc`

Kept a living implementation document mapping every shipped feature to its commit hash, updated in the same change as the code, with an explicit contract that the file is updated alongside the work so done stays honest.

- **When:** 2025-11 to 2026-04 · **Role:** Sole owner and architect · **Strength:** 3/5
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** documentation, traceability, discipline, provenance · **Verified:** 2026-09-19

### `omonai.vector-degradation`

Made the retrieval store degrade transparently, preferring a managed vector index when one exists and falling back to in-process cosine search otherwise, so behaviour is identical in local development and production and only the speed differs.

- **When:** 2026-02 to 2026-04 · **Role:** Sole owner and architect · **Strength:** 3/5
- **Evidence:** written report `projects/omonai.md` (private claim store)
- **Topics:** graceful-degradation, retrieval, llm-systems, portability · **Verified:** 2026-09-19
