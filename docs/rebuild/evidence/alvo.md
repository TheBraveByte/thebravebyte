# Alvo: evidence

Drafted on 2026-12-24 from the Alvo contributions report (measured 2026-12-22) and checked
against the repository the same day. **These are proposed claims, not yet in the claim store.**
Put them through `claims/alvo/` and `make check` before anything here goes on the site.

- **Alvo:** Sole author of the repository. 490 author-attributed commits, 2026-10-20 to 2026-12-17 (ongoing). Logistics.
  A privacy-first locker-network parcel delivery service for Nigeria, starting in Lagos. Senders drop parcels at partner-hosted
  lockers with a one-time code, couriers run batched manifests between nodes, and recipients collect with a second
  one-time code. Couriers never learn who the sender or recipient is.

## Figures, checked against the repository on 2026-12-24

| Figure | Value | How it was measured |
|---|---:|---|
| Commits | 490 | Unique patches, every branch, own identities only. By month: Oct 212, Nov 139, Dec 139 |
| Research documents | 24 numbered, plus 2 delivery models | `research/` |
| Engineering decision records | 8 (0001 to 0008) | `decisions/` |
| OpenSpec changes archived as done | 19 | `openspec/changes/archive` |
| Backend modules | 17 under `backend/internal` | identity, orders, nodes, codes, dispatch, ledger, notify, courier, sme, admin, pricing, eta, lifecycle, worker and others |
| Go files / test files | 1,354 / 521 | Whole repository, including `locker-sim` |
| SQL migrations | 97 | Files under migration folders |

Line counts are left out on purpose: generated code and rebuilt PDFs inflate them.

**Stack:** Go, gRPC and Protobuf (buf, grpc-gateway for the REST edge), PostgreSQL with PostGIS, sqlc, goose,
Redis, River, and the shared `go-common` library from the Rixl stack. The frontends are React 19 previews with
TanStack Router and Query, run against a mock backend.

## Claims (12, proposed)

### `alvo.design-first`

Wrote the system down before building it: eighteen research documents (product, market constraints, target architecture, data and ledger model, scaling, offline reliability, dispatch, payments and compliance, cost model, the national postcode API) and eight decision records, then built against them. The research folder has since grown to twenty-four documents as founder decisions were recorded before being built.

- **When:** 2026-10 to 2026-12 · **Role:** Sole author · **Strength:** 5/5 · **Figures:** research_docs 24, adrs 8
- **Evidence:** `TheBraveByte/alvo` (private repo); written report `projects/alvo.md` (private claim store)
- **Topics:** architecture, design-docs, adr, discipline · **Status:** proposed, from the report, not yet in the claim store

### `alvo.modular-monolith`

Chose one modular monolith, one API deployable and one worker deployable from the same codebase, with modules that own their tables and talk through narrow interfaces the caller defines. The decision record says why: microservices would turn every guarantee about money, codes and parcel state into a distributed transaction before any traffic justifies it.

- **When:** 2026-10 · **Role:** Sole author · **Strength:** 5/5
- **Evidence:** `TheBraveByte/alvo` (private repo); written report `projects/alvo.md` (private claim store)
- **Topics:** architecture, modular-monolith, consistency · **Status:** proposed, from the report, not yet in the claim store

### `alvo.ledger-truth`

Made an append-only double-entry ledger the only source of money truth: balances are derived, never stored, amounts are integer kobo, and a wallet is credited only by a signature-verified payment-provider webhook, never by a client claim or an SMS alert.

- **When:** 2026-10 to 2026-12 · **Role:** Sole author · **Strength:** 5/5
- **Evidence:** `TheBraveByte/alvo` (private repo); written report `projects/alvo.md` (private claim store)
- **Topics:** ledger, payments, correctness, invariants · **Status:** proposed, from the report, not yet in the claim store

### `alvo.codes-once`

Made pickup and drop-off codes redeem exactly once: high-entropy codes with a TTL, stored as a peppered hash and shown once, redeemed by a single atomic conditional update inside the parcel transition, so a wrong locker, a wrong state or a lost race leaves the code unspent. Attempts are rate-limited.

- **When:** 2026-10 to 2026-11 · **Role:** Sole author · **Strength:** 5/5
- **Evidence:** `TheBraveByte/alvo` (private repo); written report `projects/alvo.md` (private claim store)
- **Topics:** atomicity, security, concurrency · **Status:** proposed, from the report, not yet in the claim store

### `alvo.sealed-pii`

Sealed personal data: personal columns are encrypted at rest with AES-GCM, contact fields carry a deterministic blind index under a separate key so lookups work on ciphertext, and vault keys are escrowed for recovery, as decided in two records.

- **When:** 2026-10 to 2026-11 · **Role:** Sole author · **Strength:** 4/5
- **Evidence:** `TheBraveByte/alvo` (private repo); written report `projects/alvo.md` (private claim store)
- **Topics:** privacy, encryption, security · **Status:** proposed, from the report, not yet in the claim store

