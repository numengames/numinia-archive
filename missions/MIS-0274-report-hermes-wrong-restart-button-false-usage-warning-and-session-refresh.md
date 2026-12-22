---
id: "MIS-274"
uid: ""
title: "Report Hermes' wrong restart button, false usage warning and session refresh"
type: mission
status: todo
version: "0.1.1"
created: "2026-10-25T16:00:00Z"
updated: "2026-12-22T11:22:12+01:00"
author: "ursa"
owner: "oracle"
section: "Operations"
tags: [missions, boards, child]
license: "CC0-1.0"

priority: medium
weight: 3
model_planned: sonnet
budget_usd: 4.00
budget_minutes: 18
executor: agent
assigned_to: "ursa"
completed: null
parent_mission: "MIS-216"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-274 — Report Hermes' wrong restart button, false usage warning and session refresh

> **Summary:** Reports three Hermes problems upstream and adjusts the panel's
> quota check. For Hermes users and maintainers.
> **Epistemic:** Which reported desktop behaviours can be reproduced
> consistently?
> **Pragmatic:** Send maintainers a report with expected and observed
> behaviour.
> **Audience:** Agents · Oracles

---

## 1. Story

As Pablo, I want Hermes' misleading behaviour reported, so that upstream fixes it and I trust the panel.

---

## 2. Scope

- Issue for the restart button that searches the wrong process
- Diff and upstream issue for the false usage warning
- Reproduce and explain the session-switch «refresh»
- Panel scales quota cross-check tolerance by sample age

The 4 cards titled `MIS-274 · …` on the board `hermes-mejora`, in the repository
hermes-mejora.

### Out of scope

The rest of MIS-216: its other children.

---

## 3. Acceptance criteria

- [ ] No card titled `MIS-274 · …` is open on the Hermes boards — today 4 are open
- [ ] An issue is filed for the restart button that searches the wrong process, a diff and upstream issue exist for the false usage warning, and the session-switch «refresh» is reproduced and explained — today none are reported
- [ ] The panel scales the quota cross-check tolerance by sample age — today the tolerance is fixed

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 3, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $4.00 (4 cards × $1.00, the median card of weight 3).

**Time — how much work there is**
- 18 minutes (4 cards × 4.6 min, calibration round 1).

---

## 5. What we learned

---

## 6. Invoice
