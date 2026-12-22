# babit, de-zenith, jab: evidence

Generated on 2026-12-22 from the engineering-contributions claim store. Each claim is one
fact, written for a CV, with the evidence it rests on. Claims are sorted by strength (5 is
strongest), which is how selection ranks them.

- **babit:** Sole author. 221 author-attributed commits, 2026-09 to 2026-09. Agent accountability.
  Cryptographic proof of authority for autonomous agent actions: signed delegation, captured session, notarized append-only ledger, server-independent receipt.
- **de-zenith:** Sole author. 137 author-attributed commits, 2026-09 to 2026-09. Membership platform.
  gRPC and grpc-gateway backend, React public site, member portal and admin app for a Lagos members' club, with infrastructure as code.
- **jab:** Sole author. 51 author-attributed commits, 2026-09 to 2026-09. LLM agent.
  Job-application agent that verifies its own rendered output, vetoes unsuitable targets and bounds what the model can reach.

## Claims (8)

### `babit.explicit-authority`

Modelled agent authority as an explicit, enumerable and signed capability grant rather than ambient permission, so what an agent was allowed to do is a checkable artifact rather than an assumption about its configuration at the time.

- **When:** 2026-09 · **Role:** Sole author · **Strength:** 5/5
- **Evidence:** written report `projects/independent-builds-2026.md` (private claim store)
- **Topics:** capabilities, authorization, agent-safety, access-control · **Verified:** 2026-09-19

### `babit.problem`

Built a primitive for a problem that is not yet well served: as autonomous agents take consequential actions there is no standard way to prove afterwards what an agent did and whether it was authorised, so the system records the action, binds it to the signed delegation that permitted it, and produces a portable receipt.

- **When:** 2026-09 · **Role:** Sole author · **Strength:** 5/5 · **Figures:** commits 221
- **Evidence:** written report `projects/independent-builds-2026.md` (private claim store); [TheBraveByte/babit](https://github.com/TheBraveByte/babit)
- **Topics:** agent-accountability, provenance, cryptography, llm-agents, auditability · **Verified:** 2026-09-19

### `babit.server-independent-receipt`

Made the output a receipt anyone can verify without trusting or contacting the issuing server, notarising captured actions into an append-only ledger with Merkle linkage and an external anchor, on the reasoning that an audit log you must request from the audited party is not evidence.

- **When:** 2026-09 · **Role:** Sole author · **Strength:** 5/5
- **Evidence:** written report `projects/independent-builds-2026.md` (private claim store)
- **Topics:** verifiability, cryptography, merkle, trust, audit · **Verified:** 2026-09-19

### `jab.refusal`

Gave the agent permission to refuse, with deal-breaker vetoes letting the scoring stage reject an opportunity outright rather than producing a low-quality application for it, the same abstention pattern applied in three other systems in the portfolio.

- **When:** 2026-09 · **Role:** Sole author · **Strength:** 5/5
- **Evidence:** written report `projects/independent-builds-2026.md` (private claim store)
- **Topics:** abstention, llm-agents, decision-under-uncertainty, quality · **Verified:** 2026-09-19

### `jab.verification-loop`

Built an agent that checks its own output against reality rather than trusting it: the document renderer re-renders the result and measures it, iterating until it meets length and formatting constraints, which is what separates a closed loop from a prompt wrapper.

- **When:** 2026-09 · **Role:** Sole author · **Strength:** 5/5
- **Evidence:** written report `projects/independent-builds-2026.md` (private claim store); `TheBraveByte/jab` (private repo)
- **Topics:** closed-loop, verification, llm-agents, feedback-control, evaluation · **Verified:** 2026-09-19

### `babit.tenancy-with-tests`

Retrofitted multi-tenant access control as a deliberate sweep across capture, delegation and notarisation, wiring authentication through the RPC and replay paths and migrating the test suites alongside the invariant rather than after it.

- **When:** 2026-09 · **Role:** Sole author · **Strength:** 4/5
- **Evidence:** written report `projects/independent-builds-2026.md` (private claim store)
- **Topics:** multi-tenancy, access-control, testing, systematic-review · **Verified:** 2026-09-19

### `dezenith.template-velocity`

Instantiated a complete three-audience platform, public site, member portal and administrative application, over a contract-first gRPC backend with infrastructure as code, reaching deployable state in three days with 51 of 72 commits being features and very little corrective churn, because the load-bearing decisions had already been made and validated elsewhere.

- **When:** 2026-09 · **Role:** Sole author · **Strength:** 4/5 · **Figures:** commits 72, feat_commits 51, days 3
- **Evidence:** written report `projects/independent-builds-2026.md` (private claim store); `TheBraveByte/de-zenith` (private repo)
- **Topics:** velocity, conventions, reuse, architecture · **Verified:** 2026-09-19

### `jab.bounded-reach`

Treated the agent's network reach as a security boundary rather than a fetch helper, adding server-side request-forgery checks on targets, because an agent that fetches attacker-influenced URLs is itself the vulnerability.

- **When:** 2026-09 · **Role:** Sole author · **Strength:** 4/5
- **Evidence:** written report `projects/independent-builds-2026.md` (private claim store)
- **Topics:** security, ssrf, agent-safety, sandboxing · **Verified:** 2026-09-19
