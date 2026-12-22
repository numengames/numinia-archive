---
id: "MIS-185"
uid: ""
title: "A machine counts each world's day by state and size, keeps 35 days of it, and gives each day to the till on a signed read"
type: mission
status: todo
version: "0.3.2"
created: "2026-10-13T08:24:00+02:00"
updated: "2026-12-22T09:30:00Z"
author: "ursa"
owner: "oracle"
section: "Technology"
tags: [fleet, metering, pay-per-use, numinia-assets, hosting]
license: "CC0-1.0"

priority: high
weight: 5
model_planned: sonnet
budget_usd: 6.25
budget_minutes: 38
effort: M
executor: hybrid
assigned_to: null
completed: null

parent_mission: "MIS-169"
requires_owner_approval: true
context: "2026-10-13T08:24:00+02:00"
paths: [system/SYS-014-the-worlds-fleet-as-wired.md, decisions/ADR-070-a-world-is-paid-for-by-the-day-from-a-prepaid-balance.md]
related: ["ADR-070", "MIS-169", "MIS-162", "MIS-163", "MIS-167", "MIS-172", "MIS-178", "MIS-181", "SYS-014"]
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-185 — A machine counts each world's day

> **Summary:** Each fleet machine counts every world's day by state and size,
> keeps 35 days, and gives a day's lines to the till on a signed read.
> **Epistemic:** Where a charged minute comes from, and why a day can be
> charged late but never invented.
> **Pragmatic:** A world's bill can be traced to the machine's own events —
> create, start, stop, resize, delete — with their times.
> **Audience:** Agents · Oracles · Technical reviewers

---

## 1. Story

As an engine maintainer, I want machines to measure each world's day, so
that the till charges only what was measured.

---

## 2. Scope

- **What is counted,** per world and per UTC day: minutes running,
  minutes stopped and the size reserved, from the machine's own events —
  create, start, stop (including a stop for balance), a resize for an
  event (`MIS-172`) and delete — with their times. A whole day while a
  world existed adds up to 1,440 minutes.
- **Asleep is running:** a world asleep because nobody is in it
  (`MIS-167`) keeps its room on the machine, so its minutes count as
  running; minutes stopped are those a person, or the balance at zero,
  stopped it (`ADR-070`).
- **Kept 35 days,** the margin the till waits for a silent machine.
- **Read by the till:** the door hands a day's lines only to a read the
  till signed, as it already checks Oracles' signatures (`SYS-014`); the
  answer travels over the door's HTTPS.
- **Not by processor:** what a world used is `MIS-162`'s measurement, never
  the price; the price follows the reserved size (`MIS-163`).

Out of scope: charging (`MIS-178`); per-minute counts of people inside,
which are a presence log, not a bill.

---

## 3. Acceptance criteria

- [ ] For each world, the machine keeps per UTC day its minutes running
  (asleep ones included) and stopped and the size reserved, from its own
  events, for 35 days, and a whole day while the world existed adds up to
  1,440 minutes. Today: the
  door publishes the machine, its worlds, its log, requests and copies, and
  none says how long a world ran on a day (numinia-assets `fleetd.py` at
  `9eb226f`).
- [ ] The door gives a day's lines only to a read the till signed. Today:
  the door checks only Oracles' signatures.
- [ ] The till's pretend meter is replaced by the machines' days with no
  change to how the till charges, and a day the machine has not yet given
  stays pending. Today: the till does not exist (`MIS-177`).

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 5, set by one agent; not a sealed round.
- Why this card: bills come from these minutes, so restarts, sleep and day
  boundaries must be right.
- Process: sonnet, about $6.25 (compared with MIS-249: list, create and
  remove AI inhabitants, weight 5, budgeted $6.25 and 38 minutes).

**Time — how much work there is**
- 38 minutes.
- Like: MIS-249, by its budget, not a measured time.
- Biggest risk: work on live machines that waits for the owner's approval.
- Over 30 minutes: split into child missions before it starts.

Estimated on 2026-12-22 by one agent while documenting the card; not sealed
by the estimators.

---

## 5. What we learned

Nothing yet: the mission has not closed.

### Closure

*(Fill when the mission closes.)*

---

## 6. Invoice

Not measured yet.
