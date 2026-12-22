---
id: "MIS-233"
uid: ""
title: "Measure how many people a server holds and what each frame costs"
type: mission
status: todo
version: "0.1.1"
created: "2026-10-25T16:00:00Z"
updated: "2026-12-22T11:22:12+01:00"
author: "ursa"
owner: "oracle"
section: "Technology"
tags: [missions, boards, child]
license: "CC0-1.0"

priority: medium
weight: 5
model_planned: sonnet
budget_usd: 7.50
budget_minutes: 45
executor: agent
assigned_to: "ursa"
completed: null
parent_mission: "MIS-202"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-233 — Measure how many people a server holds and what each frame costs

> **Summary:** Measures how many people one server instance holds and what
> each frame costs, replacing estimates with numbers. For engine maintainers
> sizing servers.
> **Epistemic:** How does the cost of a frame change as more people join?
> **Pragmatic:** Estimate a sustainable group size for a world.
> **Audience:** Agents · Oracles

---

## 1. Story

As an operator, I want measured server and frame costs, so that I can size worlds with evidence.

---

## 2. Scope

- Measure people per instance and CPU/RAM on the swarm.sh ladder and
  locally
- Measure frame cost of the scene walk, disconnects, background mobile
  input and avatar LOD
- Measure the cost of state.set in combat

The 6 cards titled `MIS-233 · …` on the board `motor-vr`, in the repository
numinia-engine.

### Out of scope

The rest of MIS-202: its other children.

---

## 3. Acceptance criteria

- [ ] No card titled `MIS-233 · …` is open on the Hermes boards — today 6 are open
- [ ] People per instance and CPU/RAM are measured on the swarm.sh ladder and on Hyperfy locally — today only estimates exist
- [ ] Frame cost of the scene walk, ungraceful disconnects, background mobile INPUT, avatar-LOD fps with limited CPU/GPU, and the cost of state.set in combat are measured — today unmeasured

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 5, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $7.50 (6 cards × $1.25, the median card of weight 5).

**Time — how much work there is**
- 45 minutes (6 cards × 7.5 min, calibration round 1).

---

## 5. What we learned

---

## 6. Invoice
