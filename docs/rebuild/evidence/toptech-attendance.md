# TopTech attendance: evidence

Generated on 2026-12-22 from the engineering-contributions claim store. Each claim is one
fact, written for a CV, with the evidence it rests on. Claims are sorted by strength (5 is
strongest), which is how selection ranks them.

- **TopTech attendance:** Principal author, de facto lead, 94%. 173 author-attributed commits, 2025-07 to 2026-04. HR, health systems.
  Multi-tenant attendance and access-card backend with RBAC, a database-backed audit trail, location check-ins and biometric face verification.

## Claims (8)

### `toptech.biometric-fallback`

Treated biometric face comparison as an unreliable signal rather than an authority, consuming confidence scores against per-threshold maps in the attendance verification flow and degrading gracefully when the service is unavailable rather than blocking a check-in.

- **When:** 2025-11 to 2026-02 · **Role:** Principal author and de-facto lead · **Strength:** 5/5
- **Evidence:** written report `projects/toptech-attendance.md` (private claim store)
- **Topics:** decision-under-uncertainty, thresholds, biometrics, graceful-degradation, fail-safe · **Verified:** 2026-09-19

### `toptech.db-layer-audit`

Put audit logging in database triggers rather than application code, so a forgotten call or a direct administrative query still produces an audit row, with a typed action and resource model carrying before-and-after value diffs, a success flag and an error message rather than a log line.

- **When:** 2025-09 to 2026-04 · **Role:** Principal author and de-facto lead · **Strength:** 5/5
- **Evidence:** written report `projects/toptech-attendance.md` (private claim store)
- **Topics:** audit, triggers, defense-in-depth, change-data-capture, compliance · **Verified:** 2026-09-19

### `toptech.defense-in-depth-tenancy`

Built two-layer tenant isolation: composable role middleware with an organisation-scope check at the application edge, and PostgreSQL row-level security underneath, so a handler bug that forgets a scope check still cannot leak cross-tenant rows because the database itself refuses them.

- **When:** 2025-09 to 2026-04 · **Role:** Principal author and de-facto lead · **Strength:** 5/5
- **Evidence:** written report `projects/toptech-attendance.md` (private claim store)
- **Topics:** multi-tenancy, row-level-security, defense-in-depth, secure-by-construction, databases · **Verified:** 2026-09-19

### `toptech.scope`

Was principal author and architectural owner of a multi-tenant attendance and access-card platform, roughly 94% of commit volume over nine months, authoring every core subsystem including authentication, access control, audit, attendance, uploads and notifications.

- **When:** 2025-07 to 2026-04 · **Role:** Principal author and de-facto lead · **Strength:** 4/5 · **Figures:** commits 173, ownership_percent 94, months 9
- **Evidence:** written report `projects/toptech-attendance.md` (private claim store); `TheBraveByte/attendance_system` (private repo)
- **Topics:** multi-tenancy, architecture, ownership, hr-systems · **Verified:** 2026-09-19

### `toptech.session-context`

Propagated verified identity from the token into database session variables per request using transaction-local settings, so the row-level-security policies and the audit triggers both read the same authenticated context rather than trusting anything the handler passed down.

- **When:** 2025-09 to 2026-04 · **Role:** Principal author and de-facto lead · **Strength:** 4/5
- **Evidence:** written report `projects/toptech-attendance.md` (private claim store)
- **Topics:** security, context-propagation, databases, audit, identity · **Verified:** 2026-09-19

### `toptech.derived-fields`

Let the database own derived data, calculating session duration in a trigger on session end rather than in application code, so the derived field cannot drift from the rows it is derived from.

- **When:** 2025-10 to 2026-04 · **Role:** Principal author and de-facto lead · **Strength:** 3/5
- **Evidence:** written report `projects/toptech-attendance.md` (private claim store)
- **Topics:** databases, derived-data, triggers, correctness · **Verified:** 2026-09-19

### `toptech.server-kernel`

Built the server as a functional-options kernel with a baseline middleware stack covering cross-origin policy, panic recovery, request identifiers, a request-size cap, structured logging and explicit read, write and keep-alive timeouts, so a new service inherits the safe defaults rather than restating them.

- **When:** 2025-08 to 2026-04 · **Role:** Principal author and de-facto lead · **Strength:** 3/5
- **Evidence:** written report `projects/toptech-attendance.md` (private claim store)
- **Topics:** library-design, defaults, middleware, operations · **Verified:** 2026-09-19

### `toptech.targeted-indexes`

Designed the read paths around 30-plus targeted indexes including composites for per-organisation audit pagination and a uniqueness constraint enforcing one check-in per user per day at the database rather than in application logic.

- **When:** 2025-10 to 2026-04 · **Role:** Principal author and de-facto lead · **Strength:** 3/5
- **Evidence:** written report `projects/toptech-attendance.md` (private claim store)
- **Topics:** databases, indexing, constraints, performance · **Verified:** 2026-09-19
