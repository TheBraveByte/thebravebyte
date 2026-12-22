# Lura and lura-ai: evidence

Generated on 2026-12-22 from the engineering-contributions claim store. Each claim is one
fact, written for a CV, with the evidence it rests on. Claims are sorted by strength (5 is
strongest), which is how selection ranks them.

- **Lura and lura-ai:** Sole, principal engineer of both repos. 119 author-attributed commits, 2026-01 to 2026-03. Commerce, AI.
  Nuxt merchant dashboard paired with a stateless hexagonal Go multimodal AI gateway matching messages to a catalogue.

## Claims (7)

### `lura.abstention`

Tuned the match threshold toward precision so that below it the service returns alternatives and lets the model ask a clarifying question rather than asserting a wrong match, choosing not to lie to a buyer over maximising apparent recall.

- **When:** 2026-02 to 2026-03 · **Role:** Sole engineer · **Strength:** 5/5 · **Figures:** match_threshold 0.35
- **Evidence:** written report `projects/lura.md` (private claim store)
- **Topics:** abstention, thresholds, decision-under-uncertainty, trustworthy-ai, precision-recall · **Verified:** 2026-09-19

### `lura.capability-degradation`

Gated every port behind a capability check so partial outages of the model provider degrade specific modalities rather than taking the service down, with a lexical matcher and templated replies as the always-available floor.

- **When:** 2026-02 to 2026-03 · **Role:** Sole engineer · **Strength:** 5/5
- **Evidence:** written report `projects/lura.md` (private claim store)
- **Topics:** graceful-degradation, resilience, capability-negotiation, fail-safe, ml-systems · **Verified:** 2026-09-19

### `lura.hexagonal-gateway`

Built a stateless multimodal AI gateway as a textbook ports-and-adapters service, where the application core depends only on eight interfaces and every external client is an injectable adapter wired once at startup, so swapping a model provider is a one-adapter change.

- **When:** 2026-01 to 2026-03 · **Role:** Sole engineer · **Strength:** 5/5 · **Figures:** ports 8
- **Evidence:** written report `projects/lura.md` (private claim store); `TheBraveByte/lura-ai` (private repo)
- **Topics:** hexagonal, architecture, testability, abstraction, ml-systems · **Verified:** 2026-09-19

### `lura.bounded-resources`

Bounded every external call with an explicit timeout, capped image candidate labels to limit payload and inference cost, and paginated the catalogue fetch, so a slow inference call cannot hang a request indefinitely.

- **When:** 2026-02 to 2026-03 · **Role:** Sole engineer · **Strength:** 4/5 · **Figures:** timeout_seconds 20, max_labels 64
- **Evidence:** written report `projects/lura.md` (private claim store)
- **Topics:** bounded-work, timeouts, cost-control, resource-awareness · **Verified:** 2026-09-19

### `lura.multimodal-routing`

Routed text, image and voice through one analyze endpoint with text going straight to matching because it is cheaper and faster, voice through speech-to-text first and images through an embedding model, keeping the language model as the expensive fallback rather than the default path.

- **When:** 2026-02 to 2026-03 · **Role:** Sole engineer · **Strength:** 4/5
- **Evidence:** written report `projects/lura.md` (private claim store)
- **Topics:** multimodal, cost-awareness, routing, llm-systems · **Verified:** 2026-09-19

### `lura.dashboard`

Built the merchant dashboard as a server-rendered application with a single request factory centralising token injection and error handling, domain-scoped data composables typed against a shared API contract, a typed error hierarchy and a global route guard.

- **When:** 2026-01 to 2026-03 · **Role:** Sole engineer · **Strength:** 3/5
- **Evidence:** written report `projects/lura.md` (private claim store); `TheBraveByte/lura` (private repo)
- **Topics:** frontend, typescript, architecture, api-design · **Verified:** 2026-09-19

### `lura.defensive-decoding`

Made the catalogue client tolerant of a loosely-typed upstream, coercing string prices and nullable availability flags through explicit conversion rather than failing on schema drift from a service I did not control.

- **When:** 2026-02 to 2026-03 · **Role:** Sole engineer · **Strength:** 3/5
- **Evidence:** written report `projects/lura.md` (private claim store)
- **Topics:** defensive-programming, integration, schema-drift, resilience · **Verified:** 2026-09-19
