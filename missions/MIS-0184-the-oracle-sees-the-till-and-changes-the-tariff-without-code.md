---
id: "MIS-184"
uid: ""
title: "The Oracle sets the worlds' prices from a room of his own: a calculator shows what each size costs the house and what it leaves, and Publish schedules a dated tariff version in the till"
type: mission
status: done
version: "0.3.3"
created: "2026-10-13T08:24:00+02:00"
updated: "2026-12-22T10:06:48Z"
author: "ursa"
owner: "oracle"
section: "Products and services"
tags: [payments, tariff, pricing, pay-per-use, numinia-web]
license: "CC0-1.0"

priority: high
weight: 8
model_planned: sonnet
budget_usd: 15.00
budget_minutes: 90
effort: M
executor: agent
assigned_to: "ursa"
started: "2026-10-13T14:17:50+02:00"
completed: "2026-12-22T10:06:48Z"

parent_mission: "MIS-169"
depends_on: ["MIS-177"]
requires_owner_approval: false
context: "2026-10-13T14:17:50+02:00"
paths: [decisions/ADR-070-a-world-is-paid-for-by-the-day-from-a-prepaid-balance.md, debt/DBT-026-pay-per-use-runs-on-example-figures.md]
related: ["ADR-070", "MIS-169", "MIS-177", "MIS-161", "MIS-163", "MIS-182", "MIS-183", "MIS-189", "DBT-026"]
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-184 — The Oracle sets the worlds' prices from a room of his own

> **Summary:** A price room for Oracles shows the tariff in force and a
> calculator of what each world size costs the house, and Publish schedules a
> dated tariff version.
> **Epistemic:** What each size really costs the house and leaves it, and
> which tariff charged which day.
> **Pragmatic:** The Oracle changes a price in a minute, sees its margin
> before publishing, and every version stays in the history with its
> reason.
> **Audience:** Agents · Oracles

---

## 1. Story

As an Oracle, I want to see costs and margin and publish a dated tariff, so
that I set world prices knowing what they leave.

---

## 2. Scope

- **The room:** under LAP's Management group, for Oracles only. The till's
  door it uses is reachable only from numinia.com's own Worker, through a
  service binding, and that Worker lets only an Oracle's session through:
  the till keeps no public address.
- **In force:** the version that charges today, its start day, who
  published it and why; each size's price per day running and stopped,
  without VAT and with Spanish VAT, and a month running with VAT; a later
  version already scheduled, if there is one.
- **The calculator:** the costs it reads, each with the day it was read and
  its source — OVH machines without commitment, copies in S3 in Paris,
  Stripe's fees with Stripe as the seller or with Numen as the seller, the
  ECB's dollar rate. Per size: the people it holds at once, the files
  included, and what it reserves on its machine. The assumptions the Oracle
  moves: the machine, how full the machines are, how much processor is
  promised, full or incremental copies, the average top-up, the team's hour
  and the support minutes a month. For each size, what a day costs the
  house piece by piece and the gross margin. For an example fleet, the
  month's revenue, machines, copies, support, Stripe, fixed costs and an
  amount for voice, video and AI in the worlds, and the profit. Beside
  them, what comparable services charge for a world a month.
- **Publish:** the prices per size and the rules (`MIS-177`) become a new
  version with its start day, who published it, why, and the calculator's
  assumptions at that moment. A cut or a new size starts the next day at
  the earliest; a rise is refused before its notice ends, with the first
  day allowed (`ADR-070`); a size that worlds are still charged for cannot
  be left out; versions are only ever added.
- **History:** every version with its start day, who published it, when
  and why, and which one is in force; any of them can be brought back into
  the calculator.
- Dates are the till's UTC days; every hour is shown in the viewer's own
  zone (`ADR-070`).

#### What this room leaves to others

- The till's money — collected against consumed, the client balances, the
  month's cross-check with Stripe, adjustments by hand — is `MIS-189`,
  after Stripe (`MIS-180`).
- The mail announcing a rise to every account with worlds is `MIS-182`;
  until it exists, the room says that nobody is notified.
- The figures are the Oracle's (`DBT-026`); the clients' screens that show
  them are `MIS-183`.

---

## 3. Acceptance criteria

- [x] An Oracle opens the price room under Management and sees the version
  in force with and without VAT, what a day of each size costs the house
  piece by piece and the margin it leaves, and an example fleet's monthly
  profit, every cost with the day it was read and its source. Today: the
  calculator is a prototype outside the sites, and numinia.com has no
  price room.
- [x] Publish writes a new version in the till with its start day, who
  published it, why and the calculator's assumptions; a cut or a new size
  starts the next day at the earliest; a rise is refused before its notice
  ends, with the first day allowed; a size still charged to worlds cannot
  be left out. Today: the till holds the one version its first migration
  wrote, and nothing can add another.
- [x] The history lists every version with who published it, when, why,
  and which one is in force. Today: no screen shows the till's versions.
- [x] Only numinia.com's Worker reaches the till's door, and only for an
  Oracle's session: nobody else, from the internet or signed in, reads or
  publishes the tariff. Today: the till has no door, no route and no
  binding.

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 8, not sealed by a round of estimators.
- Why this card: a new Oracle room, a private service door into the till, a
  cost calculator and versioned publishing of prices.
- Process: sonnet with an opus rescue, about $15.00.

**Time — how much work there is**
- 90 minutes.
- Like: MIS-250 (in progress; card 8, sonnet, $15.00, 90 min) and MIS-266
  (in progress; card 8, sonnet, $20.00, 120 min). These are budgets, not
  measured costs.
- Over 30 minutes: the template asks to split it into more missions.

Estimated on 2026-12-22 by one agent while documenting the card; not sealed
by the estimators.

---

## 5. What we learned

### Closed on 2026-12-22

The Oracle ordered it closed after a review of its criteria against the
code and the records. Evidence: numinia-platform `3f58862f`: the price
room, Publish and the history. Read in code; the room was not opened in
production for this closure. Tests were not run again.

---

## 6. Invoice

Not measured yet.
