---
id: "MIS-183"
uid: ""
title: "Clients see their money on numinia.com: the account switcher, each world's price per day, the balance and how long it lasts, usage by day with its CSV, invoices, the team and the thanks page — in five languages"
type: mission
status: todo
version: "0.2.2"
created: "2026-10-13T08:24:00+02:00"
updated: "2026-12-22T09:30:00Z"
author: "ursa"
owner: "oracle"
section: "Products and services"
tags: [payments, pay-per-use, ux, accessibility, i18n, numinia-web]
license: "CC0-1.0"

priority: high
weight: 5
model_planned: sonnet
budget_usd: 10.00
budget_minutes: 60
effort: L
executor: agent
assigned_to: null
completed: null

parent_mission: "MIS-169"
depends_on: ["MIS-177", "MIS-178", "MIS-179", "MIS-180", "MIS-181"]
requires_owner_approval: false
context: "2026-10-13T08:24:00+02:00"
paths: [decisions/ADR-070-a-world-is-paid-for-by-the-day-from-a-prepaid-balance.md, standards/STD-044-every-purchase-ends-in-thanks.md, standards/STD-033-every-charge-delivers-something.md]
related: ["ADR-070", "MIS-169", "MIS-179", "MIS-180", "MIS-184", "MIS-186", "STD-033", "STD-044", "SYS-014"]
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-183 — Clients see their money on numinia.com

> **Summary:** Builds the client's money screens on numinia.com: account
> switcher, price per day, balance and days left, usage with CSV, invoices,
> team and thanks page, in five languages.
> **Epistemic:** What a client sees before and after paying, and the words
> for each refusal.
> **Pragmatic:** A client knows what a world costs before creating it, and
> never meets a bare "error".
> **Audience:** Agents · Oracles · Clients


---

## 1. Story

As an organisation admin, I want to see my balance, usage and invoices on
numinia.com, so that I know what my worlds cost and how long the balance
lasts.

---

## 2. Scope

- **The switcher:** the personal account and each team the person belongs
  to, top right, as in Nous Portal.
- **My worlds:** each world with its state, size, price per day running and
  stopped and what it spent this month, and Stop, Start, Download and Code
  as the role allows (`MIS-179`). *New world* shows the price per day and
  how many days the balance lasts before anyone signs; with too little
  balance it is off and says how much is missing.
- **Balance:** the balance as the big figure, how many days it lasts at
  today's pace, today's spend as provisional, the month's, the quick top-up
  amounts and another amount, the warning threshold, and the movements.
- **Usage:** one bar per day for 7, 30 or 90 days, by world or by concept,
  today hatched as provisional; the same figures as a table for whoever
  cannot see the colours; a CSV download (`PRI-012`).
- **Days and hours:** a day is the ledger's UTC day and the screens say so;
  every hour is shown in the viewer's own zone, computed from UTC
  (`ADR-070`).
- **Invoices:** one per top-up with its base, VAT and total, opened from
  Stripe; billing details changed on Stripe's portal (`MIS-180`); monthly
  statements as CSV, which are not invoices.
- **Team:** the personal account explained; in a team, its people and roles,
  invitations, and the role table.
- **Thanks** (`STD-044`): thanks first, what happens now, where the receipt
  is and whom to write to — with no amount, no email address and no search
  indexing.
- **Tax view:** a consumer sees every amount with VAT included and a company
  without, from the same ledger figures (`ADR-070`).
- **Every refusal has its way out,** like Hermes' billing policy: no
  permission (which role, who has it), too little balance (how much, for
  how many days), payment not confirmed ("pending — check your Stripe mail
  before repeating it", never "failed"), card declined (Stripe's words),
  machine full, machine silent (retry the same request), session expired
  (sign in), and an unknown refusal shown as the till wrote it.
- The site's rules hold: five languages, `data-metric` on every control,
  accessibility tests, 3D always lazy, the weight budgets.

Out of scope: the Oracle's screens (`MIS-184`); the worlds room's signing
flow for team members, which comes with the machine's side (`MIS-186`).

---

## 3. Acceptance criteria

- [ ] A person sees each world's price per day running and stopped and what
  it spent this month, and, before creating one, its price per day and how
  many days the balance lasts; with too little balance *New world* is off
  and says how much is missing. Today: the worlds room serves Oracles only
  and shows no price (`/lap/admin/worlds`).
- [ ] A consumer sees every amount with VAT included and a company sees it
  without, on every screen, from the same ledger figures. Today: no screen
  shows a balance.
- [ ] Usage shows a bar per UTC day for 7, 30 or 90 days, by world or by
  concept, today marked as provisional, and the same figures as a table and
  as a CSV; the screen says its days are UTC and shows any hour in the
  viewer's zone. Today: no usage is recorded.
- [ ] Each refusal in the scope shows its own words and its way out, and an
  unknown one shows the till's text as it came. Today: the till does not
  exist.
- [ ] The screens exist in the site's five languages, every control carries
  its `data-metric`, and the accessibility tests pass on each. Today: none
  of the screens exists.

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 5. Why: many screens with refusals, two tax views and five
  languages, on a design already given.
- Process: Sonnet, about $10.00, by comparison with MIS-0268 (weight 5,
  $10.00, 60 minutes, budgeted).

**Time — how much work there is**
- 60 minutes, by the same comparison.
- Over 30 minutes, so it needs more than one board card.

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
