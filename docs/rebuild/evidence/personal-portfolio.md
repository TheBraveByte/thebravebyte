# Personal portfolio and foundations: evidence

Generated on 2026-12-22 from the engineering-contributions claim store. Each claim is one
fact, written for a CV, with the evidence it rests on. Claims are sorted by strength (5 is
strongest), which is how selection ranks them.

- **Personal portfolio and foundations:** Sole owner of all five repos. 277 author-attributed commits, 2024-08 to 2026-08. Vision, web, foundations.
  cv-mes measurement monorepo, thebravebyte CMS, q-art hexagonal image API, braveclaw static site: the maturity trajectory.

## Claims (7)

### `cvmes.confidence-scoring`

Scored confidence per individual measurement rather than per request, so downstream consumers can tell which specific dimensions to trust, treating uncertainty as a first-class output of the system rather than a property of the call.

- **When:** 2026-04 to 2026-08 · **Role:** Sole owner · **Strength:** 5/5
- **Evidence:** written report `projects/personal-portfolio.md` (private claim store)
- **Topics:** uncertainty, confidence, interpretability, measurement, trustworthy-ai · **Verified:** 2026-09-19

### `cvmes.evaluation-harness`

Built an evaluation harness computing error metrics against reference data, so changes to the measurement pipeline are assessed empirically rather than by inspection, which is what separates a research artifact from a demonstration.

- **When:** 2026-04 to 2026-08 · **Role:** Sole owner · **Strength:** 5/5
- **Evidence:** written report `projects/personal-portfolio.md` (private claim store)
- **Topics:** evaluation, metrics, empirical, research-methods, benchmarking · **Verified:** 2026-09-19

### `cvmes.pipeline`

Built a standalone body-measurement research engine of 117 Python source files taking photographs to calibrated measurements, with four interchangeable calibration strategies including a population-average statistical fallback, two families of measurement extractor, and protocol-driven adapters so 3D reconstruction backends are swappable.

- **When:** 2026-04 to 2026-08 · **Role:** Sole owner · **Strength:** 5/5 · **Figures:** python_files 117, calibration_strategies 4
- **Evidence:** written report `projects/personal-portfolio.md` (private claim store)
- **Topics:** computer-vision, anthropometry, research-engineering, protocols, calibration · **Verified:** 2026-09-19

### `cvmes.iso-standards`

Grounded the domain layer in the published garment-measurement standard rather than inventing a sizing scheme, so the output is interoperable with how the tailoring industry already works.

- **When:** 2026-04 to 2026-08 · **Role:** Sole owner · **Strength:** 4/5
- **Evidence:** written report `projects/personal-portfolio.md` (private claim store)
- **Topics:** standards, interoperability, domain-modelling · **Verified:** 2026-09-19

### `cvmes.model-caching`

Cached pipeline model weights across requests to avoid reloading hundreds of megabytes per call, and health-gated the container so dependents only start once the service is genuinely ready.

- **When:** 2026-04 to 2026-08 · **Role:** Sole owner · **Strength:** 3/5
- **Evidence:** written report `projects/personal-portfolio.md` (private claim store)
- **Topics:** performance, ml-systems, caching, operations · **Verified:** 2026-09-19

### `qart.hexagonal-experiment`

Used a small image-generation service as a deliberate architecture experiment in ports and adapters, refactoring a working system from a non-hexagonal design rather than starting clean, which is the harder and more instructive direction.

- **When:** 2025-12 · **Role:** Sole owner · **Strength:** 3/5
- **Evidence:** written report `projects/personal-portfolio.md` (private claim store); `TheBraveByte/q-art` (private repo)
- **Topics:** hexagonal, refactoring, architecture, learning · **Verified:** 2026-09-19

### `thebravebyte.cms`

Built and maintained a personal portfolio and blog content-management system over two years, the longest-running project in the portfolio and the one that tracks my own change in conventions over time.

- **When:** 2024-08 to 2026-08 · **Role:** Sole owner · **Strength:** 2/5
- **Evidence:** written report `projects/personal-portfolio.md` (private claim store); [TheBraveByte/thebravebyte](https://github.com/TheBraveByte/thebravebyte)
- **Topics:** web, cms, longevity · **Verified:** 2026-09-19
