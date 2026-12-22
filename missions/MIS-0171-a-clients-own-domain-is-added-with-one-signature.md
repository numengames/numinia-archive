---
id: "MIS-171"
uid: ""
title: "A client's own domain is added with one signature: the machine serves it once the name points at it, and nobody logs into the machine"
type: mission
status: todo
version: "0.1.2"
created: "2026-10-12T16:48:26+02:00"
updated: "2026-12-22T09:30:00Z"
author: "ursa"
owner: "oracle"
section: "Technology"
tags: [virtual-worlds, hosting, fleet, dns, custom-domains, tls, numinia-web]
license: "CC0-1.0"

priority: medium
weight: 5
model_planned: sonnet
budget_usd: 6.25
budget_minutes: 38
effort: M
executor: hybrid
assigned_to: null
completed: null

requires_owner_approval: true
context: "2026-10-12T16:48:26+02:00"
paths: [system/SYS-014-the-worlds-fleet-as-wired.md]
related: ["MIS-169"]
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-171 — A client's own domain is added with one signature

> **Summary:** The Oracle's signature on a world's creation authorises a
> client's own domain; the machine serves it once the name points at it, with
> nobody logging into the machine.
> **Epistemic:** Which names a machine serves, who allowed each one, and
> whether the machine can answer for it.
> **Pragmatic:** A client's world opens at the client's own address with no
> SSH session.
> **Audience:** Agents · Oracles · Clients

---

## 1. Story

As a world owner, I want my own domain added to my world with one
signature, so that visitors reach it at my address.

---

## 2. Scope

- **The signature authorises the name.** A `CreateWorld` whose address is
  outside the house's zones is accepted when it is signed by an Oracle on
  that machine; the address is already part of what is signed. Whether the
  machine's list of client domains stays, written by the reconciler from
  signed requests, or goes, is decided when the mission opens.
- **The name points here before anything is asked.** The machine writes the
  world's site into its Caddyfile only when the name resolves in public DNS
  to the machine's own address. Until then the world waits as *waiting for
  DNS*, and the reconciler looks again on every run. No certificate is
  requested for a name the machine cannot serve: such a request fails the
  certificate authority's check and, repeated, runs into its limits.
- **What the client is told:** the room shows the record to set — type,
  name, value — with a Copy button, and the world's state until the name
  points at the machine; the world's card says the same afterwards.
- **What the machine says:** a world waiting for its name shows so at the
  door, like any other phase.

#### Standards to select when the mission opens (not the selection)

| Area | What it covers here | Candidates |
|---|---|---|
| Custom domains | the order of the steps | the custom-domain flow of hosting platforms (Vercel, Netlify, GitHub Pages): the client points the DNS, the platform verifies it, then issues HTTPS |
| Proving the name | before any certificate | a lookup of the name's A, AAAA or CNAME records against the machine's address; a TXT record that proves control of the name |
| The certificate | HTTPS for the client's name | ACME (RFC 8555) through Caddy, as today; Caddy's on-demand TLS with an `ask` endpoint that approves each name |

The choice and its reason go in this mission's execution log.

Out of scope: giving an existing world a second address, or moving it from
its test address to the client's — an edit of its order, which no request
makes today; the client's DNS itself; mail or any other record on the
client's domain.

---

## 3. Acceptance criteria

- [ ] A world created with one signature at a domain outside numinia.com and
  numen.games opens over HTTPS at that address once its DNS points at the
  machine, and nobody logged into the machine. Today: such a domain is
  refused unless it is listed in `/etc/fleet/domains` on the machine,
  "written by an Oracle" there (numinia-assets `reconcile.py`); neither the
  door, the reconciler nor the bootstrap writes that file.
- [ ] While the name does not resolve to the machine, its Caddyfile has no
  site for it and no certificate was requested for it, and the room and the
  door show the world as waiting for its name. Today: the reconciler writes a
  site for every running world, with no lookup of its name.
- [ ] The room's *New world* accepts a client's domain and shows the record
  to set. Today: it offers only names under the two house zones
  (numinia-web `WORLD_ZONES`, `numinia.com` and `numen.games`).

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 5, not sealed by a round of estimators.
- Why this card: signature authorisation, a DNS check before any
  certificate and a waiting state shown in the room and at the door.
- Process: sonnet, about $6.25.

**Time — how much work there is**
- 38 minutes.
- Like: MIS-261 (in progress; card 5, sonnet, $6.25, 38 min) and MIS-269
  (in progress; card 5, sonnet, $6.25, 38 min). These are budgets, not
  measured costs.
- Over 30 minutes: the template asks to split it into more missions.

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
