# AI and automation: evidence

Generated on 2026-12-22 from the engineering-contributions claim store. Each claim is one
fact, written for a CV, with the evidence it rests on. Claims are sorted by strength (5 is
strongest), which is how selection ranks them.

- **AI and automation:** Sole owner of all three repos. 182 author-attributed commits, 2025-11 to 2026-04. LLM agents.
  Gemini-vision browser-automation agent, programmatic-SEO engine with a pluggable LLM factory, Telegram signals bot with three payment rails.

## Claims (13)

### `ona.human-takeover`

Streamed the agent's live browser view to the operator over a WebSocket hub with buffered per-client channels and accepted inbound takeover messages, so a human can interrupt an autonomous run rather than watching it fail, with personally identifiable information redacted before any screenshot leaves the process.

- **When:** 2026-01 to 2026-02 · **Role:** Sole owner · **Strength:** 5/5
- **Evidence:** written report `projects/ai-automation.md` (private claim store)
- **Topics:** human-in-the-loop, llm-agents, realtime, privacy, oversight · **Verified:** 2026-09-19

### `ona.vision-agent`

Built a browser-automation agent that turns a government portal into a chat conversation: a multimodal model receives a screenshot and an instruction and returns exact pixel click coordinates with a confidence score under a strict no-markdown contract at low temperature for determinism, while a planner loop drives a real headless browser to completion.

- **When:** 2026-01 to 2026-02 · **Role:** Sole owner · **Strength:** 5/5
- **Evidence:** written report `projects/ai-automation.md` (private claim store); `TheBraveByte/ona` (private repo)
- **Topics:** llm-agents, computer-vision, automation, grounding, multimodal · **Verified:** 2026-09-19

### `pseo.cost-governance`

Priced a generation run from per-provider costs and estimated tokens per page before spending money on it, making cost a pre-flight check rather than a monthly surprise.

- **When:** 2026-04 · **Role:** Sole owner · **Strength:** 5/5
- **Evidence:** written report `projects/ai-automation.md` (private claim store); `TheBraveByte/pro-seo-engine` (private repo)
- **Topics:** cost-governance, llm-systems, estimation, operations · **Verified:** 2026-09-19

### `pseo.quality-gates`

Built a four-gate quality funnel covering data completeness, search demand, uniqueness against existing content and length, with the orchestrator re-prompting the model using the specific failure and a rotated angle until the gates pass: a closed-loop generate, evaluate and regenerate design rather than trusting a single output.

- **When:** 2026-04 · **Role:** Sole owner · **Strength:** 5/5 · **Figures:** gates 4, max_retries 2
- **Evidence:** written report `projects/ai-automation.md` (private claim store); `TheBraveByte/pro-seo-engine` (private repo)
- **Topics:** closed-loop, evaluation, quality-gates, llm-systems, feedback-control · **Verified:** 2026-09-19

### `forex.multi-rail`

Built three payment rails for one subscription product behind a common interface with a factory selecting the implementation at checkout, each rail carrying its own verification model while converging on one local state machine.

- **When:** 2025-11 · **Role:** Sole owner · **Strength:** 4/5 · **Figures:** rails 3
- **Evidence:** written report `projects/ai-automation.md` (private claim store); `TheBraveByte/forex-telegram-bot` (private repo)
- **Topics:** payments, strategy-pattern, abstraction, state-machines · **Verified:** 2026-09-19

### `forex.webhook-verification`

Verified inbound payment callbacks with a keyed hash compared in constant time and stored the raw webhook bytes for audit before acting on them, so a forged or replayed callback cannot activate a subscription and a disputed one can be reconstructed.

- **When:** 2025-11 · **Role:** Sole owner · **Strength:** 4/5
- **Evidence:** written report `projects/ai-automation.md` (private claim store)
- **Topics:** security, webhooks, hmac, audit, payments · **Verified:** 2026-09-19

### `ona.browser-pool`

Pooled reusable browser instances with busy and idle state, a bounded lifetime and explicit cleanup, to avoid cold starts without letting long-lived automation sessions leak resources.

- **When:** 2026-01 to 2026-02 · **Role:** Sole owner · **Strength:** 4/5 · **Figures:** max_lifetime_minutes 30
- **Evidence:** written report `projects/ai-automation.md` (private claim store)
- **Topics:** resource-pooling, bounded-work, performance, llm-agents · **Verified:** 2026-09-19

### `ona.queue-schema-versioning`

Put schema versioning on the queue boundary between the control plane and the agent, with a frozen message contract that validates its type and required fields and defaults unversioned messages to a legacy schema, so the two services can evolve independently.

- **When:** 2026-02 · **Role:** Sole owner · **Strength:** 4/5
- **Evidence:** written report `projects/ai-automation.md` (private claim store)
- **Topics:** contracts, versioning, integration, distributed-systems · **Verified:** 2026-09-19

### `pseo.company-abstraction`

Generalised the SEO engine behind a per-company configuration abstraction so one pipeline serves multiple target domains from swappable config modules, then deployed a stripped rixl-only variant separately where the abstraction was not needed, adding a search client whose per-run disable flag degrades a run rather than aborting it when a provider starts failing.

- **When:** 2026-04 · **Role:** Sole owner · **Strength:** 4/5
- **Evidence:** written report `projects/ai-automation.md` (private claim store); written report `projects/rixl-ecosystem.md` (private claim store); `TheBraveByte/pro-seo-engine` (private repo); `rixlhq/pseo-engine` (private repo)
- **Topics:** software-product-lines, variability-management, configuration, graceful-degradation, reuse · **Verified:** 2026-09-20

### `pseo.provider-factory`

Ran generation through a pluggable provider layer covering three model vendors, so the pipeline is not bound to one supplier's availability, pricing or terms.

- **When:** 2026-04 · **Role:** Sole owner · **Strength:** 4/5
- **Evidence:** written report `projects/ai-automation.md` (private claim store); `TheBraveByte/pro-seo-engine` (private repo)
- **Topics:** abstraction, llm-systems, vendor-independence · **Verified:** 2026-09-19

### `forex.rate-caching`

Cached exchange rates behind a validity check with a short lifetime, cutting third-party calls and absorbing upstream hiccups rather than failing a checkout when a rate provider stutters.

- **When:** 2025-11 · **Role:** Sole owner · **Strength:** 3/5 · **Figures:** cache_minutes 5
- **Evidence:** written report `projects/ai-automation.md` (private claim store)
- **Topics:** caching, resilience, rates · **Verified:** 2026-09-19

### `forex.schema-tolerance`

Introduced a flexible string type for the fields where a payment vendor returned inconsistent JSON types, a defensive parsing decision against a third-party contract I could not fix.

- **When:** 2025-11 · **Role:** Sole owner · **Strength:** 3/5
- **Evidence:** written report `projects/ai-automation.md` (private claim store)
- **Topics:** defensive-programming, integration, schema-drift · **Verified:** 2026-09-19

### `ona.vault-encryption`

Encrypted sensitive identity documents at rest under authenticated encryption with a fresh nonce per ciphertext, so the vault holding passports and identity papers is not readable from the database alone.

- **When:** 2026-01 to 2026-02 · **Role:** Sole owner · **Strength:** 3/5
- **Evidence:** written report `projects/ai-automation.md` (private claim store)
- **Topics:** encryption, privacy, security, data-protection · **Verified:** 2026-09-19
