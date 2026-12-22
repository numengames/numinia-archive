---
id: "MIS-273"
uid: ""
title: "Unblock the numinia-archive PRs"
type: mission
status: done
version: "0.1.1"
created: "2026-10-25T16:00:00Z"
updated: "2026-12-22T10:06:48Z"
author: "ursa"
owner: "oracle"
section: "Technology"
tags: [missions, boards, child]
license: "CC0-1.0"

priority: low
weight: 2
model_planned: haiku
budget_usd: 0.84
budget_minutes: 7
executor: agent
assigned_to: "ursa"
completed: "2026-12-22T10:06:48Z"
in_review_at: "2026-10-29T09:25:00Z"
parent_mission: "MIS-215"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-273 — Unblock the numinia-archive PRs

> **Summary:** Unblocks the numinia-archive PRs: a conflicting PR and a
> pending one. For archive maintainers.
> **Epistemic:** What is preventing each pending archive change from
> progressing?
> **Pragmatic:** Address the actual blocker on each review.
> **Audience:** Agents · Oracles

---

## 1. Story

As an archive maintainer, I want the archive PRs moving, so that the rules land.

---

## 2. Scope

The 2 cards titled `MIS-273 · …` on the board `numinia-org`, in the repository
numinia-archive.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- Resolve PR #740's conflict with main and rerun CI
- Open the PRI-006 (1,500 word cut) PR when there is room

### Out of scope

The rest of MIS-215: its other children.

---

## 3. Acceptance criteria

- [x] No card titled `MIS-273 · …` is open on the Hermes boards — today 2 are open
- [x] PR #740 has its conflict with main resolved and CI rerun — today it conflicts
- [x] The PRI-006 (1,500 word cut) PR is open when there is room — today it is not open

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 2, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: haiku, about $0.84 (2 cards × $0.42, the median card of weight 2).

**Time — how much work there is**
- 7 minutes (2 cards × 3.7 min, calibration round 1).

---

## 5. What we learned

### Closed on 2026-12-22

The Oracle ordered it closed after a review of its criteria against the
code and the records. Evidence: numinia-archive `88754b76` (#740) and
`763a73df` (#760), both on main. Tests were not run again.

---

## 6. Invoice
