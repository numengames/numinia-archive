---
id: "MIS-253"
uid: ""
title: "Make worlds load fast: zone manifests, model LOD and a client size gate"
type: mission
status: done
version: "0.1.1"
created: "2026-10-25T16:00:00Z"
updated: "2026-12-22T10:11:24Z"
author: "ursa"
owner: "oracle"
section: "Technology"
tags: [missions, boards, child]
license: "CC0-1.0"

priority: high
weight: 8
model_planned: sonnet
budget_usd: 12.50
budget_minutes: 75
executor: agent
assigned_to: "ursa"
completed: "2026-12-22T10:11:24Z"
parent_mission: "MIS-210"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-253 — Make worlds load fast: zone manifests, model LOD and a client size gate

> **Summary:** Makes worlds load faster with model LOD, zone manifests and a
> client size limit. For players and engine maintainers.
> **Epistemic:** Which assets delay first entry and which can wait?
> **Pragmatic:** Load nearby content before distant detail.
> **Audience:** Agents · Oracles

---

## 1. Story

As a visitor, I want worlds to load fast, so that I am in quickly even on a weak connection.

---

## 2. Scope

The 5 cards titled `MIS-253 · …` on the board `motor-vr`, in the repository
numinia-engine.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- LOD for models at ingest
- sha256 manifest per zone with hash cache
- Client ≤ 300 kB gz in npm run gates
- Distant people drawn as one call; decided far behaviour for VRM avatars

### Out of scope

The rest of MIS-210: its other children.

---

## 3. Acceptance criteria

- [x] No card titled `MIS-253 · …` is open on the Hermes boards — today 5 are open
- [ ] Models get LOD at ingest, each zone has a sha256 manifest with hash cache, and the client stays ≤ 300 kB gz in npm run gates — today there is no LOD, manifest or size gate
- [x] People far away draw as one call and VRM avatars have a decided far behaviour, with the PR open — today far avatars cost full draw calls

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 8, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $12.50 (5 cards × $2.50, the median card of weight 8). Opus rescues it if the review fails.

**Time — how much work there is**
- 75 minutes (5 cards × 15 min, calibration round 1).

---

## 5. What we learned

### Closed on 2026-12-22

The Oracle ordered it closed after a review of its criteria against the
code. Evidence, numinia-engine main: LOD at ingest, `/manifiesto.json` with
sha256, a size gate, and far avatars as capsules, `3f78cc57` (#258). The
second criterion stays unticked: the gate is 1 MB, not 300 kB, because the
Oracle raised it on 2026-10-19. Tests were not run again.

---

## 6. Invoice
