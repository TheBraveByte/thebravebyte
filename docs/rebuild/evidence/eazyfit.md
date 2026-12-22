# Eazyfit: evidence

Generated on 2026-12-22 from the engineering-contributions claim store. Each claim is one
fact, written for a CV, with the evidence it rests on. Claims are sorted by strength (5 is
strongest), which is how selection ranks them.

- **Eazyfit:** Principal backend engineer, 88% of the core API. 1,484 author-attributed commits, 2025-06 to 2026-08. Vision marketplace.
  Tailoring marketplace turning phone photos into measurements through an OpenCV and MediaPipe engine, with a fail-safe AI chat-moderation layer.

## Claims (19)

### `eazyfit.cv-measurement`

Built a computer-vision body-measurement pipeline turning two or three phone photos into tailor-ready garment measurements, with a calibration fallback chain, three interchangeable measurement extractors including anatomical plane-slice circumference, and garment sizing mapped to ISO 8559-1.

- **When:** 2026-04 to 2026-08 · **Role:** Principal backend engineer · **Strength:** 5/5
- **Evidence:** written report `projects/eazyfit.md` (private claim store); `Eazyfit-Fashion/api` (private repo)
- **Topics:** computer-vision, anthropometry, measurement, ml-systems, calibration · **Verified:** 2026-09-19

### `eazyfit.cv-research-grounding`

Grounded the measurement engine in the literature rather than in intuition: plane-slice circumference methodology cited to published work, Nigerian population calibration data prepared against a reference anthropometric dataset, and a documented upgrade path from the 2D pipeline to 3D human-mesh recovery with a stated accuracy target.

- **When:** 2026-04 to 2026-08 · **Role:** Principal backend engineer · **Strength:** 5/5
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** research-literacy, computer-vision, anthropometry, evaluation · **Verified:** 2026-09-19

### `eazyfit.defense-in-depth-moderation`

Designed chat compliance moderation to fail safe by combining a language model with a deterministic keyword floor and taking the maximum of the two signals, so hard-coded bypass patterns still fire when the model fails, times out or under-scores a message and neither signal can suppress the other.

- **When:** 2025-09 to 2026-06 · **Role:** Principal backend engineer · **Strength:** 5/5
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** trustworthy-ai, fail-safe, moderation, defense-in-depth, llm-systems · **Verified:** 2026-09-19

### `eazyfit.polyglot-subprocess`

Ran the Python vision engine out of process behind a typed Go interface after trying and abandoning an in-process inference path, accepting a documented deployment cost of a heavier base image in exchange for failure isolation at the language boundary.

- **When:** 2026-04 to 2026-08 · **Role:** Principal backend engineer · **Strength:** 5/5
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** polyglot, integration, failure-isolation, architecture, trade-offs · **Verified:** 2026-09-19

### `eazyfit.scope`

Was principal architect and primary author of the backend for a fashion-tailoring marketplace, 1,121 of 1,275 commits on the core API over fourteen months, across roughly 25 domain packages.

- **When:** 2025-06 to 2026-08 · **Role:** Principal backend engineer · **Strength:** 5/5 · **Figures:** commits 1121, share_percent 88, months 14
- **Evidence:** written report `projects/eazyfit.md` (private claim store); `Eazyfit-Fashion/api` (private repo)
- **Topics:** marketplace, architecture, ownership, modular-monolith · **Verified:** 2026-09-19

### `eazyfit.single-writer-money`

Put a single-writer rule around the money path so exactly one service may write payout state, with order code calling a pure orchestration seam rather than touching payouts directly, which keeps the most safety-critical path to one owner.

- **When:** 2026-04 to 2026-06 · **Role:** Principal backend engineer · **Strength:** 5/5
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** architecture, money-movement, separation-of-concerns, invariants · **Verified:** 2026-09-19

### `eazyfit.two-stage-escrow`

Built a two-stage escrow payout holding customer funds on the platform balance and releasing the stylist fee in two tranches on order-status transitions, made safe under retry by a unique index on order and stage so a replayed transition cannot double-pay, with failed attempts deliberately kept undeduplicated as a forensic trail.

- **When:** 2026-04 to 2026-06 · **Role:** Principal backend engineer · **Strength:** 5/5
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** payments, escrow, idempotency, money-movement, correctness · **Verified:** 2026-09-19

### `eazyfit.async-audit-pipeline`

Built an asynchronous audit pipeline draining a buffered channel into batched writes on a flush interval, with a configurable drop hook for back-pressure and a fan-out so notification subscribers attach without coupling, keeping audit logging off the request path entirely.

- **When:** 2025-08 to 2026-06 · **Role:** Principal backend engineer · **Strength:** 4/5 · **Figures:** buffer 4096, batch 200, flush_seconds 2
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** back-pressure, producer-consumer, concurrency, audit, reliability · **Verified:** 2026-09-19

