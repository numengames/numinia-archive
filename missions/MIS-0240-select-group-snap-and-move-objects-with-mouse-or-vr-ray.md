---
id: "MIS-240"
uid: ""
title: "Select, group, snap and move objects with mouse or VR ray"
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

priority: high
weight: 8
model_planned: sonnet
budget_usd: 17.50
budget_minutes: 105
executor: agent
assigned_to: "ursa"
completed: "2026-12-22T10:06:48Z"
parent_mission: "MIS-204"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-240 — Select, group, snap and move objects with mouse or VR ray

> **Summary:** Improves the builder's selection and placement: ray selection
> in VR, group selection on PC, snapping and map editing. For world builders.
> **Epistemic:** Do selection, grouping and snapping agree across mouse and
> ray input?
> **Pragmatic:** Position a group of objects precisely on either device.
> **Audience:** Agents · Oracles

---

## 1. Story

As a world builder, I want selection, groups and snapping, so that I can arrange objects quickly on PC and in VR.

---

## 2. Scope

The 7 cards titled `MIS-240 · …` on the board `motor-vr`, in the repository
numinia-engine.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- VR controller ray selects and moves an object
- PC drag rectangle selects many; group rotates and scales as one
- Snap guide, two-block snap and one-step undo of three selected
- Edit the selected object from the map

### Out of scope

The rest of MIS-204: its other children.

---

## 3. Acceptance criteria

- [x] No card titled `MIS-240 · …` is open on the Hermes boards — today 7 are open
- [x] In VR the controller ray selects and moves an object, and on PC a drag rectangle selects many and the group rotates and scales as one — today VR cannot select and PC selects one at a time
- [x] A guide shows how close a piece is to snapping, two blocks snap and three selected undo in one step, and from the map I can edit the selected object — today there is no snap guide and no map edit

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 8, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $17.50 (7 cards × $2.50, the median card of weight 8). Opus rescues it if the review fails.

**Time — how much work there is**
- 105 minutes (7 cards × 15 min, calibration round 1).

---

## 5. What we learned

### Closed on 2026-12-22

The Oracle ordered it closed after a review of its criteria against the
code and the records. Evidence: numinia-engine `cd7079c5` (#248): selection
by ray, rectangle and group, snap guide and grouped undo. No headset
record. Tests were not run again.

---

## 6. Invoice
