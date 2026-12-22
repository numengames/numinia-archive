---
id: "MIS-172"
uid: ""
title: "A world's size changes with one signature for an event, and goes back by itself: the event boost numen.games/hosting sells"
type: mission
status: todo
version: "0.1.2"
created: "2026-10-12T16:48:26+02:00"
updated: "2026-12-22T09:30:00Z"
author: "ursa"
owner: "oracle"
section: "Technology"
tags: [virtual-worlds, hosting, fleet, capacity, events, numinia-web]
license: "CC0-1.0"

priority: medium
weight: 8
model_planned: sonnet
budget_usd: 10.00
budget_minutes: 60
effort: M
executor: hybrid
assigned_to: null
completed: null

requires_owner_approval: true
context: "2026-10-12T16:48:26+02:00"
paths: [system/SYS-014-the-worlds-fleet-as-wired.md]
related: ["MIS-163", "MIS-169"]
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-172 — A world's size changes with one signature for an event

> **Summary:** One signed resize raises a world's memory and processors until
> an end time; the world then returns to its normal size by itself, for event
> days.
> **Epistemic:** What a world may take for a day, and whether the machine
> can give it.
> **Pragmatic:** The Oracle boosts a client's world for an event from the
> room, and nobody has to remember to undo it.
> **Audience:** Agents · Oracles · Clients

---

## 1. Story

As a world owner, I want my world to get more power for an event and go
back afterwards, so that I pay for the extra only on that day.

---

## 2. Scope

- **The request:** a signed resize naming the machine, the world, its new
  memory and processors and the time the boost ends, checked like the other
  requests; its fields keep the strict patterns of an order's limits.
- **How it is applied:** like a stop — the machine waits for the world's
  next save, then brings the container back with the new limits; whoever is
  inside is disconnected for a few seconds, and the room says so before the
  signature.
- **Going back:** at the end time the machine returns the world to its
  order's size by itself, the same way, with no new signature. The order
  keeps its own size; the boost is a change with an end, not a new order.
- **What does not fit is refused:** a boost larger than what the machine
  can give is refused with its rule before anything changes — by `MIS-163`'s
  count once it exists, and by the machine's own memory and processors
  before that.
- **The history:** the machine's log shows both changes, the boost and the
  return, with when and, for the boost, the signer's short wallet; the
  world's card in the room shows the boost and its end time, in the five
  languages.

### Standards to select when the mission opens (not the selection)

| Area | What it covers here | Candidates |
|---|---|---|
| Changing a running container's size | the boost itself | `docker update` of memory and processors in place; recreating the container with the Docker Compose `deploy.resources` limits the reconciler already writes |
| A change that undoes itself | the return at the end time | a scheduled scale-down, as cloud autoscaling schedules do; a lease with an expiry kept in the machine's book |

The choice and its reason go in this mission's execution log.

Out of scope: a boost scheduled days ahead (the Oracle signs it on the day);
growing beyond one machine; boosting by itself from the number of people
inside (`MIS-162` measures it first).

---

## 3. Acceptance criteria

- [ ] One signature raises a running world's memory and processors until a
  stated time, and the world's container runs with the new limits within two
  minutes. Today: no request changes a world's limits — the machine
  understands CreateWorld, DeleteWorld, StopWorld, StartWorld, DownloadWorld
  and ShowAdminCode (numinia-assets `walletsig.py`).
- [ ] At the end time the world is back at its order's size with no new
  signature, and an edit made just before either change is still there.
  Today: nothing changes a world's size, so nothing puts it back.
- [ ] A boost that does not fit is refused with its rule, and the world keeps
  running as it was. Today: the door's check before it takes a request
  (`clash`, in numinia-assets `fleetd.py`) looks at the world's name, its
  address and the order's rules, never at what the machine has left.
- [ ] The machine's log and the room's history show the boost and the
  return, each with its time. Today: the log has one line per request of
  the six types above, and none of them changes a size.

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 8, set by one agent; not a sealed round.
- Why this card: a running world is resized and put back without losing
  edits; sonnet with an opus rescue.
- Process: sonnet, about $10.00 (compared with MIS-243: solid scenery and
  fast physics, weight 8, budgeted $10.00 and 60 minutes).

**Time — how much work there is**
- 60 minutes.
- Like: MIS-243, by its budget, not a measured time.
- Biggest risk: work on a live machine that waits for the owner's approval.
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