### `eazyfit.award`

Won $5,000 in pre-seed funding at the Ilorin Innovation Challenge for the product.

- **When:** 2025-06 · **Role:** Principal backend engineer · **Strength:** 4/5 · **Figures:** usd 5000
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** entrepreneurship, recognition · **Verified:** 2026-09-19

### `eazyfit.bounded-ml-worker`

Bounded the machine-learning workload so it cannot take the request path with it: a recoverable background goroutine with panic capture, a three-attempt retry cap for transient failures, a six-minute outer budget on top of each call's own timeout, and a hung or failed engine degrading to an explicit failed status.

- **When:** 2026-04 to 2026-08 · **Role:** Principal backend engineer · **Strength:** 4/5 · **Figures:** retry_cap 3, outer_budget_minutes 6
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** reliability, bounded-work, ml-systems, failure-modes, timeouts · **Verified:** 2026-09-19

### `eazyfit.dependency-injection`

Ran a sustained campaign removing an ambient database global the early code leaned on and wiring collaborators explicitly through constructors across every domain, moving the system from ambient state toward testable, decoupled modules.

- **When:** 2026-04 to 2026-05 · **Role:** Principal backend engineer · **Strength:** 4/5
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** dependency-injection, testability, refactoring, architecture · **Verified:** 2026-09-19

### `eazyfit.measurement-snapshot`

Snapshotted measurements and the measurement image onto the order rather than referencing them live, because measurements are mutable and a stylist works against the measurements as they were when the order was placed, which keeps the garment reproducible and a dispute resolvable.

- **When:** 2026-06 to 2026-08 · **Role:** Principal backend engineer · **Strength:** 4/5
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** domain-modelling, temporal-data, correctness, auditability · **Verified:** 2026-09-19

### `eazyfit.refactoring-discipline`

Treated refactoring as a first-class activity rather than an afterthought, with 148 dedicated refactor commits including a wave that split four oversized files by concern and a repository-wide pass bringing every domain to the same layout.

- **When:** 2025-06 to 2026-08 · **Role:** Principal backend engineer · **Strength:** 4/5 · **Figures:** refactor_commits 148
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** maintainability, refactoring, conventions · **Verified:** 2026-09-19

### `eazyfit.transactional-webhooks`

Wrapped the webhook to payment-verification to order-status critical section in a database transaction so a partial failure cannot leave an order paid but not advanced, and later fixed cart settlement with idempotency rather than a lock or a retry cap.

- **When:** 2025-10 to 2026-06 · **Role:** Principal backend engineer · **Strength:** 4/5
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** transactions, idempotency, payments, webhooks, correctness · **Verified:** 2026-09-19

### `eazyfit.apple-signin`

Implemented Apple identity-token verification and account provisioning keyed on the stable subject claim, alongside Google sign-in and an account-linking path, with production hardening that logs an audience mismatch on verification failure.

- **When:** 2025-09 to 2026-03 · **Role:** Principal backend engineer · **Strength:** 3/5
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** authentication, oauth, identity · **Verified:** 2026-09-19

### `eazyfit.image-cost-control`

Bounded image storage and bandwidth cost by enforcing an upload ceiling and iteratively stepping quality, resizing where needed and stripping metadata before pushing to object storage.

- **When:** 2026-04 to 2026-06 · **Role:** Principal backend engineer · **Strength:** 3/5 · **Figures:** max_upload_mb 10
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** cost-control, performance, media · **Verified:** 2026-09-19

### `eazyfit.no-new-endpoints`

Constrained a payout feature to add no new endpoints, firing both stages from the existing order-status transition so state changes drive side effects rather than bespoke calls, and recorded the constraint in the runbook.

- **When:** 2026-04 to 2026-06 · **Role:** Principal backend engineer · **Strength:** 3/5
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** api-design, stability, state-machines, discipline · **Verified:** 2026-09-19

### `eazyfit.public-ids`

Introduced a public identifier system so external responses never leak internal database object identifiers, applied across authentication, administrative lookup and mail.

- **When:** 2026-03 to 2026-06 · **Role:** Principal backend engineer · **Strength:** 3/5
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** api-design, security, information-hiding · **Verified:** 2026-09-19

### `eazyfit.ws-leak`

Found and fixed a WebSocket connection-count leak in the moderation layer, the class of defect that produces no error and no alert until the system is under load and every downstream capacity decision is already wrong.

- **When:** 2026-06 to 2026-08 · **Role:** Principal backend engineer · **Strength:** 3/5
- **Evidence:** written report `projects/eazyfit.md` (private claim store)
- **Topics:** resource-leaks, concurrency, observability, failure-modes · **Verified:** 2026-09-19
