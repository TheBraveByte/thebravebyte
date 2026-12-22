# BiTraq: evidence

Generated on 2026-12-22 from the engineering-contributions claim store. Each claim is one
fact, written for a CV, with the evidence it rests on. Claims are sorted by strength (5 is
strongest), which is how selection ranks them.

- **BiTraq:** Sole, principal author. 393 author-attributed commits, 2025-07 to 2026-05. Crypto, fintech.
  Real-time multi-chain arbitrage and automated-trading platform with a fee, slippage and gas cost model and a risk-managed rules engine.

## Claims (14)

### `bitraq.cost-model`

Built the decision layer as an explicit cost model rather than a raw spread comparison: per-venue fees, a volume-proxy slippage estimate with a floor and cap, a live gas oracle multiplied by per-leg gas estimates, and bridge fees for cross-chain legs, so an apparent opportunity is only an opportunity after its true cost is subtracted.

- **When:** 2025-09 to 2026-05 · **Role:** Sole author · **Strength:** 5/5
- **Evidence:** written report `projects/arbitrage-bitraq.md` (private claim store)
- **Topics:** decision-under-uncertainty, cost-modelling, quantitative, correctness · **Verified:** 2026-09-19

### `bitraq.documented-limits`

Documented what the engine does not model directly in the technical documentation: that slippage uses trading volume as a proxy rather than real order-book depth, that the rule loop polls rather than streams, and that live execution is stubbed, so the system is architected for the real thing while shipping an honestly scoped approximation.

- **When:** 2025-09 to 2026-05 · **Role:** Sole author · **Strength:** 5/5
- **Evidence:** written report `projects/arbitrage-bitraq.md` (private claim store)
- **Topics:** intellectual-honesty, trade-offs, documentation, model-limits · **Verified:** 2026-09-19

### `bitraq.order-idempotency`

Enforced order idempotency so a duplicate combination of user, exchange, symbol, action, quantity and price within a time window returns the cached order identifier instead of submitting a second trade, covered by a dedicated test.

- **When:** 2025-11 to 2026-05 · **Role:** Sole author · **Strength:** 5/5
- **Evidence:** written report `projects/arbitrage-bitraq.md` (private claim store)
- **Topics:** idempotency, money-movement, correctness, testing · **Verified:** 2026-09-19

### `bitraq.risk-manager`

Built a risk manager gating every automated trade behind a daily per-user loss limit, a platform-wide drawdown circuit breaker, per-asset and per-exchange exposure caps, symbol allowlists, confidence thresholds and stop-loss triggers, so no single signal can act without passing a layered set of constraints.

- **When:** 2025-10 to 2026-05 · **Role:** Sole author · **Strength:** 5/5
- **Evidence:** written report `projects/arbitrage-bitraq.md` (private claim store)
- **Topics:** risk-management, circuit-breakers, fail-safe, thresholds, control · **Verified:** 2026-09-19

### `bitraq.backtesting`

Shipped a backtesting command-line tool replaying the cost model over historical data, so decision parameters could be tuned against evidence rather than intuition, alongside a family of operational binaries for seeding, provisioning and verification treated as first-class code.

- **When:** 2025-11 to 2026-05 · **Role:** Sole author · **Strength:** 4/5
- **Evidence:** written report `projects/arbitrage-bitraq.md` (private claim store)
- **Topics:** evaluation, backtesting, empirical-tuning, tooling · **Verified:** 2026-09-19

### `bitraq.chain-adapters`

Built a multi-chain adapter layer as the largest subsystem: a generic base adapter specialised per chain over shared interfaces, gas estimation, monitoring and validation, with real contract bindings for four decentralised exchanges and per-chain configuration for endpoints, token maps and router addresses.

- **When:** 2025-08 to 2026-05 · **Role:** Sole author · **Strength:** 4/5
- **Evidence:** written report `projects/arbitrage-bitraq.md` (private claim store)
- **Topics:** blockchain, abstraction, adapters, integration, architecture · **Verified:** 2026-09-19

### `bitraq.extractable-monolith`

