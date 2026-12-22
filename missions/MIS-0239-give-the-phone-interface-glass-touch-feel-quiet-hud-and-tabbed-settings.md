---
id: "MIS-239"
uid: ""
title: "Give the phone interface glass-touch feel, quiet HUD and tabbed settings"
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

priority: medium
weight: 5
model_planned: sonnet
budget_usd: 6.25
budget_minutes: 38
executor: agent
assigned_to: "ursa"
completed: "2026-12-22T10:06:48Z"
parent_mission: "MIS-203"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-239 — Give the phone interface glass-touch feel, quiet HUD and tabbed settings

> **Summary:** Gives the phone interface a glass-touch feel, a quiet HUD and
> tabbed settings, and writes two supporting notes. For players on mobile.
> **Epistemic:** Which mobile overlays obscure the world or miss a touch?
> **Pragmatic:** Use controls without losing sight of the scene.
> **Audience:** Agents · Oracles

---

## 1. Story

As a phone player, I want a calmer, better interface, so that menus feel polished on a small screen.

---

## 2. Scope

The 5 cards titled `MIS-239 · …` on the board `motor-vr`, in the repository
numinia-engine.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- Settings as one card with tabs (dropdowns on mobile)
- Quiet HUD (U22) and glass-touch response in interfaces
- Status answer for the mobile UX mission with the next 3 stories
- Note on gaussian splatting versus mesh

### Out of scope

The rest of MIS-203: its other children.

---

## 3. Acceptance criteria

- [x] No card titled `MIS-239 · …` is open on the Hermes boards — today 5 are open
- [x] Settings are one card with tabs (dropdowns on mobile), the HUD goes quiet (U22), and interfaces respond with a glass touch — today settings are one long list and the HUD is always loud
- [x] A status answer exists for the mobile UX mission with the next 3 stories, and the gaussian-splatting versus mesh note is written — today neither exists

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 5, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $6.25 (5 cards × $1.25, the median card of weight 5).

**Time — how much work there is**
- 38 minutes (5 cards × 7.5 min, calibration round 1).

---

## 5. What we learned

### Closed on 2026-12-22

The Oracle ordered it closed after a review of its criteria against the
code and the records. Evidence: numinia-engine `87526364` (#251) and
`30da0fd8` (#61): tabbed settings, the quiet HUD and touch response. Not
tried on a real phone for this closure. Tests were not run again.

---

## 6. Invoice
