---
id: "MIS-181"
uid: ""
title: "The till signs three things a machine checks — a short team pass, 'this account has credit for a world of this size' and 'stop this world for balance' — with keys of its own that change without stopping a machine"
type: mission
status: todo
version: "0.1.2"
created: "2026-10-13T08:24:00+02:00"
updated: "2026-12-22T09:30:00Z"
author: "ursa"
owner: "oracle"
section: "Technology"
tags: [payments, fleet, signatures, eip-712, capabilities, security, numinia-web]
license: "CC0-1.0"

priority: high
weight: 8
model_planned: sonnet
budget_usd: 10.00
budget_minutes: 60
effort: S
executor: agent
assigned_to: null
completed: null

parent_mission: "MIS-169"
depends_on: ["MIS-179"]
requires_owner_approval: false
context: "2026-10-13T08:24:00+02:00"
paths: [decisions/ADR-070-a-world-is-paid-for-by-the-day-from-a-prepaid-balance.md, system/SYS-014-the-worlds-fleet-as-wired.md]
related: ["ADR-070", "ADR-069", "MIS-169", "MIS-178", "MIS-179", "MIS-186", "SYS-014", "STD-022"]
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-181 — The till signs three things a machine checks

> **Summary:** The till signs three statements a machine can check alone
> (team pass, credit for a world size, stop for balance), with keys that can
> be changed without stopping a machine.
> **Epistemic:** What the till may vouch for, and why a stolen till still
> cannot delete or copy a world.
> **Pragmatic:** The machine's side (`MIS-186`) is built against a file of
> signed examples the till produces here, with no wait between the two.
> **Audience:** Agents · Oracles · Technical reviewers

---

## 1. Story

As an engine maintainer, I want machines to verify the till's signed
statements by themselves, so that money and machines never touch directly.

---

## 2. Scope

- **Typed data** in the fleet's signature format (EIP-712), under a domain
  of the till's own, so that no signature of the till can pass for an
  Oracle's request on the fleet's domain.
- **The three statements:**
  - *team pass* — machine, account, wallet, role and expiry, at most 15
    minutes ahead; with it and the person's own signature, a machine lets
    that role create, start or stop the account's worlds (`MIS-186`);
  - *has credit* — account, machine, size and expiry; signed only while the
    account's balance covers the tariff's minimum balance for that size;
  - *stop for balance* — machine, world, account, a number used once and
    an expiry; signed only for a running world of an account at or below
    zero (`MIS-178`).
- **Two keys,** one for passes and one for money, set by an Oracle as the
  till's secrets (`STD-022`). Each machine lists the till's public
  addresses; during a change it accepts both the old and the new one.
- **A file of examples,** made once from throwaway keys — each statement's
  digest and signature, and one that must fail — which the till's tests
  read and the machine's tests will read too, as the fleet's own requests
  are tested today.

Out of scope: the machine checking them (`MIS-186`); the passes a room
asks for, and when (`MIS-183`).

---

## 3. Acceptance criteria

- [ ] The till signs a team pass only for a wallet that is a member of that
  team, with that member's role, expiring at most 15 minutes ahead, and a
  member removed from the team gets no new pass. Today: nothing signs for
  a team; a machine checks only an Oracle's signature.
- [ ] The till signs "has credit" only while the account's balance covers
  the tariff's minimum for that size, and "stop for balance" only for a
  running world of an account at or below zero. Today: no account has a
  balance.
- [ ] The three statements, their domain and the file of examples exist,
  the till's tests read that file, and a till signature checked as a fleet
  request fails. Today: the fleet's typed data has one domain, `Numinia
  Fleet`, and nine request types, all signed by an Oracle (numinia-assets
  `walletsig.py` at `9eb226f`).
- [ ] Passes and money are signed with two different keys, and the till's
  README says how to change each one without stopping a machine. Today:
  the till holds no key.

---

## 4. Budget

Estimated on 2026-12-22 by one agent while documenting the card; not sealed
by the estimators.

**Weight — how much thinking it needs**
- Card: 8 «hace sudar». Signatures that authorise money and machine actions
  leave little room for error.
- Process: sonnet with an opus rescue, about $10.00 (compared with MIS-260,
  budgeted: weight 8, $10.00).

**Time — how much work there is**
- 60 minutes. Over 30: split before starting.
- Like: MIS-260, budgeted at 60 minutes.
- Biggest risk: the typed data and the examples file having to change once
  the machine side reads them.

---

## 5. What we learned

Nothing yet: the mission has not closed.

### Closure

*(Fill when the mission closes.)*

---

## 6. Invoice

Not measured yet.
