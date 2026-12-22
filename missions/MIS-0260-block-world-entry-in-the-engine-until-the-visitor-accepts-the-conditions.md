---
id: "MIS-260"
uid: ""
title: "Block world entry in the engine until the visitor accepts the conditions"
type: mission
status: done
version: "0.1.1"
created: "2026-10-25T16:00:00Z"
updated: "2026-12-22T10:11:24Z"
in_review_at: "2026-10-27T03:30:00Z"
author: "ursa"
owner: "oracle"
section: "Legal and compliance"
tags: [missions, boards, child]
license: "CC0-1.0"

priority: high
weight: 8
model_planned: sonnet
budget_usd: 10.00
budget_minutes: 60
executor: agent
assigned_to: "ursa"
completed: "2026-12-22T10:11:24Z"
parent_mission: "MIS-213"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-260 — Block world entry in the engine until the visitor accepts the conditions

> **Summary:** Blocks world entry in the engine until the visitor accepts the
> required conditions. For visitors and world owners.
> **Epistemic:** What does a visitor see before accepting a world’s current
> conditions?
> **Pragmatic:** Review and accept the applicable terms before entry.
> **Audience:** Agents · Oracles

---

## 1. Story

As a world owner, I want visitors to accept my conditions, so that nobody enters without agreeing.

---

## 2. Scope

The 4 cards titled `MIS-260 · …` on the board `motor-vr`, in the repository
numinia-engine.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- World loads conditions from its folder
- Server refuses entry until required conditions are accepted
- Entry bubble to read and accept on PC and mobile, showing only what
  changed afterwards

### Out of scope

The rest of MIS-213: its other children.

---

## 3. Acceptance criteria

- [x] No card titled `MIS-260 · …` is open on the Hermes boards — today 4 are open
- [x] The world loads conditions from its folder and the server refuses entry until required ones are accepted — today any visitor enters freely
- [x] The entry bubble lets people read and accept on PC and mobile and reappears showing only what changed — today there is no bubble

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 8, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $10.00 (4 cards × $2.50, the median card of weight 8). Opus rescues it if the review fails.

**Time — how much work there is**
- 60 minutes (4 cards × 15 min, calibration round 1).

---

## 5. What we learned

### Closed on 2026-12-22

The Oracle ordered it closed after a review of its criteria against the
code. Evidence: numinia-engine `b5ba35f8` (#190), the gate, the bubble on
PC, phone and headset, and new versions that show only what changed. Tests
were not run again and it was not tried on a real phone for this closure.

---

## 6. Invoice
