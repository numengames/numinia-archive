---
id: "MIS-249"
uid: ""
title: "Let a world list, create and remove AI inhabitants and see what they do"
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
parent_mission: "MIS-207"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-249 — Let a world list, create and remove AI inhabitants and see what they do

> **Summary:** Lets a world list, create and remove AI inhabitants and see
> what they do. For world owners.
> **Epistemic:** Which AI inhabitants belong to a given world?
> **Pragmatic:** Manage that world’s roster without affecting another world.
> **Audience:** Agents · Oracles

---

## 1. Story

As a community owner, I want my world to host AIs through a door, so that they live and gesture in the world.

---

## 2. Scope

The 5 cards titled `MIS-249 · …` on the board `motor-vr`, in the repository
numinia-engine.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- Inhabitants door that lists, creates and deletes AIs with hot reload
- Report whether the machine can think without revealing the key
- «Look» returns the direction faced to the building AI
- Five local gestures: wave, nod, deny, think, point

### Out of scope

The rest of MIS-207: its other children.

---

## 3. Acceptance criteria

- [x] No card titled `MIS-249 · …` is open on the Hermes boards — today 5 are open
- [x] The inhabitants door lists, creates and deletes AIs with hot reload and reports whether the machine can think without revealing the key — today no such door exists
- [x] «Look» returns the direction faced to the building AI and the AI makes five gestures (wave, nod, deny, think, point) locally — today looking gives no direction and the gestures are not available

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
code. Evidence, numinia-engine main: the `/habitantes` door lists, creates
and deletes with reload; the status says whether the machine can think and
keeps the key out; looking returns the direction faced; five gestures.
Tests were not run again.

---

## 6. Invoice
