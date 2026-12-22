# Rixl ecosystem: evidence

Generated on 2026-12-22 from the engineering-contributions claim store. Each claim is one
fact, written for a CV, with the evidence it rests on. Claims are sorted by strength (5 is
strongest), which is how selection ranks them.

- **Rixl ecosystem:** Co-lead, principal engineer, team of five. 6,802 author-attributed commits, 2025-05 to 2026-12. Real-time media SaaS.
  Cloud API for upload, transcode, package and adaptive delivery of video and image media, with multi-tenant orgs, Stripe billing, ClickHouse analytics, eight-language SDKs, an MCP server exposing the platform to AI agents, and an internal multi-agent service with signed identity and idempotent tool calls.

## Claims (24)

### `rixl.analytics-service`

Extracted analytics into its own ClickHouse-backed service with user-defined dashboards, org-scoped permissions, and per-query and batch work limits with deadlines so one expensive widget cannot take the service down.

- **When:** 2026-07 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 5/5
- **Evidence:** written report `engineering-profile/ENGINEERING_PROFILE.md` (private claim store); `rixlhq/analytics` (private repo)
- **Topics:** analytics, olap, clickhouse, reliability, multi-tenancy · **Verified:** 2026-09-19

### `rixl.grpc-migration`

Migrated the platform from REST to gRPC behind a grpc-gateway edge across four services, keeping REST as the public contract while the internals became typed RPC with auth enforced once at the edge.

- **When:** 2026-06 to 2026-08 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 5/5 · **Figures:** services 4
- **Evidence:** written report `engineering-profile/ENGINEERING_PROFILE.md` (private claim store); `rixlhq/gateway` (private repo)
- **Topics:** distributed-systems, api-design, rpc, authentication · **Verified:** 2026-09-19

### `rixl.grpcauth`

Wrote grpcauth in the shared go-common library, the identity layer every service authenticates through: JWT and API-key authenticators behind one interface, unary and stream interceptors, permission and org helpers, and verified-identity forwarding for service-to-service calls.

- **When:** 2026-07 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 5/5
- **Evidence:** written report `engineering-profile/ENGINEERING_PROFILE.md` (private claim store); `rixlhq/go-common` (private repo)
- **Topics:** authentication, authorization, distributed-systems, library-design · **Verified:** 2026-09-19

### `rixl.mcp-server`

Exposed the platform to AI agents over the Model Context Protocol, designed around consolidated domain tools rather than one tool per endpoint so the surface stays small enough for a model to reason about, with advertised server instructions, explicit reporting when a caller lacks write permission, and rate limiting attributed to a subject rather than a connection.

- **When:** 2026-06 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 5/5
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); `rixlhq/gateway` (private repo)
- **Topics:** llm-agents, mcp, api-design, interface-design, rate-limiting · **Verified:** 2026-09-19

### `rixl.openapi-sdk-fleet`

Generated a single OpenAPI 3.1 specification from the service protos and client SDKs in eight languages from that spec, with CI that fails the pull request when the checked-in spec goes stale.

- **When:** 2026-03 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 5/5 · **Figures:** languages 8, openapi_version 3.1
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); [rixlhq/openapi](https://github.com/rixlhq/openapi)
- **Topics:** api-design, code-generation, developer-experience, software-product-lines · **Verified:** 2026-09-19

### `rixl.perceptual-encoding`

Moved video encoding from correct to measured: libvmaf perceptual scoring with HDR probe metadata, and scored HDR-to-SDR recipe selection where candidate tone-mapping recipes are evaluated against the quality metric and the best-scoring one is chosen rather than a fixed recipe applied blindly.

- **When:** 2026-06 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 5/5
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); `rixlhq/media-video-processor` (private repo)
- **Topics:** video, perceptual-quality, measurement, decision-under-uncertainty, optimisation · **Verified:** 2026-09-19

### `rixl.policy-authz`

Rebuilt authorization from roles to a policy model, written as a design document before implementation: permissions are opaque namespaced strings that the identity service stores and validates only by shape, while each calling service owns its own permission catalogue and per-route enforcement.

- **When:** 2026-05 to 2026-06 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 5/5
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); `rixlhq/auth-api` (private repo)
- **Topics:** authorization, access-control, architecture, api-design · **Verified:** 2026-09-19

### `rixl.river-pipeline`

Built the media transcoding pipeline on a durable PostgreSQL-backed River job queue with an explicit job-state machine, atomic fetch-and-mark claiming to prevent double-processing under concurrent workers, stale-job reconciliation, and exponential-backoff rendition retries.

- **When:** 2026-03 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 5/5
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); `rixlhq/media-video-processor` (private repo)
- **Topics:** distributed-systems, job-queues, reliability, idempotency, concurrency · **Verified:** 2026-09-19

### `rixl.scale-role`

Co-led the platform as principal engineer in a small team across 27 repositories, contributing 5,445 author-attributed commits over sixteen months and owning the platform core, the gateway, analytics, the shared library and the entire multi-language SDK fleet.

- **When:** 2025-05 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 5/5 · **Figures:** commits 5445, repositories 27, months 16
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store)
- **Topics:** leadership, architecture, ownership · **Verified:** 2026-09-19

### `rixl.adaptive-streaming`

Built adaptive HLS and DASH delivery with a rendition ladder, master and media playlists carrying audio and subtitle variants, and asynchronous playlist regeneration after track uploads.

- **When:** 2025-06 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 4/5
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); `rixlhq/media-video-processor` (private repo)
- **Topics:** video, streaming, media-engineering, ffmpeg · **Verified:** 2026-09-19

### `rixl.billing-quotas`

