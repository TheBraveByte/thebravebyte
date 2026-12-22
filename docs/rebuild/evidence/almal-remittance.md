# Almal: evidence

Generated on 2026-12-22 from the engineering-contributions claim store. Each claim is one
fact, written for a CV, with the evidence it rests on. Claims are sorted by strength (5 is
strongest), which is how selection ranks them.

- **Almal:** Sole author, principal architect. 169 author-attributed commits, 2026-09 to 2026-09. Remittance, regulated payments.
  US, UK and EU to Africa remittance over mobile-money rails: TigerBeetle double-entry ledger, corridor pricing, KYC and risk gates, contract-first gRPC.

## Claims (17)

### `almal.compliance-ordering`

Corrected both the ordering and the failure semantics of compliance in one change so risk rules evaluate before money moves and no longer fail open, alongside requiring a recorded regulatory authorisation before a corridor can sell and a second staffer for sensitive administrative actions.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 5/5
- **Evidence:** written report `projects/almal-remittance.md` (private claim store)
- **Topics:** compliance, fail-safe, access-control, regtech, dual-control · **Verified:** 2026-09-19

### `almal.holds`

Made every transfer take a ledger hold rather than an optimistic debit, so cancellation and expiry stay safe, and enforced one invariant across three code paths: the ledger state transition commits before the irreversible external call, never after.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 5/5
- **Evidence:** written report `projects/almal-remittance.md` (private claim store)
- **Topics:** invariants, transactions, correctness, money-movement, distributed-systems · **Verified:** 2026-09-19

### `almal.ledger-mirror`

Built the money store as a TigerBeetle double-entry ledger holding authority for balances with a PostgreSQL mirror for queryability, and an explicit replay path plus a dedicated fault-tolerance suite because mirror divergence was treated as a when rather than an if.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 5/5
- **Evidence:** written report `projects/almal-remittance.md` (private claim store); `TheBraveByte/almal` (private repo)
- **Topics:** ledger, double-entry, consistency, fault-tolerance, databases · **Verified:** 2026-09-19

### `almal.scope`

Designed and built a cross-border remittance platform moving money from the US, UK and EU to Africa over mobile-money rails, sole author of all 169 commits: corridor pricing, fund collection, screening, a double-entry ledger, payout dispatch, vendor reconciliation and a compliance and operations surface.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 5/5 · **Figures:** commits 169, share_percent 100, days 6
- **Evidence:** written report `projects/almal-remittance.md` (private claim store); `TheBraveByte/almal` (private repo)
- **Topics:** fintech, remittance, regulated-payments, architecture, ownership · **Verified:** 2026-09-19

### `almal.vendor-ambiguity`

Modelled an unrecognised payout-rail response as unsure rather than collapsing it into a permanent decline, and paired it with polling before any resend and a seam that confirms state before retrying a send, because mapping ambiguity to failure either loses customer money or sends it twice.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 5/5
- **Evidence:** written report `projects/almal-remittance.md` (private claim store)
- **Topics:** decision-under-uncertainty, failure-modes, idempotency, integration, fail-safe · **Verified:** 2026-09-19

### `almal.audit-transactional`

Made audit rows commit inside the transaction they describe, because an audit trail written outside its transaction is a trail that lies under rollback, and closed the loop with an idempotency-key store.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5
- **Evidence:** written report `projects/almal-remittance.md` (private claim store)
- **Topics:** audit, transactions, idempotency, compliance, correctness · **Verified:** 2026-09-19

### `almal.contract-first`

Made the protobuf definitions the source of truth rather than a serialisation detail, with linting as a merge gate, validation rules on every field, and generated code committed but never hand-edited, so the wire contract cannot silently drift from the implementation across a mobile client, a business API and an operations console.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5 · **Figures:** proto_files 67
- **Evidence:** written report `projects/almal-remittance.md` (private claim store)
- **Topics:** api-design, contract-first, grpc, code-generation, protobuf · **Verified:** 2026-09-19

### `almal.error-taxonomy`

