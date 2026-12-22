---
id: "MIS-256"
uid: ""
title: "Make the engine guides clear for people and AIs"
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
budget_usd: 6.25
budget_minutes: 38
executor: agent
assigned_to: "ursa"
completed: null
parent_mission: "MIS-211"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-256 — Make the engine guides clear for people and AIs

> **Summary:** Makes the engine guides clear for people and AIs and speeds up
> local world changes. For engine maintainers and agents.
> **Epistemic:** Can a reader follow the engine guide without undocumented
> setup knowledge?
> **Pragmatic:** Build an extension from the published instructions.
> **Audience:** Agents · Oracles

---

## 1. Story

As a contributor or AI builder, I want clear guides, so that I know which document rules and what I may build.

---

## 2. Scope

- AGENTS.md cites the Summa; build guide says which document rules
- A LEEME-IA file in each world
- Slim the numinia-browser-mmo skill to ~70k characters
- Live-development mode to change the local world instantly

The 5 cards titled `MIS-256 · …` on the board `motor-vr`, in the repository
numinia-engine.

### Out of scope

The rest of MIS-211: its other children.

---

## 3. Acceptance criteria

- [ ] No card titled `MIS-256 · …` is open on the Hermes boards — today 5 are open
- [ ] AGENTS.md cites the Summa, the build guide says which document rules, and each world has a LEEME-IA file — today none of these exist
- [ ] The numinia-browser-mmo skill is slimmed to ~70k characters and live-development mode lets Pablo talk and Ursa change the local world instantly — today the skill nears its cap and live mode does not exist

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 5, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $6.25 (5 cards × $1.25, the median card of weight 5).

**Time — how much work there is**
- 38 minutes (5 cards × 7.5 min, calibration round 1).

---

## 5. What we learned

---

## 6. Invoice