Built the billing surface on Stripe hosted checkout with plan transitions, proration and billing-cycle anchoring, usage meters, and quota-enforcement middleware that turns plan tiers into hard runtime limits on media and project counts.

- **When:** 2025-09 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 4/5
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); `rixlhq/api` (private repo)
- **Topics:** payments, billing, stripe, multi-tenancy · **Verified:** 2026-09-19

### `rixl.export-streaming`

Fixed a gRPC unary message-size limit on large dashboard exports by writing the test that proved both the limit and the streamed fix before the fix itself, and made a timed-out export fail loudly rather than writing the error message into the downloaded file.

- **When:** 2026-07 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 4/5
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); `rixlhq/analytics` (private repo)
- **Topics:** testing, reliability, grpc, failure-modes · **Verified:** 2026-09-19

### `rixl.jti-blacklist`

Built near-real-time cross-service session invalidation on a token-identifier blacklist, with an RPC fallback so a service can consult the identity service when an identifier is not locally cached.

- **When:** 2026-05 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 4/5
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); `rixlhq/auth-api` (private repo)
- **Topics:** security, authentication, distributed-systems, caching · **Verified:** 2026-09-19

### `rixl.observability`

Wired OpenTelemetry traces, metrics and log export through the shared library so every consuming service inherits them, alongside a gRPC access-log interceptor, startup probes, and the build SHA stamped into the binary.

- **When:** 2026-06 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 4/5
- **Evidence:** written report `engineering-profile/ENGINEERING_PROFILE.md` (private claim store); `rixlhq/go-common` (private repo)
- **Topics:** observability, opentelemetry, operations, library-design · **Verified:** 2026-09-19

### `rixl.permbits-gen`

Wrote permbits-gen, a code generator that scans permission-seeding SQL migrations and emits stable bit-offset constants into two repositories, so permissions pack into a compact bitmask derived from one declarative source.

- **When:** 2026-05 to 2026-06 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 4/5
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); `rixlhq/auth-api` (private repo)
- **Topics:** code-generation, authorization, model-driven-engineering · **Verified:** 2026-09-19

### `rixl.shutdown-flush`

Fixed the graceful-shutdown defect where an analytics flush inherits the already-cancelled context and silently drops buffered data, replacing it with a bounded flush on a fresh context that reports its result.

- **When:** 2026-07 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 4/5
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); `rixlhq/go-common` (private repo)
- **Topics:** reliability, graceful-shutdown, failure-modes, observability · **Verified:** 2026-09-19

### `rixl.storage-rewrite`

Rewrote the upload path into one pipeline with a single persisted upload type, finalizers dispatched by context, storage webhooks routed through the gateway, idempotent finalization, and a reconciler that survives a delete race.

- **When:** 2026-08 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 4/5
- **Evidence:** written report `engineering-profile/ENGINEERING_PROFILE.md` (private claim store); `rixlhq/media-upload` (private repo)
- **Topics:** idempotency, reliability, storage, distributed-systems · **Verified:** 2026-09-19

### `rixl.surface-flattening`

Flattened the public HTTP API from project-nested URLs to a namespaced surface, deriving org and project from the auth context rather than the URL, which removed a class of insecure-direct-object-reference exposure and made the generated SDKs read naturally.

- **When:** 2026-05 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 4/5
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); `rixlhq/api` (private repo)
- **Topics:** api-design, security, secure-by-construction, developer-experience · **Verified:** 2026-09-19

### `rixl.token-atomicity`

Closed a refresh-token replay window by consuming tokens atomically with a single get-and-delete operation, adding the primitive to the shared library rather than to one call site.

- **When:** 2026-06 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 4/5
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); `rixlhq/auth-api` (private repo)
- **Topics:** security, authentication, atomicity, redis · **Verified:** 2026-09-19

### `rixl.cdn-cost-attribution`

Built per-project CDN delivery collection on a daily schedule, batched and rate-limited against the provider analytics API, so usage-based billing charges only for delivery the platform can actually attribute.

- **When:** 2026-07 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 3/5 · **Figures:** batch_size 50
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); `rixlhq/api` (private repo)
- **Topics:** billing, measurement, rate-limiting, operations · **Verified:** 2026-09-19

### `rixl.parallel-encoding`

Added parallel chunked encoding for long-form video to address encode wall-clock time, with a standalone entrypoint so encode decisions can be tested locally without a full pipeline run.

- **When:** 2026-07 to 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 3/5
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); `rixlhq/media-video-processor` (private repo)
- **Topics:** performance, parallelism, video, testability · **Verified:** 2026-09-19

### `rixl.passkeys`

Added WebAuthn passkey registration, login and management endpoints alongside the existing OTP and OAuth provider flows.

- **When:** 2026-05 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 3/5
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store); `rixlhq/auth-api` (private repo)
- **Topics:** security, authentication, webauthn · **Verified:** 2026-09-19

### `rixl.security-hardening`

Ran a hardening pass across every service in one sweep: required critical environment variables at boot, dropped insecure secret defaults, and made CDN configuration fail closed.

- **When:** 2026-07 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 3/5
- **Evidence:** written report `engineering-profile/ENGINEERING_PROFILE.md` (private claim store)
- **Topics:** security, configuration, fail-safe · **Verified:** 2026-09-19

### `rixl.private-storage`

Designing private media storage across the API, shared library, gateway and both media processors, held pending a decision between signed-URL delivery and a proxy.

- **When:** 2026-09 · **At:** Rixl · **Role:** Backend Engineer (Contract) · **Strength:** 2/5
- **Evidence:** written report `projects/rixl-ecosystem.md` (private claim store)
- **Topics:** storage, security, architecture · **Verified:** 2026-09-19
