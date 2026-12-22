# Scholnet: evidence

Generated on 2026-12-22 from the engineering-contributions claim store. Each claim is one
fact, written for a CV, with the evidence it rests on. Claims are sorted by strength (5 is
strongest), which is how selection ranks them.

- **Scholnet:** Sole owner, principal architect. 817 author-attributed commits, 2026-05 to 2026-09. EdTech.
  Multi-tenant modular-monolith school platform for the DRC, sized for 30,000 students: admissions, gradebook, progression, billing, real-time comms, audit analytics.

## Claims (22)

### `scholnet.conventions-as-code`

Codified the engineering contract as an executable specification rather than afterthought documentation: 50-line functions, 200-line files, typed errors with one write-error exit point, identity read only from the token, and mandatory pagination on list endpoints, all enforced by commit hooks and linters.

- **When:** 2026-05 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 5/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** conventions-as-code, maintainability, discipline, static-analysis · **Verified:** 2026-09-19

### `scholnet.deferred-ai`

Provisioned a vector extension four months before it was needed while explicitly forbidding AI code until it could ship as a dedicated top-level module, then honoured that contract rather than quietly abandoning it under delivery pressure: the lecture-notes quiz generation and chat-over-notes feature landed behind a provider interface exactly where the contract said it would.

- **When:** 2026-05 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 5/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** architecture, staging, llm-systems, judgment, discipline · **Verified:** 2026-09-19

### `scholnet.isolation-at-data-layer`

Pushed tenant isolation down into the queries rather than patching it at the handler, so scoping holds for every future caller rather than the callers that existed that day, and derived tenancy from the token on every endpoint, which eliminates the direct-object-reference class rather than instances of it.

- **When:** 2026-06 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 5/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** security, multi-tenancy, databases, secure-by-construction, architecture · **Verified:** 2026-09-19

### `scholnet.progression`

Implemented academic progression, the genuinely hard part of a student information system: committing per-student deliberation outcomes and rolling the academic session atomically, because a partial roll leaves an institution in a state with no correct interpretation.

- **When:** 2026-07 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 5/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** atomicity, transactions, domain-modelling, correctness, invariants · **Verified:** 2026-09-19

### `scholnet.scope`

Built a multi-tenant school information and learning platform for the DRC single-handedly, 812 commits and the entire human history, sized for 30,000 to 50,000 users per deployment across 39 domain modules, a 16-package shared library, 860 Go files and 52 migrations.

- **When:** 2026-05 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 5/5 · **Figures:** commits 812, domain_modules 39, go_files 860, migrations 52, target_users 50000
- **Evidence:** written report `projects/scholnet.md` (private claim store); `TheBraveByte/scholnet` (private repo)
- **Topics:** edtech, multi-tenancy, architecture, ownership, modular-monolith · **Verified:** 2026-09-19

### `scholnet.tenant-isolation-sweep`

Ran a systematic tenant-isolation sweep against the one catastrophic failure mode of a multi-tenant platform, opening with a written inventory of every endpoint to audit and a single canonical fix pattern, then applying it domain by domain, one commit each, and closing the inventory when it was done.

- **When:** 2026-06 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 5/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** security, multi-tenancy, idor, systematic-review, secure-by-construction · **Verified:** 2026-09-19

### `scholnet.admissions`

Built the admissions pipeline as the flagship workflow: concurrent admission cycles with a draft-to-pending status machine, a per-cycle required-document catalogue that blocks checkout when mandatory uploads are missing, application-fee gating driven by the payment webhook, and automatic account provisioning with a welcome email on acceptance.

- **When:** 2026-05 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** workflow, state-machines, payments, domain-modelling · **Verified:** 2026-09-19

### `scholnet.analytics-firehose`

Kept login and administrative telemetry off the transactional path with an in-process event bus feeding a separate ClickHouse firehose, where the tracking writers log and swallow errors rather than returning them into a hot path, so analytics cannot fail a login.

- **When:** 2026-05 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** analytics, clickhouse, event-driven, cqrs, reliability · **Verified:** 2026-09-19

### `scholnet.idempotent-webhooks`

Made payment webhook handling correct under at-least-once delivery: idempotent on the event identifier, returning early when already reconciled, persisting errors so a background worker can retry stuck rows, and de-duplicating delivery through a dedicated events table.

- **When:** 2026-05 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** idempotency, webhooks, payments, reliability, at-least-once · **Verified:** 2026-09-19

### `scholnet.layering`

Held a strict three-layer dependency rule across all 39 domain modules: handlers parse and call one service method, services own business logic and never touch generated query code, and repositories are the only importers of the persistence layer.

- **When:** 2026-05 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5 · **Figures:** domain_modules 39
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** architecture, layering, modular-monolith, maintainability · **Verified:** 2026-09-19

