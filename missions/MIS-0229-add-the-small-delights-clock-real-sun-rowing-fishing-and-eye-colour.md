---
id: "MIS-229"
uid: ""
title: "Add the small delights: clock, real sun, rowing, fishing and eye colour"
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
weight: 3
model_planned: sonnet
budget_usd: 6.00
budget_minutes: 28
executor: agent
assigned_to: "ursa"
completed: "2026-12-22T10:06:48Z"
parent_mission: "MIS-201"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-229 — Add the small delights: clock, real sun, rowing, fishing and eye colour

> **Summary:** Adds small touches to the world: a clock, the real sun,
> rowing, fishing and eye colour.
> **Epistemic:** Which small activities are discoverable during free
> exploration?
> **Pragmatic:** Offer optional activities without requiring a guided route.
> **Audience:** Agents · Oracles

---

## 1. Story

As a visitor, I want small touches in the worlds, so that they feel alive and personal.

---

## 2. Scope

The 6 cards titled `MIS-229 · …` on the board `motor-vr`, in the repository
numinia-engine.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- Clock beside the minimap
- World sun can follow the real sun
- Rowing with hands accelerates backwards and brakes forwards
- Fishing shows the catch name and stores the fish in the backpack
- Special beam animation for the daily mission; AI eyes coloured by model
  size

### Out of scope

The rest of MIS-201: its other children.

---

## 3. Acceptance criteria

- [x] No card titled `MIS-229 · …` is open on the Hermes boards — today 6 are open
- [x] A clock sits by the minimap, the world sun can follow the real sun, and rowing with hands accelerates backwards and brakes forwards — today none of these exist
- [x] Fishing shows the correct catch name and stores the fish in the backpack, the daily mission beam has a special animation, and AI eyes are coloured by model size — today the catch name is wrong and the fish is not stored

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 3, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $6.00 (6 cards × $1.00, the median card of weight 3).

**Time — how much work there is**
- 28 minutes (6 cards × 4.6 min, calibration round 1).

---

## 5. What we learned

### Closed on 2026-12-22

The Oracle ordered it closed after a review of its criteria against the
code and the records. Evidence: numinia-engine main: clock, real sun,
rowing, fishing with its inventory test, beam and eye colours. Rowing has
no headset record. Tests were not run again.

---

## 6. Invoice
