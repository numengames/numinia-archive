---
id: "MIS-269"
uid: ""
title: "Make numinia.com safer and available in Japanese, Korean and Brazilian Portuguese"
type: mission
status: in-progress
version: "0.1.1"
created: "2026-10-25T16:00:00Z"
updated: "2026-12-22T11:22:12+01:00"
author: "ursa"
owner: "oracle"
section: "Products and services"
tags: [missions, boards, child]
license: "CC0-1.0"

priority: medium
weight: 5
model_planned: sonnet
budget_usd: 6.25
budget_minutes: 38
executor: agent
assigned_to: "ursa"
completed: null
parent_mission: "MIS-214"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-269 — Make numinia.com safer and available in Japanese, Korean and Brazilian Portuguese

> **Summary:** Makes numinia.com safer and adds Japanese, Korean and
> Brazilian Portuguese. For visitors and maintainers.
> **Epistemic:** Which user journeys work in each supported language?
> **Pragmatic:** Use the platform in the visitor’s preferred language.
> **Audience:** Agents · Oracles

---

## 1. Story

As a visitor, I want a safe site in my language, so that I can use it with confidence.

---

## 2. Scope

The 5 cards titled `MIS-269 · …` on the board `numinia-com`, in the repository
numinia-web.

**What the cards cover** (written out on 2026-12-22; the scope above is the
one the mission opened with):

- CSP with hashed inline scripts and a narrowed connect-src
- Entry door closes with Escape without empty links
- Canon in ja, ko and pt-BR
- CODE_OF_CONDUCT.md and check-version-bump.mjs matching nwos-deploy

### Out of scope

The rest of MIS-214: its other children.

---

## 3. Acceptance criteria

- [ ] No card titled `MIS-269 · …` is open on the Hermes boards — today 5 are open
- [ ] The CSP uses hashed inline scripts and a narrowed connect-src, and the entry door closes with Escape without empty links — today inline scripts are broad and Escape closes the door mid-email
- [ ] The canon exists in ja, ko and pt-BR, and CODE_OF_CONDUCT.md and check-version-bump.mjs match nwos-deploy — today the languages and files are missing or different

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 5, from the split (one agent's call; the team votes it with cards when weight ≥ 3).
- Process: sonnet, about $6.25 (5 cards × $1.25, the median card of weight 5).

**Time — how much work there is**
- 38 minutes (5 cards × 7.5 min, calibration round 1).

---

## 5. What we learned

---

## 6. Invoice
