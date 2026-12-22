---
id: "MIS-245"
uid: ""
title: "Fight creatures in the engine: they move, hit back and hurt"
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
weight: 8
model_planned: sonnet
budget_usd: 15.00
budget_minutes: 90
executor: agent
assigned_to: "ursa"
completed: null
parent_mission: "MIS-206"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-245 — Fight creatures in the engine: they move, hit back and hurt

> **Summary:** Adds creature combat to the engine: creatures move, hit back
> and hurt, with player states kept on the server. For players.
> **Epistemic:** Can a player observe a consistent encounter from start to
> finish?
> **Pragmatic:** Complete a creature encounter in the game.
> **Audience:** Agents · Oracles

---

## 1. Story

As a player, I want creatures that fight back, so that combat has stakes and feedback.

---

## 2. Scope

The 6 cards titled `MIS-245 · …` on the board `motor-vr`, in the repository
numinia-engine.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- More creatures appear; the beast moves toward the player and hits
- Player hurt and fallen states kept on the server
- Real-browser test showing creature, hit and the −N
- D6-by-Successes damage in the simulator and a procedural background
  creature without a GLB

### Out of scope

The rest of MIS-206: its other children.

---

## 3. Acceptance criteria

- [ ] No card titled `MIS-245 · …` is open on the Hermes boards — today 6 are open
- [ ] More creatures appear, the beast moves toward me and hits, and my hurt/fallen states live on the server — today the beast stands still and has no player states
- [ ] A real-browser test shows the creature, a hit and the −N, damage uses D6-by-Successes in the simulator, and a procedural background creature without GLB exists — today there is no such test or model

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 8, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $15.00 (6 cards × $2.50, the median card of weight 8). Opus rescues it if the review fails.

**Time — how much work there is**
- 90 minutes (6 cards × 15 min, calibration round 1).

---

## 5. What we learned

---

## 6. Invoice
