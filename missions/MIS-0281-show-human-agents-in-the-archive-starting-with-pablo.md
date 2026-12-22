---
id: "MIS-281"
uid: ""
title: "Show human agents in the archive, starting with Pablo"
type: mission
status: todo
version: "0.1.2"
created: "2026-10-25T16:00:00Z"
updated: "2026-12-22T18:06:50+01:00"
author: "ursa"
owner: "oracle"
section: "Knowledge and quality"
tags: [missions, boards, child]
license: "CC0-1.0"

priority: low
weight: 2
model_planned: haiku
budget_usd: 1.26
budget_minutes: 11
executor: agent
assigned_to: "ursa"
completed: null
parent_mission: "MIS-217"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-281 — Show human agents in the archive, starting with Pablo

> **Summary:** Shows human agents in the archive, starting with the owner.
> For archive readers.
> **Epistemic:** Can a reader find the people behind the organisation in the
> archive?
> **Pragmatic:** Open a human agent’s record from the archive.
> **Audience:** Agents · Oracles

---

## 1. Story

As an archive reader, I want human agents shown like AI agents, so that I see the whole team.

---

## 2. Scope

- /agents/<id> renders human agents
- Push feat/human-pablo and open a PR for agents/pablo
- Request the 3-minute video about El Códice

The 3 cards titled `MIS-281 · …` on the board `numinia-org`, in the repository
numinia-archive.

### Out of scope

The rest of MIS-217: its other children.

---

## 3. Acceptance criteria

- [ ] No card titled `MIS-281 · …` is open on the Hermes boards — today 3 are open
- [ ] /agents/<id> renders human agents and the feat/human-pablo branch is pushed with a PR for agents/pablo — today human agents do not render and the branch is not pushed
- [ ] Pablo is asked for the 3-minute video about El Códice — today it is not requested

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 2, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: haiku, about $1.26 (3 cards × $0.42, the median card of weight 2).

**Time — how much work there is**
- 11 minutes (3 cards × 3.7 min, calibration round 1).

---

## 5. What we learned

### Evidence, 2026-12-22

`main` builds `/agents/pablo` and its parts; `agents/pablo` arrived with #788,
so no further pull request is needed; the video was requested on 2026-10-17.
Open: card `t_1487b25b` (waiting for the video) is still `blocked`, and
numinia.org serves v0.176.0, older than the page.

---

## 6. Invoice
