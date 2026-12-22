---
id: "MIS-234"
uid: ""
title: "Measure that worlds load fast and stay smooth on Quest and phone"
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
parent_mission: "MIS-202"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-234 — Measure that worlds load fast and stay smooth on Quest and phone

> **Summary:** Measures that worlds load fast and stay smooth on a headset
> and a phone. For players and engine maintainers.
> **Epistemic:** How long does each device take to enter and reach steady
> play?
> **Pragmatic:** Compare loading and movement against the same device budget.
> **Audience:** Agents · Oracles

---

## 1. Story

As a visitor on a Quest or phone, I want worlds to load quickly, so that I do not wait or stutter.

---

## 2. Scope

- Measure cold-load time with the mobile profile and for the compressed
  Ship on Quest and phone
- Check the Tower view stays under 80 calls
- Check Gallery Stoa draw calls and fast load of 21 large artworks on a
  real Quest

The 5 cards titled `MIS-234 · …` on the board `motor-vr`, in the repository
numinia-engine.

### Out of scope

The rest of MIS-202: its other children.

---

## 3. Acceptance criteria

- [ ] No card titled `MIS-234 · …` is open on the Hermes boards — today 5 are open
- [ ] Cold-load time of Hyperfy with the mobile profile, and of the compressed Ship on Quest and phone, is measured — today load times are unmeasured
- [ ] The Tower view is under 80 calls and the Gallery Stoa draw calls and 21-large-artwork fast load are checked on real Quest — today these are unchecked on devices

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
