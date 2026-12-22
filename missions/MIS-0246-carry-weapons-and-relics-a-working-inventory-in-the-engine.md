---
id: "MIS-246"
uid: ""
title: "Carry weapons and relics: a working inventory in the engine"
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

priority: high
weight: 5
model_planned: sonnet
budget_usd: 6.25
budget_minutes: 38
executor: agent
assigned_to: "ursa"
completed: "2026-12-22T10:11:24Z"
parent_mission: "MIS-206"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-246 — Carry weapons and relics: a working inventory in the engine

> **Summary:** Gives the engine a working inventory for weapons and relics.
> For players and adventure writers.
> **Epistemic:** Which inventory changes survive a world transition?
> **Pragmatic:** Keep track of collected game items.
> **Audience:** Agents · Oracles

---

## 1. Story

As a player, I want an inventory with weapons and relics, so that what I find stays with me.

---

## 2. Scope

The 5 cards titled `MIS-246 · …` on the board `motor-vr`, in the repository
numinia-engine.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- Seed arrives on mission completion in panel L
- Weapon shows in the avatar's hand
- Adventures can define weapons and relics given by a «take» step
- Confirmation when dropping, and same-colour tokens with different names
  stay apart

### Out of scope

The rest of MIS-206: its other children.

---

## 3. Acceptance criteria

- [x] No card titled `MIS-246 · …` is open on the Hermes boards — today 5 are open
- [x] The Seed arrives on mission completion in panel L, a weapon shows in my avatar's hand, and adventures define weapons and relics given by a «take» step — today none of these happen
- [x] Dropping a weapon or relic asks for confirmation, and two tokens with different names but the same colour stay apart — today dropping loses it and same-colour tokens merge under the first

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 5, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $6.25 (5 cards × $1.25, the median card of weight 5).

**Time — how much work there is**
- 38 minutes (5 cards × 7.5 min, calibration round 1).

---

## 5. What we learned

### Closed on 2026-12-22

The Oracle ordered it closed after a review of its criteria against the
code. Evidence, numinia-engine main: `cd7079c5` (#248), weapon in hand and
confirmation on drop; a quest step that hands over an object, the Seed as
a reward, and tokens stacked by colour and name. Tests were not run again
and panel L was not opened for this closure.

---

## 6. Invoice
