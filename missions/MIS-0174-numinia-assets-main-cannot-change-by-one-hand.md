---
id: "MIS-174"
uid: ""
title: "numinia-assets' main cannot change by one hand: one approval from someone other than the last pusher, stale approvals dismissed, the CI check required, no bypass"
type: mission
status: todo
version: "0.1.3"
created: "2026-10-12T16:58:38+02:00"
updated: "2026-12-22T18:06:50+01:00"
author: "ursa"
owner: "oracle"
section: "Technology"
tags: [fleet, supply-chain, branch-protection, code-review, numinia-assets]
license: "CC0-1.0"

priority: low
weight: 1
model_planned: haiku
budget_usd: 0.34
budget_minutes: 2
effort: XS
executor: human
assigned_to: null
completed: null

requires_owner_approval: true
context: "2026-10-12T16:58:38+02:00"
paths: [standards/STD-015-engineering-checks.md]
related: ["MIS-173"]
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-174 — numinia-assets' main cannot change by one hand

> **Summary:** Tightens the rule on numinia-assets' main so no single account
> can merge: one other reviewer, stale approvals dismissed, the build check
> required, no bypass.
> **Epistemic:** Who must agree before the recipe's `main` can change.
> **Pragmatic:** With `MIS-173`'s pin, a change reaches a machine only after
> a second person approved it and the tests passed.
> **Audience:** Agents · Oracles

---

## 1. Story

As an engine maintainer, I want changes to main to need an independent
approval and a green check, so that no one hand can change what every fleet
machine installs.

---

## 2. Scope

- **Deferred by the Oracle on 2026-10-12:** "it can wait; there are more
  relevant things now".
- **The rule on numinia-assets' `main`**, ruleset 23865799, set by the
  Oracle in GitHub's settings: one approving review, from someone other than
  the last pusher; approvals dismissed when new commits arrive; the CI check
  `build` required; nobody allowed to bypass it.
- **Who reviews the Oracle's own pull requests there** is named when the
  mission opens.
- The house's own standard already asks for part of it: `STD-015` ARC-002, a
  pull request and status checks required on `main`, read by OpenSSF
  Scorecard's Branch-Protection check.

### Standards to select when the mission opens (not the selection)

| Area | What it covers here | Candidates |
|---|---|---|
| Who may change the main line | the rule on `main` | GitHub rulesets (required review, last-push approval, required checks, no bypass); OpenSSF Scorecard's Branch-Protection and Code-Review checks, which numinia-assets already runs |

The choice and its reason go in this mission's execution log.

Out of scope: the rules of any other repository; signing commits; the pin
of what a machine installs (`MIS-173`).

---

## 3. Acceptance criteria

- [ ] numinia-assets' rule on `main` requires one approving review from
  someone other than the last pusher, dismisses stale approvals, requires the
  check `build`, and lets nobody bypass it. Today: ruleset 23865799 requires
  a pull request with 0 approvals, keeps stale approvals and requires no
  status check (read from `GET /repos/numengames/numinia-assets/rules/branches/main`
  on 2026-10-12).
- [x] numinia-assets' public OpenSSF Scorecard reads Branch-Protection 6 or
  more out of 10. Today: 3 out of 10, "branch protection is not maximal on
  development and all release branches" (its scan of 2026-10-12, at
  `f3de8dd`).

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 1, one agent's estimate, no round.
- Why this card: a known setting in GitHub, set by a person, verified with
  one API call.
- Process: haiku, about $0.34 (compared with MIS-282 and MIS-279 (weight 1,
  $0.34, 2 min, budgeted, not closed); an estimate, not a measured cost).

**Time — how much work there is**
- 2 minutes.
- Like: MIS-282 and MIS-279 (weight 1, $0.34, 2 min, budgeted, not closed).
- Biggest risk: naming who reviews the Oracle's own pull requests; the
  Scorecard reading only changes at its next scan.

Estimated on 2026-12-22 by one agent while documenting the card; not sealed
by the estimators.

---

## 5. What we learned

### Evidence, 2026-12-22

Read without credentials from ruleset `23865799`: one approval, last-push
approval, stale approvals dismissed, code-owner review, `build` required.
Scorecard Branch-Protection reads 8 (scan of 2026-12-21). Not provable without
an administrator: that the bypass list is empty.

---

## 6. Invoice

Not measured yet.
