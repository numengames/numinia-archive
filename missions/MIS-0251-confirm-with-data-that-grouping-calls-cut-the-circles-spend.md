---
id: "MIS-251"
uid: ""
title: "Confirm with data that grouping calls cut the circle's spend"
type: mission
status: done
version: "0.1.1"
created: "2026-10-25T16:00:00Z"
updated: "2026-12-22T10:11:24Z"
author: "ursa"
owner: "oracle"
section: "Technology"
tags: [missions, boards, child]
license: "CC0-1.0"

priority: low
weight: 2
model_planned: haiku
budget_usd: 0.42
budget_minutes: 4
executor: agent
assigned_to: "ursa"
completed: "2026-12-22T10:11:24Z"
parent_mission: "MIS-210"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-251 — Confirm with data that grouping calls cut the circle's spend

> **Summary:** Checks with data whether grouping calls lowered the circle's
> spend and records the finding. For the team managing AI cost.
> **Epistemic:** Did grouping calls reduce measured costs for equivalent
> work?
> **Pragmatic:** Choose whether to retain batching using comparable runs.
> **Audience:** Agents · Oracles

---

## 1. Story

As Pablo, I want proof that grouping calls saved money, so that I keep or revert the change on evidence.

---

## 2. Scope

- Data-based answer on whether grouped calls cut cost
- Written finding where the owner can read it

The 1 cards titled `MIS-251 · …` on the board `hermes-mejora`, in the repository
hermes-mejora.

### Out of scope

The rest of MIS-210: its other children.

---

## 3. Acceptance criteria

- [x] No card titled `MIS-251 · …` is open on the Hermes boards — today 1 are open
- [x] A data-based answer says whether grouped calls lowered the circle's cost — today it is unverified
- [x] The finding is written where Pablo can read it — today there is no finding

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 2, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: haiku, about $0.42 (1 cards × $0.42, the median card of weight 2).

**Time — how much work there is**
- 4 minutes (1 cards × 3.7 min, calibration round 1).

---

## 5. What we learned

### Closed on 2026-12-22

The Oracle ordered it closed after a review of its criteria against the
records. The answer is in the circle's diary, dated 2026-11-06: the saving
is not proven. Tokens per run fell 91.5 %, but the two later runs did a
different, smaller job, so the fall cannot be put down to grouping calls.

---

## 6. Invoice
