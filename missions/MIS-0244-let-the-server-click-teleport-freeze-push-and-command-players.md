---
id: "MIS-244"
uid: ""
title: "Let the server click, teleport, freeze, push and command players"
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

priority: medium
weight: 8
model_planned: sonnet
budget_usd: 12.50
budget_minutes: 75
executor: agent
assigned_to: "ursa"
completed: null
parent_mission: "MIS-205"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-244 — Let the server click, teleport, freeze, push and command players

> **Summary:** Lets the server click, teleport, freeze, push and command
> players, with basic chat commands. For world builders and engine
> maintainers.
> **Epistemic:** Which interaction requests produce the same result for every
> participant?
> **Pragmatic:** Coordinate movement and object actions in a shared world.
> **Audience:** Agents · Oracles

---

## 1. Story

As a world owner, I want the server to act on a player, so that I can run events with teleports, seats and commands.

---

## 2. Scope

The 5 cards titled `MIS-244 · …` on the board `motor-vr`, in the repository
numinia-engine.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- Clickable world things that open links
- Server orders: teleport, freeze, push, seat, permitted flight
- Commands /name, /spawn and /chat clear
- Active heartbeat and non-interpolated teleport

### Out of scope

The rest of MIS-205: its other children.

---

## 3. Acceptance criteria

- [ ] No card titled `MIS-244 · …` is open on the Hermes boards — today 5 are open
- [ ] Clicking world things opens links, and the server teleports, freezes, pushes, seats and lets a player fly with permission — today none of these server orders exist
- [ ] /name, /spawn and /chat clear work, the heartbeat is active and teleport is not interpolated — today the commands and active heartbeat are missing

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 8, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $12.50 (5 cards × $2.50, the median card of weight 8). Opus rescues it if the review fails.

**Time — how much work there is**
- 75 minutes (5 cards × 15 min, calibration round 1).

---

## 5. What we learned

---

## 6. Invoice
