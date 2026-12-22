---
id: "MIS-237"
uid: ""
title: "Make jump and touch controls work on a phone without overlaps"
type: mission
status: in-progress
version: "0.1.1"
created: "2026-10-25T16:00:00Z"
updated: "2026-12-22T11:22:12+01:00"
author: "ursa"
owner: "oracle"
section: "Technology"
tags: [missions, boards, child]
license: "CC0-1.0"

priority: high
weight: 5
model_planned: sonnet
budget_usd: 7.50
budget_minutes: 45
executor: agent
assigned_to: "ursa"
completed: null
parent_mission: "MIS-203"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-237 — Make jump and touch controls work on a phone without overlaps

> **Summary:** Makes jump and touch controls work on a phone without
> overlapping elements. For players on mobile.
> **Epistemic:** Which phone controls overlap or prevent a jump?
> **Pragmatic:** Move and jump without accidental taps.
> **Audience:** Agents · Oracles

---

## 1. Story

As a phone player, I want working touch controls, so that I can jump and move without buttons blocking each other.

---

## 2. Scope

The 6 cards titled `MIS-237 · …` on the board `motor-vr`, in the repository
numinia-engine.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- Make Jump respond while walking with the joystick
- Stop the touch HUD overlapping in portrait and landscape
- Keep the bottom sheet uncovered by Jump/Wave/Dance and add a corner
  button back to the city
- Keep the layout at dpr 2 or less and let AR in Brave ask for permission

### Out of scope

The rest of MIS-203: its other children.

---

## 3. Acceptance criteria

- [ ] No card titled `MIS-237 · …` is open on the Hermes boards — today 6 are open
- [ ] Jump responds while walking with the joystick and the touch HUD does not overlap in portrait or landscape — today Jump ignores presses while walking and the HUD overlaps
- [ ] The bottom sheet is not covered by Jump/Wave/Dance, a corner button returns to the city, the layout holds at dpr 2 or less, and AR in Brave asks for permission — today buttons cover the sheet and Brave says it cannot request permission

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
