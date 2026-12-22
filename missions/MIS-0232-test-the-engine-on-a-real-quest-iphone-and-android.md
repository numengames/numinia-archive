---
id: "MIS-232"
uid: ""
title: "Test the engine on a real Quest, iPhone and Android"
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

priority: high
weight: 3
model_planned: sonnet
budget_usd: 6.00
budget_minutes: 28
executor: agent
assigned_to: "ursa"
completed: null
parent_mission: "MIS-202"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-232 — Test the engine on a real Quest, iPhone and Android

> **Summary:** Tests the engine on real devices: a headset, an iPhone and an
> Android phone. For engine maintainers who need results from real hardware,
> not local checks.
> **Epistemic:** What fails only on a real Quest, iPhone or Android device?
> **Pragmatic:** Prioritise fixes by the affected device.
> **Audience:** Agents · Oracles

---

## 1. Story

As Pablo, I want the engine tested on real devices, so that I know what works outside the lab.

---

## 2. Scope

- Test on a Quest 3 / Pico 4 over USB, real Safari and a real Android with
  adb readings
- Try the touch builder, mobile UI, clip recording and 8-voice limit by
  hand in real browsers

The 6 cards titled `MIS-232 · …` on the board `motor-vr`, in the repository
numinia-engine.

### Out of scope

The rest of MIS-202: its other children.

---

## 3. Acceptance criteria

- [ ] No card titled `MIS-232 · …` is open on the Hermes boards — today 6 are open
- [ ] Quest 3 / Pico 4 over USB, real Safari, and a real Android with temperature and battery via adb are tested — today none of these runs happened and they wait on Pablo
- [ ] The touch builder, mobile UI, Graboso clip with 60 s cut, and the 8-voice limit with stage mode are tried by hand in real browsers — today they are unverified on real devices

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 3, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $6.00 (6 cards × $1.00, the median card of weight 3).

**Time — how much work there is**
- 28 minutes (6 cards × 4.6 min, calibration round 1).

---

## 5. What we learned

---

## 6. Invoice
