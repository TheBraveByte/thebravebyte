# Positioning

## 1. Headline

**Backend & Platform Engineer | System Design, Go & Production Reliability**

Use it on LinkedIn and as the basis for the GitHub bio and the site title. It says what
recruiters search for (backend, platform, Go), what sets the work apart (system design,
reliability), and it claims nothing the evidence can't support.

Alternatives, if the first ever feels wrong:

- Backend & Platform Engineer | Go, APIs & Production Systems | Exploring AI Reliability.
  Use this only once the AI reliability experiment is published.
- Backend & Platform Engineer | Systems that stay correct when things fail

Leave "Software Architect" out of job-title fields unless it was a formal title. Use
"designed and implemented" in the case studies, where the work earns it.

## 2. Hero copy for the home page

> **I build the systems behind uploads, payments and APIs, and I design them for the
> moment things stop going to plan.**
>
> I'm Yusuf Akinleye, a backend and platform engineer working mostly in Go. My work spans
> media infrastructure, payments, identity and developer tooling.
>
> Selected work · Résumé · Get in touch

This keeps the through-line already in [DESIGN.md](../DESIGN.md) ("I design them for the
moment things stop going to plan") and adds the domains. The first featured case study
starts right below it, with no animation in front of the work.

## 3. One identity everywhere

| Item | Decision |
|---|---|
| Name people search for | Yusuf Akinleye. The full name with Abidemi goes on formal documents only |
| Developer handle | TheBraveByte, unchanged |
| Personal site | One canonical domain (see [site-build.md §1](site-build.md#1-fix-the-domain-first)) |
| Studio | Kept separate. The personal site shows how I engineer, and the studio site shows what clients can hire the studio for. They link to each other once, quietly. Confirm the studio's current name first |
| Location and availability | Settle once in [facts-to-confirm.md](facts-to-confirm.md), then copy the same words to every surface |

## 4. The AI angle: something people can inspect

Don't chase AI with a headline word. Publish **one small, reproducible AI reliability
experiment**, and leave the chat interface out of it.

Suggested: extend bloom-parser, or use a standalone document workflow. Compare a
deterministic baseline with a model-assisted step on public or synthetic documents. Show
where the model helps, where it fails, what is validated before its output is accepted,
and what happens when it times out or returns something unusable. Publish the test set,
the method, the results and the limits. A negative result is still useful if it is
reported honestly.

That is the bridge from backend reliability to AI work. It builds on what is already true
(idempotency, retries, verification, deciding what to do when a system isn't sure), and
it gives the "Exploring AI Reliability" headline something concrete behind it.

## 5. Visual direction

Keep the existing system in [DESIGN.md](../DESIGN.md): ink on paper-white, one signal
orange, Inter and Roboto Mono, the Y-as-a-fork mark. It already matches the brief:
minimal, typographic, restrained. What's missing isn't style. It's evidence on the page.

- Use real code excerpts and simplified system diagrams, not stock illustrations or 3D.
- Use a real, recent photograph, the same one everywhere, with neutral light and a plain
  background.
- LinkedIn banner: the mark, the name, and one line from the hero, on paper-white.