### `alvo.timeouts-are-sweeps`

Modelled every expiry as a timestamp on a row plus a periodic sweep run by the worker, never an in-memory timer that dies with its process. Each tick selects its work fresh, so a failed tick retries on the next pass, and a tick is skipped while the previous run is unfinished.

- **When:** 2026-10 to 2026-12 · **Role:** Sole author · **Strength:** 4/5
- **Evidence:** `TheBraveByte/alvo` (private repo); written report `projects/alvo.md` (private claim store)
- **Topics:** reliability, scheduling, crash-safety · **Status:** proposed, from the report, not yet in the claim store

### `alvo.idempotency`

Required an idempotency key on every call that charges money, refused a reused key that arrives with a different request, and sent stable idempotency keys on to notification providers.

- **When:** 2026-10 to 2026-12 · **Role:** Sole author · **Strength:** 4/5
- **Evidence:** `TheBraveByte/alvo` (private repo); written report `projects/alvo.md` (private claim store)
- **Topics:** idempotency, payments, reliability · **Status:** proposed, from the report, not yet in the claim store

### `alvo.lockers-as-devices`

Treated lockers as untrusted devices: each console registers and signs its requests, a fresh nonce under a V2 signature makes every request single-use, the backend remembers device requests in Redis and refuses and counts replays, silent lockers go offline, and staff open doors only under step-up authentication.

- **When:** 2026-11 to 2026-12 · **Role:** Sole author · **Strength:** 5/5
- **Evidence:** `TheBraveByte/alvo` (private repo); written report `projects/alvo.md` (private claim store)
- **Topics:** iot, security, replay-protection, device-protocol · **Status:** proposed, from the report, not yet in the claim store

### `alvo.locker-sim`

Built a locker simulator in place of hardware: reference console firmware and a panel, many consoles in one process, a whole fleet from one seed with derived keys, cabinet state saved across restarts, per-door lock and occupancy in every heartbeat, and scripted paid bookings against a real backend, deployed for the team to use.

- **When:** 2026-11 to 2026-12 · **Role:** Sole author · **Strength:** 5/5
- **Evidence:** `TheBraveByte/alvo` (private repo); written report `projects/alvo.md` (private claim store)
- **Topics:** simulation, testing, iot · **Status:** proposed, from the report, not yet in the claim store

### `alvo.product-model`

Turned four rounds of founder decisions (14, 23 and 30 November, 4 December) into recorded research and then into code: parcels move in legs through hub nodes with a due time per leg and a stuck-at-hub sweep, cross-area parcels pass through exactly one super node, gig couriers are matched on declared routes first, and the ledger pays one courier share per leg and refunds the fee when the destination stays full.

- **When:** 2026-11 to 2026-12 · **Role:** Sole author · **Strength:** 4/5
- **Evidence:** `TheBraveByte/alvo` (private repo); written report `projects/alvo.md` (private claim store)
- **Topics:** domain-modelling, logistics, ledger · **Status:** proposed, from the report, not yet in the claim store

### `alvo.deposit-matching`

Refused deposits that do not match their booking, under a configurable mismatch policy and an overall weight cap, stored the refusals and sent the refusal detail to the console, proven against Postgres and through the gateway.

- **When:** 2026-12 · **Role:** Sole author · **Strength:** 3/5
- **Evidence:** `TheBraveByte/alvo` (private repo); written report `projects/alvo.md` (private claim store)
- **Topics:** validation, iot, testing · **Status:** proposed, from the report, not yet in the claim store

### `alvo.hardening-pass`

Ran a hardening pass after an end-to-end run: the access token is revoked at logout, a reset code is spent only once the new password passes, wrapped infrastructure errors are kept from clients, per-row writes became single statements with new indexes, and CI gained secret scanning, workflow and migration linting, pinned actions and a weekly mutation report.

- **When:** 2026-11 to 2026-12 · **Role:** Sole author · **Strength:** 4/5
- **Evidence:** `TheBraveByte/alvo` (private repo); written report `projects/alvo.md` (private claim store)
- **Topics:** security, performance, ci, mutation-testing · **Status:** proposed, from the report, not yet in the claim store

## Also in the repository

- An automated intake machine concept package with a design and schematic drawing set. CI fails a pull request that
  changes a PDF source without rebuilding it.
- A research model of a day of deliveries and couriers per parcel, which led to an adopted delivery plan and a proposal
  for delivery waves with a two-courier cap.
- Courier applications with KYC sealed in the vault, an admin review queue and zone-based dispatch. Admin identity
  controls: idle timeout, password expiry, job release on suspension, refresh-token family revocation.

## Best case study

**"A code that works exactly once."** Combine `alvo.codes-once`, `alvo.ledger-truth` and `alvo.lockers-as-devices`:
one parcel, three guarantees (the code is spent once, the money moves once, the device request is accepted once), each
pushed into one atomic database step or one signed request rather than application checks. Private repo: walkthrough on request.
