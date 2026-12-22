---
id: "MIS-155"
uid: ""
title: "Give Kairos its own GitHub App, installed on the feed only, and take the feed out of Ursa's"
type: mission
status: todo
version: "0.1.2"
created: "2026-10-07T21:57:34+02:00"
updated: "2026-12-22T09:30:00Z"
author: "ursa"
owner: "oracle"
section: "Technology"
tags: [agents, identity, github-app, feed, radar]
license: "CC0-1.0"

priority: medium
weight: 3
model_planned: sonnet
budget_usd: 3.00
budget_minutes: 14
effort: S
executor: hybrid
assigned_to: null
completed: null

requires_owner_approval: true
context: "2026-10-07T21:57:34+02:00"
paths: [agents/kairos/, procedures/PRO-035-watching-for-opportunities.md]
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-155 — Give Kairos its own GitHub App, installed on the feed only, and take the feed out of Ursa's

> **Summary:** Gives Kairos its own GitHub App with write access to the
> archive feed only, so the radar publishes as Kairos and the feed leaves
> Ursa's installation.
> **Epistemic:** Who writes to the feed, under which identity, with which
> permission.
> **Pragmatic:** Each agent signs its own work, and cutting one agent's access
> leaves the other running.
> **Audience:** Agents · People responsible

---

## 1. Story

As an Oracle, I want Kairos to publish the feed with its own narrowly
scoped App, so that its commits are its own and no other agent's access
reaches the feed.

---

## 2. Scope

- A GitHub App for Kairos in the `numengames` organisation, created by the
  person responsible: installable only on this account; repository
  permission *Contents: Read and write* and nothing else; webhook off;
  installed on `numinia-archive-feed` only.
- The radar's publisher on the machine that runs Kairos mints its one-hour
  token from Kairos's App instead of Ursa's, and still writes through the
  contents API, so GitHub signs each commit.
- `numinia-archive-feed` is removed from the installation of Ursa's App
  (`ursa-da-numinia`).
- `agents/kairos/` names the App, its installation and its single permission;
  never a key or a token.

Out of scope: the radar's filter and procedure (`PRO-035`), and any other
agent's identity.

---

## 3. Acceptance criteria

- [ ] A token minted from Kairos's installation lists exactly one repository,
  `numengames/numinia-archive-feed`, and exactly the permissions `contents:
  write` and `metadata: read` (`GET /installation/repositories`; the token
  response's `permissions`). Today: Kairos has no App.
- [ ] The newest radar commit on the feed's `main` is authored by Kairos's
  bot and GitHub marks it Verified (`GET
  /repos/numengames/numinia-archive-feed/commits?path=radar/board.json&per_page=1`).
  Today: authored by `ursa-numinia`, unsigned.
- [ ] A token minted from Ursa's installation does not list
  `numengames/numinia-archive-feed`. Today: it does.
- [ ] `agents/kairos/` names Kairos's App and its one permission, and
  `git grep -nE 'BEGIN .*PRIVATE KEY|ghs_|github_pat_' -- agents/` returns
  nothing. Today: `agents/kairos/` names no App.

---

## 4. Budget

Estimated on 2026-12-22 by one agent while documenting the card; not sealed
by the estimators.

**Weight — how much thinking it needs**
- Card: 3 «criterio de diseño». Permissions and identity need care, but the
  change is narrow and each criterion is a single check.
- Process: sonnet, about $3.00 (compared with MIS-277, budgeted: weight 3,
  $3.00).

**Time — how much work there is**
- 14 minutes.
- Like: MIS-277, budgeted at 14 minutes.
- Biggest risk: waiting for the person responsible to create and install
  the App, which these minutes do not count.

---

## 5. What we learned

Nothing yet: the mission has not closed.

### Closure

*(Fill when the mission closes.)*

---

## 6. Invoice

Not measured yet.
