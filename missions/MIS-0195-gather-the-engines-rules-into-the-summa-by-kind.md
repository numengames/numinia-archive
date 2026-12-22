---
id: "MIS-195"
uid: ""
title: "Gather the engine's rules into the Summa by kind"
type: mission
status: in-progress
version: "0.1.2"
created: "2026-10-16T14:20:00Z"
updated: "2026-12-22T09:30:00Z"
author: "ursa"
owner: "oracle"
section: "Technology"
tags: [engine, principles, standards, procedures, vocabulary, summa]
license: "CC0-1.0"

priority: high
weight: 8
model_planned: sonnet
budget_usd: 20.00
budget_minutes: 120
effort: XL
executor: agent
assigned_to: "ursa"
completed: null

started: "2026-10-16T14:20:00Z"
context: "2026-10-16T14:30:00Z"
requires_owner_approval: true
paths: [principles/, standards/, procedures/, standards/STD-026-operative-vocabulary.md, standards/STD-050-what-an-agent-in-a-world-reads.md, procedures/PRO-037-placing-an-agent-in-a-3d-world.md]
related: ["ADR-073", "ADR-074", "ADR-075", "ADR-076", "ADR-077", "ADR-078", "ADR-068", "STD-012", "STD-024", "STD-026", "STD-031", "PRO-023"]
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-195 — Gather the engine's rules into the Summa by kind

> **Summary:** Moves the rules binding the engine's work from its repository
> into the Summa, filed by kind (principles, standards, procedures), with the
> engine's AGENTS.md citing them.
> **Epistemic:** Which of the engine's rules are principles, which are
> policies and which are procedures, and which existing document already
> carries each.
> **Pragmatic:** Anyone who works on the engine finds what binds them in the
> same series, mould and numbering as everything else.
> **Audience:** Agents · Oracles

---

## 1. Story

As an engine maintainer, I want the engine's binding rules held in the
Summa by kind, so that there is one source of truth.

---

## 2. Scope

The Oracle's ruling (chat, 2026-10-16): the Summa is the source of truth; each
engine rule goes to the series of its kind; Numinia Engine is a word of the
vocabulary, a product; and, once everything is defined, the engine gets a
book that is the set of those documents, built like every other book.

- **Routing by kind.** A rule that states why we hold a stance is a principle
  (`STD-031`). A rule that binds an actor and can be answered yes or no is a
  policy, in `standards/`. A numbered routine for a recurring task is a
  procedure. Before a new document, the existing one whose question already
  covers the rule is extended (`STD-012`, `STD-050`, `STD-034`, `STD-010`,
  `STD-015`, `PRO-016`, `PRO-037`).
- **Each rule names the engine in its scope line**, so the engine's book can
  find it; a rule that binds more than the engine does not mention it.
- **The vocabulary.** *Numinia Engine* (product) in `STD-026`.
- **Source of truth moves.** The engine repository's `AGENTS.md` keeps only
  what is about its code and cites a Summa document for each rule; it states
  none a second time (`ADR-068`).
- **What stays in the engine repository:** code, tests and what changes with
  every commit (backlog, diary, per-package READMEs). Measurements and the
  decisions already written (`ADR-073` to `ADR-078`) are cited, not copied.
- **Documents arrive draft** and move to force only by `PRO-023`; principles
  go to the Oracle in chat before their branch exists.

> **Scope and Acceptance criteria are written when the mission OPENS and are
> not edited afterwards.** What happened goes in Closure. (This text replaces
> the first draft of the mission, written the same day before the Oracle's
> ruling; nothing had been pushed.)

### Out of scope

The engine's book. It is a view over the documents (`web/src/lib/book.ts`:
chapters, parts, sections read from the files), so it is built after they are
defined, in a mission of its own. Rewriting the engine's code or tests;
deciding anything the Oracle has not (a finding that implies a decision
becomes a proposed `ADR`).

---

## 3. Acceptance criteria

- [ ] `STD-026` defines *Numinia Engine*. Today (base commit):
  `git grep -c "Numinia Engine" -- standards/STD-026-operative-vocabulary.md`
  returns nothing.
- [ ] Every rule of the engine's `AGENTS.md` that binds anyone is held by a
  `principles/`, `standards/` or `procedures/` document that names the engine
  in its scope line. Today: only `STD-050` and `PRO-037` do.
- [ ] The engine's `AGENTS.md` cites a Summa document for each such rule and
  states none a second time. Today: it states all of them.
- [ ] The study folder's findings that settle a rule are cited from the
  document they feed by repository and path. Today: the folder is in no
  repository.
- [ ] `npm run checks -- --rules` passes with the new documents.

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 8, not sealed by a round of estimators.
- Why this card: every binding rule has to be classified, matched to an
  existing document or written, across two repositories.
- Process: sonnet with an opus rescue, about $20.00.

**Time — how much work there is**
- 120 minutes.
- Like: MIS-266 (in progress; card 8, sonnet, $20.00, 120 min) and MIS-256
  (todo; card 5, sonnet, $6.25, 38 min), a narrower documentation card.
  These are budgets, not measured costs.
- Over 30 minutes: the template asks to split it into more missions.

Estimated on 2026-12-22 by one agent while documenting the card; not sealed
by the estimators.

---

## 5. What we learned

Nothing yet: the mission has not closed.

### Closure

*(Filled when the mission closes.)*

---

## 6. Invoice

Not measured yet.
