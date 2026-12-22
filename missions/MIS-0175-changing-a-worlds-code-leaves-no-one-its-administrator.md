---
id: "MIS-175"
uid: ""
title: "Changing a world's code leaves no one its administrator: the machine sets every administrator of that world back to visitor while it is down, and the room says so"
type: mission
status: todo
version: "0.1.2"
created: "2026-10-12T22:13:00+02:00"
updated: "2026-12-22T09:30:00Z"
author: "ursa"
owner: "oracle"
section: "Technology"
tags: [virtual-worlds, hosting, fleet, admin-code, ranks, numinia-assets, numinia-web]
license: "CC0-1.0"

priority: high
weight: 5
model_planned: sonnet
budget_usd: 6.25
budget_minutes: 38
effort: S
executor: agent
assigned_to: null
completed: null

requires_owner_approval: true
context: "2026-10-12T22:13:00+02:00"
paths: [system/SYS-014-the-worlds-fleet-as-wired.md, debt/DBT-025-the-worlds-fleet-runs-on-unreviewed-shortcuts.md]
related: ["MIS-170", "DBT-025", "MIS-159"]
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-175 — Changing a world's code leaves no one its administrator

> **Summary:** Changing a world's admin code also sets every administrator of
> that world back to visitor while the world is down, and the room says so.
> **Epistemic:** Who is still an administrator of a world after its code
> changes.
> **Pragmatic:** A code that leaked, or a person who should no longer
> administer a world, is shut out with one signature, rank included.
> **Audience:** Agents · Oracles · Clients

---

## 1. Story

As a world owner, I want a change of admin code to remove all existing
administrators, so that the old code's holders lose their rank.

---

## 2. Scope

- **The machine (numinia-assets):** on a signed `RotateWorldCode`, every
  user of that world whose rank is administrator — 2 in the world's own
  database, table `users`; the engine's ranks are visitor 0, builder 1,
  administrator 2 — goes back to visitor, while the world is down: inside
  the restart for a running world, after its next save and before it
  starts again; at once for a stopped one, which stays stopped. Every world
  of the fleet, the house's and a client's alike. No other rank changes,
  and no log line names a person or a code.
- **The room (numinia-web):** the change-of-code dialog says that every
  administrator of the world goes back to visitor and becomes one again
  only by typing the new code, in its five languages.
- The engine is not touched: it still reads each rank from its database and
  `ADMIN_CODE` from the world's environment.

### Standards to select when the mission opens (not the selection)

| Area | What it covers here | Candidates |
|---|---|---|
| What a changed secret takes back | the rank a world's old code granted | OWASP ASVS 4.0.3 V3.3.3 (end every other session after a credential changes); ISO/IEC 27002:2022 controls 5.17 (authentication information) and 5.18 (access rights, removed when no longer due) |

The choice and its reason go in this mission's execution log.

Out of scope: builders — the Oracle named administrators only, so a builder
keeps that rank; administrators named as wallets, whom no change of code
could remove (`MIS-159`, and a change in the engine, `DBT-025`); who may
sign a change of code on a client's world (`MIS-176`).

---

## 3. Acceptance criteria

- [ ] After a signed `RotateWorldCode` on a running world, no user of that
  world has rank 2 in its `users` table, every other rank is as it was,
  and the world runs again with the new code; the machine's tests hold it
  on a copy of a world's database. Today: the change of code rewrites the
  key file's `ADMIN_CODE` line and restarts the world, and never opens its
  database — numinia-assets `reconcile.py` at `2ca8e2c` names neither
  `users` nor a rank (`grep -c users` and `grep -ci rank` both return 0).
- [ ] The reset happens while the world is down: after its next save and
  before it starts again for a running world, at once for a stopped one,
  which stays stopped; the machine's tests hold the order of the steps.
  Today: a running world is restarted by one
  `docker compose up -d --force-recreate --no-deps <id>`, with no step
  between its stop and its start (`reconcile.py`, `apply`), and a stopped
  world only gets its new key file.
- [ ] On open-1, after the Oracle changes a world's code, a browser that
  was administrator of that world before the change is a visitor after it,
  and `/admin <new code>` makes it administrator again. Today: whoever used
  the old code stays administrator — the engine at `0e20453` writes the
  rank to `users` when `/admin <code>` is typed and reads it back at each
  entry, and its players list offers a rank button only for someone who is
  not an administrator.
- [ ] The room's change-of-code dialog says, in its five languages, that
  every administrator of the world goes back to visitor. Today: it says
  that whoever already became an admin with the current code stays one,
  "the world remembers" (numinia-web `apps/store/src/i18n/worlds.ts` at
  `080f176`, `rotateIntro` and `rotateStopped`).

---

## 4. Budget

Estimated on 2026-12-22 by one agent while documenting the card; not sealed
by the estimators.

**Weight — how much thinking it needs**
- Card: 5 «sube el nivel». It edits a live world's database in a set order,
  on a security path, plus a dialog in five languages.
- Process: sonnet, about $6.25 (compared with MIS-261, budgeted: weight 5,
  $6.25).

**Time — how much work there is**
- 38 minutes. Over 30: split before starting.
- Like: MIS-261, budgeted at 38 minutes.
- Biggest risk: the check on open-1, which needs the Oracle; the work also
  spans two repositories.

---

## 5. What we learned

Nothing yet: the mission has not closed.

### Closure

*(Fill when the mission closes.)*

---

## 6. Invoice

Not measured yet.
