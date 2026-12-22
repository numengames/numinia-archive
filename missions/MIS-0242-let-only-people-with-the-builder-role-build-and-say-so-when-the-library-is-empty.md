---
id: "MIS-242"
uid: ""
title: "Let only people with the builder role build, and say so when the library is empty"
type: mission
status: in-review
version: "0.1.1"
created: "2026-10-25T16:00:00Z"
updated: "2026-12-22T11:22:12+01:00"
author: "ursa"
owner: "oracle"
section: "Technology"
tags: [missions, boards, child]
license: "CC0-1.0"

priority: high
weight: 3
model_planned: sonnet
budget_usd: 3.00
budget_minutes: 14
executor: agent
assigned_to: "ursa"
completed: null
in_review_at: "2026-10-29T09:25:00Z"
parent_mission: "MIS-204"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-242 — Let only people with the builder role build, and say so when the library is empty

> **Summary:** Restricts building to people with the builder role and
> explains an empty library. For world owners and builders.
> **Epistemic:** Does the interface correctly explain who may build?
> **Pragmatic:** Recognise the builder role before starting an edit.
> **Audience:** Agents · Oracles

---

## 1. Story

As a world owner, I want building to need a role, so that only allowed people change my world.

---

## 2. Scope

The 3 cards titled `MIS-242 · …` on the board `motor-vr`, in the repository
numinia-engine.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- Building (step 4) requires a pass that allows it
- Installer fixes MOTOR_DOMINIO from --dominio so tickets cannot be
  forwarded
- Empty library says it is empty because the user lacks the build role

### Out of scope

The rest of MIS-204: its other children.

---

## 3. Acceptance criteria

- [ ] No card titled `MIS-242 · …` is open on the Hermes boards — today 3 are open
- [ ] Building (step 4) requires a pass that allows it, and the installer fixes MOTOR_DOMINIO from --dominio so tickets cannot be forwarded — today building is open and the domain can be redirected
- [ ] An empty library tells the user it is empty because they lack the build role — today it just shows nothing

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 3, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $3.00 (3 cards × $1.00, the median card of weight 3).

**Time — how much work there is**
- 14 minutes (3 cards × 4.6 min, calibration round 1).

---

## 5. What we learned

---

## 6. Invoice
