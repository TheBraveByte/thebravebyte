# Case studies

Public evidence only. Each draft follows the same template, and each section is short.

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

## 5. Cross-service authorization (Rixl, needs approval)

The strongest architecture case, but the code is in private repositories. It goes on the
site only as a sanitized version Rixl has approved.

- **Decision to describe.** Separate policy storage and resolution from each service's own
  permission catalog and enforcement. The auth service resolves effective permissions
  without owning what each permission means.
- **Proposed wording.** "Designed and implemented a cross-service authorization model that
  separated policy resolution from service-owned permission enforcement."
- **Before publishing.** Get written approval. Use a high-level diagram with no internal
  names, routes or customer details.

---

## Writing to list beside the work

- [Earthly: building a mail API with Go concurrency](https://earthly.dev/blog/mail-server-API-goroutines-gmail/),
  with its companion repo [TheBraveByte/mail-app](https://github.com/TheBraveByte/mail-app).
- The engineering notes already in [`stories/`](../../stories/).

## Not featured yet

Billing and analytics at Rixl, 1go, OmonAI, Unified Campus, Paymax, NHIA, Volomn, SQE.io,
the studio's work and Busha all stay in the timeline. None of them gets a case study until
one decision, my part in it and a shareable outcome are confirmed. Studio concepts are
labelled as concepts.