Built a modular monolith deliberately shaped like microservices: the architecture documents model nine logical services with their own stores, while the implementation collapses them into one binary to avoid the operational cost, preserving the domain boundaries that would make future extraction cheap.

- **When:** 2025-08 to 2026-05 · **Role:** Sole author · **Strength:** 4/5
- **Evidence:** written report `projects/arbitrage-bitraq.md` (private claim store)
- **Topics:** architecture, modular-monolith, trade-offs, microservices · **Verified:** 2026-09-19

### `bitraq.quote-validation`

Validated live quotes before acting on them, filtering stale and simulated prices under a dedicated test suite, because a trading decision made on an expired quote is worse than no decision.

- **When:** 2026-01 to 2026-05 · **Role:** Sole author · **Strength:** 4/5
- **Evidence:** written report `projects/arbitrage-bitraq.md` (private claim store)
- **Topics:** data-quality, validation, freshness, testing, decision-under-uncertainty · **Verified:** 2026-09-19

### `bitraq.scope`

Built a real-time multi-chain arbitrage and automated-trading platform single-handedly, 389 of 405 commits between July 2025 and May 2026 across 18 domain modules and 367 Go files, covering price ingestion, a cost model, a risk-gated execution engine, subscriptions and a real-time feed.

- **When:** 2025-07 to 2026-05 · **Role:** Sole author · **Strength:** 4/5 · **Figures:** commits 389, share_percent 96, modules 18
- **Evidence:** written report `projects/arbitrage-bitraq.md` (private claim store); `TheBraveByte/arbitrage` (private repo)
- **Topics:** fintech, crypto, real-time, architecture, ownership · **Verified:** 2026-09-19

### `bitraq.shutdown-ordering`

Fixed shutdown ordering so the trading-rule evaluation loop stops before job and database teardown, because a rule loop still running against a closing database is a source of partial writes at exactly the wrong moment.

- **When:** 2026-01 to 2026-05 · **Role:** Sole author · **Strength:** 4/5
- **Evidence:** written report `projects/arbitrage-bitraq.md` (private claim store)
- **Topics:** graceful-shutdown, ordering, reliability, failure-modes · **Verified:** 2026-09-19

### `bitraq.alert-dedupe`

Made algorithmic alerts system-generated only, with no manual creation path, and added a deduplication layer with its own test so a persistent market condition produces one alert rather than a stream of identical ones.

- **When:** 2025-12 to 2026-04 · **Role:** Sole author · **Strength:** 3/5
- **Evidence:** written report `projects/arbitrage-bitraq.md` (private claim store)
- **Topics:** deduplication, alerting, real-time, noise-reduction · **Verified:** 2026-09-19

### `bitraq.notification-retry`

Put notification delivery behind a pluggable provider abstraction over three email vendors with cache-backed retry scheduling for failed sends, so a single provider outage delays delivery rather than losing it.

- **When:** 2025-12 to 2026-04 · **Role:** Sole author · **Strength:** 3/5
- **Evidence:** written report `projects/arbitrage-bitraq.md` (private claim store)
- **Topics:** resilience, retry, notifications, abstraction · **Verified:** 2026-09-19

### `bitraq.tiered-billing`

Built a five-tier subscription system with webhook handling, payment and invoice synchronisation, plan seeding kept idempotent against the payment provider, and a local webhook simulator for testing the integration without the vendor.

- **When:** 2025-10 to 2026-04 · **Role:** Sole author · **Strength:** 3/5
- **Evidence:** written report `projects/arbitrage-bitraq.md` (private claim store)
- **Topics:** billing, payments, subscriptions, testability · **Verified:** 2026-09-19

### `bitraq.totp-2fa`

Built the authentication foundation on day one and extended it with time-based one-time-password two-factor authentication including enrolment QR codes, third-party sign-in, and wallet encryption at rest under an authenticated encryption scheme.

- **When:** 2025-07 to 2026-02 · **Role:** Sole author · **Strength:** 3/5
- **Evidence:** written report `projects/arbitrage-bitraq.md` (private claim store)
- **Topics:** authentication, 2fa, encryption, security · **Verified:** 2026-09-19
