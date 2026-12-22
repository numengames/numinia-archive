---
id: "MIS-220"
uid: ""
title: "Move the way you like in VR: gaze, controller, sideways, jump and teleport"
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

priority: medium
weight: 5
model_planned: sonnet
budget_usd: 3.75
budget_minutes: 22
executor: agent
assigned_to: "ursa"
completed: "2026-12-22T10:06:48Z"
parent_mission: "MIS-200"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-220 — Move the way you like in VR: gaze, controller, sideways, jump and teleport

> **Summary:** Players choose how to move in VR: by gaze, controller or
> sideways, with a hand-shake jump and a test teleport.
> **Epistemic:** Which movement settings and hand gestures work for this
> visitor?
> **Pragmatic:** Select a comfortable way to move and jump in VR.
> **Audience:** Agents · Oracles

---

## 1. Story

As a VR visitor, I want to choose how the stick and my hands move me, so that moving feels comfortable to me.

---

## 2. Scope

The 3 cards titled `MIS-220 · …` on the board `motor-vr`, in the repository
numinia-engine.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- Setting to move by gaze, controller or sideways
- Jump by shaking both hands upward
- Teleport to a spot picked on the map, for testing

### Out of scope

The rest of MIS-200: its other children.

---

## 3. Acceptance criteria

- [x] No card titled `MIS-220 · …` is open on the Hermes boards — today 3 are open
- [x] A setting makes the stick move me by gaze, by controller or sideways, and shaking both hands upward makes me jump — today only one fixed way exists and there is no hand jump
- [x] Picking a spot on the map teleports me there for testing — today the test teleport is not available

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 5, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $3.75 (3 cards × $1.25, the median card of weight 5).

**Time — how much work there is**
- 22 minutes (3 cards × 7.5 min, calibration round 1).

---

## 5. What we learned

### Closed on 2026-12-22

The Oracle ordered it closed after a review of its criteria against the
code and the records. Evidence: numinia-engine `cd7079c5` (#248) and the
settings, hand-jump and teleport code on main. The hand jump has no headset
record. Tests were not run again.

---

## 6. Invoice
