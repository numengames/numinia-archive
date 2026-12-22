---
id: "MIS-243"
uid: ""
title: "Make the scenery solid, with relief terrain and fast physics"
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
weight: 8
model_planned: sonnet
budget_usd: 10.00
budget_minutes: 60
executor: agent
assigned_to: "ursa"
completed: "2026-12-22T10:11:24Z"
parent_mission: "MIS-205"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-243 — Make the scenery solid, with relief terrain and fast physics

> **Summary:** Makes world scenery solid, terrain with relief, and physics
> fast. For players and world builders.
> **Epistemic:** Where can a visitor pass through terrain or scenery
> unexpectedly?
> **Pragmatic:** Walk across uneven ground with predictable contact.
> **Audience:** Agents · Oracles

---

## 1. Story

As a player, I want solid scenery and terrain, so that I do not walk through walls or stutter in busy worlds.

---

## 2. Scope

The 4 cards titled `MIS-243 · …` on the board `motor-vr`, in the repository
numinia-engine.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- GLB mesh collision so scenery cannot be crossed
- Terrain with height on top of the physics
- Server-side zone triggers with raycast and overlapSphere
- Spatial grid so 2,000 solids cost under 16.4 ms per step

### Out of scope

The rest of MIS-205: its other children.

---

## 3. Acceptance criteria

- [x] No card titled `MIS-243 · …` is open on the Hermes boards — today 4 are open
- [x] GLB mesh collision stops me crossing the scenery and terrain has height on top of the physics — today scenery can be walked through and terrain is flat
- [x] Zones trigger from the server with raycast and overlapSphere, and 2,000 solids cost under 16.4 ms per step through a spatial grid — today 2,000 solids cost 16.4 ms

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
code. Evidence, numinia-engine main: the spatial grid `a5e90647` (#144)
with a test that holds 2,000 solids under 5 ms, the terrain `36281cc8`
(#159), mesh collision, rays and `overlapSphere`. Tests were not run again.

---

## 6. Invoice
