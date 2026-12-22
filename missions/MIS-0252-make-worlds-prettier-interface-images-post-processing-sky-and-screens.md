---
id: "MIS-252"
uid: ""
title: "Make worlds prettier: interface images, post-processing, sky and screens"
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
weight: 8
model_planned: sonnet
budget_usd: 10.00
budget_minutes: 60
executor: agent
assigned_to: "ursa"
completed: null
parent_mission: "MIS-210"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-252 — Make worlds prettier: interface images, post-processing, sky and screens

> **Summary:** Makes worlds prettier with interface images, post-processing,
> sky controls and screen fixes. For players and world builders.
> **Epistemic:** Which visual effects improve the scene without obscuring its
> interface?
> **Pragmatic:** Configure images and post-processing for the world.
> **Audience:** Agents · Oracles

---

## 1. Story

As a visitor, I want better-looking worlds, so that they feel rich where the device can afford it.

---

## 2. Scope

- UI images and panels with an HTML twin
- Bloom/AO and soft shadows at level A, only with the FPS gate green
- Fine sky/fog/sun/HDR panel
- Avatar in front of a web screen is no longer hidden

The 4 cards titled `MIS-252 · …` on the board `motor-vr`, in the repository
numinia-engine.

### Out of scope

The rest of MIS-210: its other children.

---

## 3. Acceptance criteria

- [ ] No card titled `MIS-252 · …` is open on the Hermes boards — today 4 are open
- [ ] Worlds show UI images and panels with an HTML twin, bloom/AO and soft shadows at level A only with the FPS gate green, and a fine sky/fog/sun/HDR panel — today these are not available
- [ ] An avatar standing in front of a web screen is not hidden (hole-punch) — today it is hidden

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 8, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $10.00 (4 cards × $2.50, the median card of weight 8). Opus rescues it if the review fails.

**Time — how much work there is**
- 60 minutes (4 cards × 15 min, calibration round 1).

---

## 5. What we learned

---

## 6. Invoice
