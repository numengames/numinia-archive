---
id: "MIS-267"
uid: ""
title: "Publish and pin engine releases for the fleet from the Worlds Room"
type: mission
status: todo
version: "0.1.1"
created: "2026-10-25T16:00:00Z"
updated: "2026-12-22T11:22:12+01:00"
author: "ursa"
owner: "oracle"
section: "Products and services"
tags: [missions, boards, child]
license: "CC0-1.0"

priority: medium
weight: 5
model_planned: sonnet
budget_usd: 5.00
budget_minutes: 30
executor: agent
assigned_to: "ursa"
completed: null
parent_mission: "MIS-214"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-267 — Publish and pin engine releases for the fleet from the Worlds Room

> **Summary:** Lets the Worlds Room publish and pin engine releases for the
> whole fleet. For fleet operators.
> **Epistemic:** Which release is intended for each machine, and which one is
> actually running?
> **Pragmatic:** Identify machines awaiting a release or intentionally pinned
> elsewhere.
> **Audience:** Agents · Oracles

---

## 1. Story

As a fleet operator, I want to publish and pin a release from the Worlds Room, so that worlds run the version I choose.

---

## 2. Scope

- «Publish» button fixing the engine release for the fleet and stragglers
- Pin and «Pin to another version» show the gate's new fields
- Till stores the signed FleetRelease and serves it publicly
- House filter says «community», not «organisation»

The 4 cards titled `MIS-267 · …` on the board `numinia-com`, in the repository
numinia-web.

### Out of scope

The rest of MIS-214: its other children.

---

## 3. Acceptance criteria

- [ ] No card titled `MIS-267 · …` is open on the Hermes boards — today 4 are open
- [ ] A «Publish» button fixes the engine release for the whole fleet and stragglers, pin and «Pin to another version» show the gate's new fields — today there is no button and the fields are missing
- [ ] The till stores the signed FleetRelease and serves it publicly, and the house filter says «community» not «organisation» — today the record is not stored and the filter says organisation

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 5, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $5.00 (4 cards × $1.25, the median card of weight 5).

**Time — how much work there is**
- 30 minutes (4 cards × 7.5 min, calibration round 1).

---

## 5. What we learned

---

## 6. Invoice
