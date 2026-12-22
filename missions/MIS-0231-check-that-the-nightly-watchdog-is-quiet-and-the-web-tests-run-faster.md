---
id: "MIS-231"
uid: ""
title: "Check that the nightly watchdog is quiet and the web tests run faster"
type: mission
status: done
version: "0.1.1"
created: "2026-10-25T16:00:00Z"
updated: "2026-12-22T10:06:48Z"
in_review_at: "2026-10-27T03:30:00Z"
author: "ursa"
owner: "oracle"
section: "Technology"
tags: [missions, boards, child]
license: "CC0-1.0"

priority: low
weight: 2
model_planned: haiku
budget_usd: 0.84
budget_minutes: 7
executor: agent
assigned_to: "ursa"
completed: "2026-12-22T10:06:48Z"
parent_mission: "MIS-202"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-231 — Check that the nightly watchdog is quiet and the web tests run faster

> **Summary:** Confirms the nightly watchdog of numinia.com raises no alert
> and measures how long the web tests take. For the team that maintains the
> site.
> **Epistemic:** Which nightly warnings require an intervention?
> **Pragmatic:** Distinguish routine test activity from a failed check.
> **Audience:** Agents · Oracles

---

## 1. Story

As a maintainer, I want the nightly watchdog and tests verified, so that alerts and CI time can be trusted.

---

## 2. Scope

The 2 cards titled `MIS-231 · …` on the board `numinia-com`, in the repository
numinia-web.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- Verify the nightly watchdog opens no alert after #179 and #180
- Measure the duration of the web tests
- List the tests to run only on touched code

### Out of scope

The rest of MIS-202: its other children.

---

## 3. Acceptance criteria

- [x] No card titled `MIS-231 · …` is open on the Hermes boards — today 2 are open
- [x] The nightly watchdog of numinia.com opens no alert after #179 and #180 — today unverified
- [x] The duration of numinia-web tests is measured and a list of tests to run only on touched code exists — today test time is unmeasured

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 2, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: haiku, about $0.84 (2 cards × $0.42, the median card of weight 2).

**Time — how much work there is**
- 7 minutes (2 cards × 3.7 min, calibration round 1).

---

## 5. What we learned

### Closed on 2026-12-22

The Oracle ordered it closed after a review of its criteria against the
code and the records. Evidence: Both board cards are done, with a quiet
watchdog, measured test times and the list of tests by folder. Running
tests only on touched code was listed, not applied. Tests were not run
again.

---

## 6. Invoice