Generalised error handling into a structured taxonomy carrying field detail and retryability until the protobuf enum was its single source and the tests keyed off it, turning a lost-quote race that had surfaced as a generic internal error into a specific, client-handleable code.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5
- **Evidence:** written report `projects/almal-remittance.md` (private claim store)
- **Topics:** error-handling, api-design, taxonomy, testing · **Verified:** 2026-09-19

### `almal.module-registry`

Replaced a wiring file with a module registry where each of 32 domains exposes a constructor that registers its own gRPC service and gateway routes, so adding a service is one entry in a list and never an edit to the composition root.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5 · **Figures:** domains 32
- **Evidence:** written report `projects/almal-remittance.md` (private claim store)
- **Topics:** architecture, modularity, dependency-injection, maintainability · **Verified:** 2026-09-19

### `almal.money-path-tests`

Concentrated testing on the money path rather than spreading it evenly: five test files on the ledger alone including a fault-tolerance suite, plus dedicated coverage of pricing, holds, risk evaluation and each vendor seam, with mocks generated specifically for those seams.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5
- **Evidence:** written report `projects/almal-remittance.md` (private claim store)
- **Topics:** testing, risk-based-testing, reliability · **Verified:** 2026-09-19

### `almal.money-representation`

Represented money as integer minor units paired with an uppercase ISO currency rather than a float, a discipline that made a numeric-scaling defect inflating rates and fees by a power of ten findable, nameable and fixable.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5
- **Evidence:** written report `projects/almal-remittance.md` (private claim store)
- **Topics:** money, correctness, domain-modelling, defects · **Verified:** 2026-09-19

### `almal.pii-write-only`

Made government identification numbers write-only at the schema level, persisting only the last four digits and a document fingerprint, so no endpoint can leak the full value by accident rather than relying on a serialisation filter to remember.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5
- **Evidence:** written report `projects/almal-remittance.md` (private claim store)
- **Topics:** privacy, pii, secure-by-construction, compliance, data-modelling · **Verified:** 2026-09-19

### `almal.provider-seams`

Put every external rail behind a per-category interface with a sandbox implementation shipped alongside the real vendor, composable so a category can fall back from one provider to another or be switched by configuration, with the payout seam split into resolve, send, status and webhook to match the shape a mobile-money rail actually has.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5
- **Evidence:** written report `projects/almal-remittance.md` (private claim store)
- **Topics:** integration, abstraction, testability, resilience, architecture · **Verified:** 2026-09-19

### `almal.worker-leasing`

Made background workers lease rows to claim them rather than scanning optimistically, with partial indexes matching each scan and each payout settled in its own transaction, so one poisoned row cannot stall the queue behind it.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 4/5
- **Evidence:** written report `projects/almal-remittance.md` (private claim store)
- **Topics:** job-queues, concurrency, blast-radius, databases, reliability · **Verified:** 2026-09-19

### `almal.refactoring-under-pressure`

Spent nearly half of a six-day build on correction rather than features, 57 refactor and fix commits against 59 feature commits, including splitting every domain into service and handler subpackages and three separate dead-code removals.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 3/5 · **Figures:** feat 59, refactor_and_fix 57
- **Evidence:** written report `projects/almal-remittance.md` (private claim store)
- **Topics:** maintainability, refactoring, discipline · **Verified:** 2026-09-19

### `almal.test-environment`

Diagnosed rather than worked around a toolchain problem by running the test suite inside a Linux container, because the ledger engine's native library does not reliably link on a fresh macOS toolchain, making the environment reproducible for every developer instead of per-machine.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 3/5
- **Evidence:** written report `projects/almal-remittance.md` (private claim store)
- **Topics:** tooling, reproducibility, testing, developer-experience · **Verified:** 2026-09-19

### `almal.transaction-duration`

Applied transaction-duration discipline consistently rather than opportunistically: webhook and verification-decision handlers parse events outside the database transaction and apply inside it, so no transaction is held open across parsing or network I/O.

- **When:** 2026-09 · **Role:** Principal architect (contract) · **Strength:** 3/5
- **Evidence:** written report `projects/almal-remittance.md` (private claim store)
- **Topics:** transactions, performance, databases, discipline · **Verified:** 2026-09-19
