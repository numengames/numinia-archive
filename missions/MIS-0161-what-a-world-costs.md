---
id: "MIS-161"
uid: ""
title: "What a world costs: a cost model by piece — machine share, hours on, voice, agents, event boost — before any public price"
type: mission
status: todo
version: "0.1.2"
created: "2026-10-10T12:00:00+02:00"
updated: "2026-12-22T09:30:00Z"
author: "ursa"
owner: "oracle"
section: "Products and services"
tags: [virtual-worlds, hosting, pricing, cost-model, pay-as-you-go, offers]
license: "CC0-1.0"

priority: medium
weight: 5
model_planned: sonnet
budget_usd: 6.25
budget_minutes: 38
effort: S
executor: hybrid
assigned_to: null
completed: null

depends_on: ["MIS-156"]
requires_owner_approval: true
context: "2026-10-10T12:00:00+02:00"
paths: [operations/OPS-012-training-the-offer.md, designs/]
related: ["MIS-156", "MIS-159", "OPS-012", "OPS-018"]
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-161 — What a world costs

> **Summary:** Writes a cost model by piece (machine share, hours on, voice,
> agents, event boost) with worked examples, so offers can charge by use
> before any public price.
> **Epistemic:** numen.games/hosting sells two plans (shared or own
> server) by monthly fee. The model underneath is missing; without it
> "pay as you go" cannot be measured or shown in the Worlds room.
> **Pragmatic:** A design page with costs, no public price. Prices stay the
> Oracle's call (`OPS-012`'s floor rule); the page gives him the numbers.
> **Audience:** Oracles

---

## 1. Story

As an Oracle, I want the house's real cost of each piece of a world written
down, so that I can set prices that charge by use.

---

## 2. Scope

- A design page: the pieces, each with its unit (machine-month share,
  world-hour on, voice-minute or voice-room-hour, agent-hour, boost-day),
  the house's cost per unit from OVH and LiveKit price lists, and how a
  world's monthly cost is computed from its order and its on/off history.
- The fields an order needs for the model (`size` or machine class, `voice`,
  `agents`) proposed as a change to numinia-assets' order shape, for the
  room to show and the reconciler to apply later.
- How the offer page's two plans map onto the model.

Out of scope: any public price; billing or invoicing; changing the offer
page; metering code (a later mission once the model stands).

---

## 3. Acceptance criteria

- [ ] The design page lists every piece with a unit, a source for its cost
  and a date. Today: no such page.
- [ ] Worked example: the cost of one world on a shared machine, on 24/7 for
  a month, and the same world on 40 hours, both computed from the page.
  Today: not computable.
- [ ] The order fields are proposed as a pull request on numinia-assets'
  README and test, not merged until the Oracle accepts the model. Today: no
  fields.

---

## 4. Budget

Estimated on 2026-12-22 by one agent while documenting the card; not sealed
by the estimators.

**Weight — how much thinking it needs**
- Card: 5 «sube el nivel». A cost model needs judgement on units, sources
  and how they combine.
- Process: sonnet, about $6.25 (compared with MIS-256, budgeted: a written
  deliverable, weight 5, $6.25).

**Time — how much work there is**
- 38 minutes. Over 30: split before starting.
- Like: MIS-256, budgeted at 38 minutes.
- Biggest risk: price lists that give no clear cost per unit.

---

## 5. What we learned

Nothing yet: the mission has not closed.

### Closure

*(Fill when the mission closes.)*

---

## 6. Invoice

Not measured yet.
