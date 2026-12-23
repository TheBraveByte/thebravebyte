# Case studies

Each draft follows the same template, and each section is short. The links go to public evidence.
The "Claims" line under each draft points to the matching facts in [evidence/](evidence/README.md),
which hold the private evidence as well.

**Problem → my part → architecture → the decision and its trade-off → outcome → evidence**

When there is no verified metric, use a concrete outcome I can defend. "Shipped tested
upload helpers" beats a percentage I can't support.

---

## 1. What happens when an upload is interrupted? (Rixl Go SDK)

Lead with this one. The code and tests are public and attributable.

- **Problem.** The API hands back an upload URL, and sending the bytes to storage is a
  separate step. Without help, every SDK user had to write that second step themselves,
  including what to do when it fails halfway.
- **My part.** I added `Upload` for streams and `UploadFile` for files, then resumable
  uploads, with tests for the request body, size, content type, overrides and non-success
  responses.
- **Decision.** Put the repeatable mechanics into helpers without hiding the two-step flow.
  A file path supplies a default content type and the caller can still override it. The
  helpers use the SDK's configured HTTP client. Resumable transfers were added without
  changing the existing direct-upload path.
- **Outcome.** The Go client gained tested upload helpers for files and streams, and
  resumable uploads.
- **Evidence.** [Direct upload commit](https://github.com/rixlhq/rixl-go/commit/3430a21f9fe059ba88b5d51482978d00c8f658ee),
  [resumable uploads PR #37](https://github.com/rixlhq/rixl-go/pull/37),
  [author-filtered history](https://github.com/rixlhq/rixl-go/commits/main/?author=TheBraveByte).
- **Context, worded carefully.** The [OpenAPI repository](https://github.com/rixlhq/openapi)
  feeds eight language targets. Say I contributed to the SDK programme, not that I wrote
  eight SDKs, and don't call every client production-ready: the support matrix labels them
  differently.
- **Claims:** [`rixl.storage-rewrite`](evidence/rixl-ecosystem.md#rixlstorage-rewrite), [`rixl.openapi-sdk-fleet`](evidence/rixl-ecosystem.md#rixlopenapi-sdk-fleet).
- **Interaction.** This is where the optional "follow an upload" sequence lives (see
  [site-build.md §4](site-build.md#4-the-one-interaction)).

## 2. A video pipeline handoff that can't lose work (Rixl)

- **Problem.** The pipeline relied on periodic polling. A handoff could leave rendition
  rows in the database with no encode job attached, and one broad status made stalled
  work hard to diagnose.
- **My part.** Moved the pipeline to explicit jobs for preprocessing, encoding and
  packaging, on River and Postgres.
- **Decision.** Insert the rendition rows and their encode jobs in the same Postgres
  transaction, so the database can't record work that never reached the queue. The
  trade-off is putting application state and job orchestration on the same database.
  User-facing video status was separated from the per-rendition state used for retries.
- **Outcome.** That handoff is atomic, and failed or stalled renditions are modelled
  explicitly. Claim no throughput or incident figures.
- **Evidence.** [How I rebuilt Rixl's video pipeline with River, Postgres and transactions](https://ayaacodes.hashnode.dev/river-postgres-video-pipeline).
- **Claims:** [`rixl.river-pipeline`](evidence/rixl-ecosystem.md#rixlriver-pipeline), [`rixl.parallel-encoding`](evidence/rixl-ecosystem.md#rixlparallel-encoding), [`rixl.perceptual-encoding`](evidence/rixl-ecosystem.md#rixlperceptual-encoding).
- **Diagram.** Upload confirmed → preprocess → encode per rendition → package, with the
  transactional handoff highlighted. Redraw it at a high level. No internal screenshots.

## 3. One document model across formats (bloom-parser)

- **Problem.** PDFs, images, spreadsheets and tabular text arrive in different shapes, so
  everything downstream ends up with format-specific logic.
- **My part.** A Go ingestion service over gRPC and REST, with format adapters that
  normalize every input into one `Document` model.
- **Decision.** Keep input formats and OCR outside the core pipeline. OCR is optional
  (Tesseract), and asking for OCR without a backend returns a structured per-page error.
  Formats or OCR engines can change without touching the central flow.
- **Outcome.** An inspectable implementation with a documented API.
- **Evidence.** [TheBraveByte/bloom-parser](https://github.com/TheBraveByte/bloom-parser).
- **Before featuring.** Add one synthetic input and its JSON output, a short setup
  walkthrough, and a run of the build and tests. Don't present the vision-model refinement
  as a production AI deployment.

## 4. Eazyfit: trust in a tailoring marketplace (founder story)

- **Now.** I co-founded Eazyfit, a marketplace that connects customers in Nigeria with
  verified stylists and tailors. The problem is trust: how customers and stylists
  coordinate custom orders and payments without losing sight of either.
- **Once confirmed.** Pick one payment or order workflow. Explain when money can be
  released, how duplicate processing is prevented, and how the design balances customer
  protection against stylist payouts. Use a synthetic order example.
- **Hold.** Exact tenure, the award year and any grant figure (see
  [facts-to-confirm.md](facts-to-confirm.md)). No accuracy figure for the photo
  measurements.
- **Evidence.** [eazyfitfashion.com](https://www.eazyfitfashion.com/).
- **Claims:** [`eazyfit.two-stage-escrow`](evidence/eazyfit.md#eazyfittwo-stage-escrow), [`eazyfit.transactional-webhooks`](evidence/eazyfit.md#eazyfittransactional-webhooks), [`eazyfit.single-writer-money`](evidence/eazyfit.md#eazyfitsingle-writer-money). These are the payment workflow the draft says to pick once dates are settled.

## 5. Cross-service authorization (Rixl, needs approval)

The strongest architecture case, but the code is in private repositories. It goes on the
site only as a sanitized version Rixl has approved.

- **Decision to describe.** Separate policy storage and resolution from each service's own
  permission catalog and enforcement. The auth service resolves effective permissions
  without owning what each permission means.
- **Proposed wording.** "Designed and implemented a cross-service authorization model that
  separated policy resolution from service-owned permission enforcement."
- **Claims:** [`rixl.policy-authz`](evidence/rixl-ecosystem.md#rixlpolicy-authz), [`rixl.permbits-gen`](evidence/rixl-ecosystem.md#rixlpermbits-gen), [`rixl.grpcauth`](evidence/rixl-ecosystem.md#rixlgrpcauth).
- **Before publishing.** Get written approval. Use a high-level diagram with no internal
  names, routes or customer details.

---

## Writing to list beside the work

- [Earthly: building a mail API with Go concurrency](https://earthly.dev/blog/mail-server-API-goroutines-gmail/),
  with its companion repo [TheBraveByte/mail-app](https://github.com/TheBraveByte/mail-app).
- The engineering notes already in [`stories/`](../../stories/).

## Next case studies, backed by claims

Each of these already has a claim and a dated report behind it, so it can go on the site
as soon as it is written up.

| Case | Claims | Public proof |
|---|---|---|
| Busha: a support bot that knows when to stop | [`busha.busy-bot`](evidence/busha.md#bushabusy-bot), [`busha.no-vector-db`](evidence/busha.md#bushano-vector-db) | None, private repo. Describe at theme level |
| Busha: reading from a replica without reading stale data | [`busha.read-routing`](evidence/busha.md#busharead-routing) | None. Theme level only |
| Busha: a reference shop for the payments API | [`busha.snackbox`](evidence/busha.md#bushasnackbox) | [TheBraveByte/busha-snackbox](https://github.com/TheBraveByte/busha-snackbox) |
| Rixl: one refresh token, one use | [`rixl.token-atomicity`](evidence/rixl-ecosystem.md#rixltoken-atomicity), [`rixl.jti-blacklist`](evidence/rixl-ecosystem.md#rixljti-blacklist) | None, private repo |
| Rixl: the flush that ran on a cancelled context | [`rixl.shutdown-flush`](evidence/rixl-ecosystem.md#rixlshutdown-flush) | None, private repo |
| babit: proof of authority for agent actions | [independent-builds-2026.md](evidence/independent-builds-2026.md) | [TheBraveByte/babit](https://github.com/TheBraveByte/babit) |
| Scholnet: fixing a class of bug, not instances of it | [`scholnet.tenant-isolation-sweep`](evidence/scholnet.md#scholnettenant-isolation-sweep), [`scholnet.isolation-at-data-layer`](evidence/scholnet.md#scholnetisolation-at-data-layer) | None, private repo. Walkthrough on request |
| Alvo: a code that works exactly once | [`alvo.codes-once`](evidence/alvo.md#alvocodes-once), [`alvo.ledger-truth`](evidence/alvo.md#alvoledger-truth), [`alvo.lockers-as-devices`](evidence/alvo.md#alvolockers-as-devices) | None, private repo. Proposed claims: add to the claim store first |
| Almal, omonai, BiTraq | See each evidence file | Private repos. Walkthrough on request |

Billing and analytics at Rixl, 1go, Unified Campus, Paymax, NHIA, Volomn, SQE.io, the
studio's work and Linkr all stay in the timeline until a claim exists for them.
Studio concepts are labelled as concepts. Busha stays at the level the claims are written
at: no internal names, vendors, ticket identifiers or schemas.
