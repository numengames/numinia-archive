---
id: "MIS-101"
uid: ""
title: "The template complies with itself: numinia-nwos meets its own checklist"
status: todo
priority: "high"
weight: 3
model_planned: sonnet
budget_usd: 5.00
budget_minutes: 23
effort: "M"
guild: "Alchemists"
section: "Technology"
executor: "agent"
assigned_to: null
started: null
completed: null

type: mission
version: "1.2.8"
created: "2026-08-18T14:47:39Z"
created_source: "git:b91848e"
created_confidence: exact
updated: "2026-12-22T18:06:50+01:00"
author: "claude-opus-5"
owner: "oracle"
requested_by: "oracle"
tags: [engineering-standards, ci, documentation, numinia-nwos]
license: "CC0-1.0"

requires_owner_approval: false
human_approval_score: 5
parent_mission: null
sub_missions: []
depends_on: []
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->
# MIS-101 — The template complies with itself

> **Summary:** The repository that publishes the engineering standards is the
> least compliant of the three. This mission closes that gap.
> **Epistemic:** How much of a standard survives contact with the repo that
> wrote it.
> **Pragmatic:** The reference stops being an exception, and the presence
> check can run everywhere without a footnote.
> **Audience:** Oracle · Alchemists

---

## 1. Story

As an agent arriving at any repository in the ecosystem, I want the canonical
repository to be the best example of its own rules, so that "look at how
numinia-nwos does it" is advice and not a trap.

---

## 2. Scope

- The five missing files, written for this repo — not copied from the other
  two. A `CODE_OF_CONDUCT` in a governance repository is not the same
  document as in a marketing site.
- `TODO` collects the debt this repo already tracks in prose across
  `CLAUDE.md`, `GAPS.md` and mission bodies. It is a roadmap file (TRC-005), not
  a second gap map: `GAPS.md` stays strategic.
- The ARC-001 pipeline for `web/`: `type-check → lint → test → build`, added to
  the existing `ci.yml` beside the licence guard, with third-party actions
  already pinned (they are) and read-only tokens (they are).
- Whatever `lint` and `type-check` uncover is part of this mission. On
  `numengames-web` that was 74 lint errors and 31 type errors — two of which
  were real product bugs. Expect a similar harvest.

**Out of scope:** the design of the checks themselves (MIS-070 owns the
baseline), anything under PRI-005, and the token layer of `web/` — that is
MIS-102, which moves this site off its hand-written palette.

### Context (2026-08-18)

Audited today against §4 of `STD-005` (then `standards/STD-005-engineering-standards`):

| Required by §4 | `numinia-nwos` | `numengames-web` | `nwos-deploy` |
|---|---|---|---|
| `CLAUDE.md` | ✅ | ✅ | ✅ |
| `SECURITY.md` | ✅ | ✅ | ✅ |
| `CONTRIBUTING.md` | ✅ | ✅ | ✅ |
| `CODE_OF_CONDUCT` | ❌ | ✅ | ✅ |
| `TODO` (TRC-005) | ❌ | ✅ | ✅ |
| `.editorconfig` (DEV-003) | ❌ | ✅ | ✅ |
| `.env.example` (DEV-001) | ❌ | ✅ | ✅ |
| `dependabot.yml` (SEC-003) | ❌ | ✅ | ✅ |
| CODEOWNERS, templates | ✅ | ✅ | ✅ |
| Pipeline ARC-001 | ❌ | ✅ | ✅ |

Its own `CLAUDE.md` states it: *"No tests or lint yet (MIS-070)."* CI runs the
licence-frontmatter guard and the web build — two good checks, but not the
pipeline every other repo is now required to run.

`.env.example` deserves its own note: the repo genuinely has no environment
variables. DEV-001 asks for an exhaustive example file, and "there are none" is
an answer that has to be written down, not assumed — otherwise the next
contributor cannot tell "no variables" from "nobody documented them".

### Epistemic value

Whether the standard was written from this repo's practice or against it. The
five missing files answer that question by themselves.

### Pragmatic value

A new repository can be told "do what the canonical one does" without a list
of exceptions attached.

---

## 3. Acceptance criteria

```gherkin
Feature: the canonical repo passes its own checklist

  Scenario: The presence check runs green here too
    Given the §4 checklist of engineering-standards
    When it is evaluated against numinia-nwos
    Then every required file is present
    And the ones that do not apply say so in writing

  Scenario: The pipeline is the same one every repo runs
    Given a pull request against main
    When CI runs
    Then type-check, lint, test and build run in that order
    And the licence-frontmatter guard still runs beside them

  Scenario: A missing environment file is a statement, not a silence
    Given the repo needs no secrets to build or run
    When a contributor looks for .env.example
    Then they find it, and it says exactly that
```

- [ ] `CODE_OF_CONDUCT`, `TODO`, `.editorconfig`, `.env.example` and
      `.github/dependabot.yml` present and written for this repo
- [ ] `ci.yml` runs `type-check → lint → test → build` for `web/`
- [ ] Every error the new checks surface is fixed, or recorded in `TODO`
      with what would close it — never silenced
- [x] `CLAUDE.md` no longer says "no tests or lint yet" — rewritten 2026-09-02 from `ci.yml` (`MIS-135` row 4, #200)
- [ ] The presence job of the shared workflow passes here unmodified

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 3 «criterio de diseño», not sealed in a round.
- Why this card: five repository files and one CI pipeline with known
  shape; the judgement is in what the new checks surface.
- Process: Sonnet, about $5.00 (compared with MIS-255 (strict types and
  checks on every engine PR; weight 3, $5.00, 23 minutes budgeted); no
  measured cost).

**Time — how much work there is**
- 23 minutes.
- Like: MIS-255, a budgeted card, not a measured one.
- Biggest risk: the number of lint and type errors the new checks uncover.

Estimated on 2026-12-22 by one agent while documenting the card; not sealed
by the estimators.

---

## 5. What we learned

### Execution log

- 2026-08-18 — Opened from the standards review requested by the Oracle. The
  gap table above was produced by direct inspection, not from memory.
- 2026-09-02 — Criterion 4 met from outside: `CLAUDE.md` L21 rewritten to describe the ten-step CI and the three test files (`MIS-135` row 4, #200). The other three criteria stay open.

### Execution Reality

*(Fill when closing)*

> *"The ideal plans show the intention. The real plans show the knowledge."*

### Evidence, 2026-12-22

Met on the local branch `feat/mis-101-mould`, not part of this change: the five files, the blocking
`type-check → lint → test → build`, the surfaced errors, `CLAUDE.md`. They
count once merged; `.github/workflows/ci.yml` has to travel in the same
merge and needs an account with the `workflows` permission. Not met: the
shared workflow has no presence job to pass (`numengames/.github`, `017d1ce`).

---

## 6. Invoice

Not measured yet.