### `scholnet.matric-login`

Built authentication around the institutional identifier rather than email, because students in the deployment context do not reliably have personal email addresses: an administrator enrols a student, the system generates a password, and a forced change follows the first login.

- **When:** 2026-05 to 2026-06 · **Role:** Principal architect (contract) · **Strength:** 4/5
- **Evidence:** written report `projects/scholnet.md` (private claim store); `TheBraveByte/scholnet` (private repo)
- **Topics:** context-driven-design, authentication, global-south, accessibility, domain-modelling · **Verified:** 2026-09-20

### `scholnet.plan-gating`

Turned subscription plans into runtime behaviour with middleware that resolves a school's in-flight subscription and refuses a feature outside its plan by name, plus hard limits checked before insert at the write boundary so one tenant cannot exceed its capacity.

- **When:** 2026-06 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** multi-tenancy, billing, middleware, quotas · **Verified:** 2026-09-19

### `scholnet.rbac-scope`

Designed a ten-role authority model with a caller-scope resolver, so a faculty officer reaches everything under their faculty while a department head reaches only their department, and destructive deletions stay restricted to administrators regardless of scope.

- **When:** 2026-05 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5 · **Figures:** roles 10
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** access-control, rbac, authorization, domain-modelling · **Verified:** 2026-09-19

### `scholnet.temporal-authority`

Enforced a temporal-data invariant on academic leadership, exactly one active dean per faculty and one active head per department, with prior assignments preserved in append-only history tables rather than overwritten.

- **When:** 2026-06 · **Role:** Principal architect (contract) · **Strength:** 4/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** temporal-data, invariants, data-modelling, access-control · **Verified:** 2026-09-19

### `scholnet.testing-policy`

Split testing deliberately between hand-written stateful in-memory fakes for multi-step flows that exercise a persisted invariant and generated mocks for narrow single-call assertions, with determinism enforced as policy: no sleeps, no real clocks, no real network.

- **When:** 2026-05 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** testing, determinism, test-design, policy · **Verified:** 2026-09-19

### `scholnet.comms`

Built real-time communications on a dedicated WebSocket connection hub covering one-to-one and group conversations, with a per-user notification inbox, pluggable push and SMS sender interfaces defaulting to no-ops, and announcements resolved against a real audience with bounded fan-out rather than unbounded goroutine spray.

- **When:** 2026-06 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 3/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** websockets, realtime, back-pressure, concurrency, notifications · **Verified:** 2026-09-19

### `scholnet.gdpr-erasure`

Implemented a right-to-erasure path that anonymises the account and blocks further login, treating data protection as a feature with a defined end state rather than a deletion that breaks referential integrity.

- **When:** 2026-06 · **Role:** Principal architect (contract) · **Strength:** 3/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** privacy, gdpr, compliance, data-modelling · **Verified:** 2026-09-19

### `scholnet.graceful-shutdown`

Made shutdown ordered rather than abrupt: the lifecycle blocks on termination signals and drains in-flight requests within a grace window before closing connection pools.

- **When:** 2026-05 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 3/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** graceful-shutdown, reliability, operations · **Verified:** 2026-09-19

### `scholnet.lms-core`

Built the learning-management core: courses, modules and enrolments with capacity, prerequisites and registration windows, assignments and submissions, a weighted gradebook with categories and final-grade computation, auto-graded quizzes, rubric authoring, peer review, attendance and course evaluations.

- **When:** 2026-05 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 3/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** edtech, domain-modelling, breadth · **Verified:** 2026-09-19

### `scholnet.river-jobs`

Offloaded heavy and external work to a Postgres-backed durable job queue running term invoicing, payment-retry workers and email fan-out, keeping those operations off the request path.

- **When:** 2026-05 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 3/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** job-queues, async, reliability · **Verified:** 2026-09-19

### `scholnet.snowid`

Chose k-sortable distributed identifiers over sequential ones at the database layer to avoid a single insert hotspot and to leave sharding open later, a decision driven by the sizing target rather than added afterwards.

- **When:** 2026-05 · **Role:** Principal architect (contract) · **Strength:** 3/5
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** databases, scalability, identifiers, distributed-systems · **Verified:** 2026-09-19

### `scholnet.dead-code-removal`

Dropped 33 generated queries with no caller and a sweep of stale comments in a repository nobody else reads, treating deletion as maintenance rather than waiting for someone to notice.

- **When:** 2026-08 to 2026-09 · **Role:** Principal architect (contract) · **Strength:** 2/5 · **Figures:** queries_removed 33
- **Evidence:** written report `projects/scholnet.md` (private claim store)
- **Topics:** maintainability, refactoring · **Verified:** 2026-09-19
