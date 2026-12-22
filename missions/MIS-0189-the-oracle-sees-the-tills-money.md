---
id: "MIS-189"
uid: ""
title: "The Oracle sees the till's money: collected against consumed in a month, the client balances, the month's cross-check with Stripe, and every adjustment by hand with who and why"
type: mission
status: todo
version: "0.1.2"
created: "2026-10-13T14:17:50+02:00"
updated: "2026-12-22T09:30:00Z"
author: "ursa"
owner: "oracle"
section: "Products and services"
tags: [payments, ledger, reconciliation, pay-per-use, numinia-web]
license: "CC0-1.0"

priority: medium
weight: 3
model_planned: sonnet
budget_usd: 5.00
budget_minutes: 23
effort: M
executor: agent
assigned_to: null
completed: null

parent_mission: "MIS-169"
depends_on: ["MIS-177", "MIS-180"]
requires_owner_approval: false
context: "2026-10-13T14:17:50+02:00"
paths: [decisions/ADR-070-a-world-is-paid-for-by-the-day-from-a-prepaid-balance.md, standards/STD-036-one-account.md, system/SYS-008-the-account.md]
related: ["ADR-070", "MIS-169", "MIS-177", "MIS-180", "MIS-184", "STD-036", "SYS-008", "DBT-022"]
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-189 — The Oracle sees the till's money

> **Summary:** An Oracle-only screen shows a month's money collected against
> consumed, client balances, the cross-check with the payment provider, and
> manual adjustments with who and why.
> **Epistemic:** Whether the till's money matches the payment processor's.
> **Pragmatic:** The Oracle closes each month knowing the ledger and Stripe
> agree, and corrects a balance by hand with the reason written.
> **Audience:** Agents · Oracles


---

## 1. Story

As an Oracle, I want to see the till's money and any manual adjustment, so
that I can check the books match the payment provider.

---

## 2. Scope

- **The month:** for a chosen month, collected (net and VAT), consumed, the
  client balances (collected and not yet consumed: advances, whose account
  the gestoría confirms, `DBT-022`), and the cross-check with Stripe's
  balance report for the same month — it matches, or each difference is
  listed.
- **The accounts,** with their state: normal, low, at zero, kept for free,
  deleted.
- **An adjustment by hand** needs a reason and writes a line with who and
  why (`MIS-177`); nobody but an Oracle can make one.
- These figures feed the house's one account, where each month's top-ups
  and consumption enter as lines (`STD-036`, `SYS-008`).
- Dates are the ledger's UTC days, and every hour is shown in the viewer's
  own zone, computed from UTC (`ADR-070`).

Out of scope: refunds, which an Oracle makes in Stripe's dashboard
(`ADR-070`); the prices, which are `MIS-184`.

---

## 3. Acceptance criteria

- [ ] The till screen shows, for any month, collected, consumed and client
  balances, and says whether the ledger matches Stripe's report for that
  month, listing each difference. Today: the till's ledger exists
  (`MIS-177`), no top-up can reach it before Stripe is wired (`MIS-180`),
  and no screen reads it.
- [ ] An adjustment by hand needs a reason and writes a line naming who and
  why, and the till refuses one from anyone who is not an Oracle. Today:
  the ledger takes an adjustment only with who and why, and nothing can
  write one.

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 3. Why: one Oracle-only screen and one adjustment action, with
  judgement in the cross-check with Stripe.
- Process: Sonnet, about $5.00, by comparison with MIS-0255 (weight 3,
  $5.00, 23 minutes, budgeted).

**Time — how much work there is**
- 23 minutes, by the same comparison.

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
