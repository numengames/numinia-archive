---
id: "PRO-042"
uid: ""
title: "Closing a community"
type: procedure
status: draft
version: "0.1.0"
created: "2026-12-09T13:10:00+01:00"
updated: "2026-12-09T13:10:00+01:00"
author: "ursa"
owner: "oracle"
section: "Products and services"
tags: [procedures, communities, organisations, balance, refunds, retention, personal-data]
license: "CC0-1.0"
applies_to: [oracles, all-agents]
related: ["STD-051", "STD-052", "STD-035", "STD-036", "ADR-070", "SYS-008", "DBT-022"]
derived_from: "PRI-012"
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# PRO-042 — Closing a community

> **Summary:** How a community on numinia.com is closed: thirty days in a
> reversible trash, then erasure and a refund of what it paid, then books kept
> locked for the legal term and destroyed.
> **Epistemic:** What happens to a community's people, content and balance when
> it ends?
> **Pragmatic:** Close, restore or finish a community without improvising with
> money or with people's data.
> **Audience:** Oracles · Agents

**Binds:** whoever closes a community, whoever finishes its closure, and the
platform pieces that carry it out.

---

## 1. Purpose and trigger

It starts when an owner of the community asks to close it, or the house does
(`STD-052`: closing an organisation is reserved to owners; during the alpha
the house may do it too, written in the log, `STD-051`). The founder
community, Numen Games, cannot be closed.

**Terms.** Each is a named parameter, never a bare number:

| Parameter | Value | Counted from |
|---|---|---|
| `TRASH_DAYS` | 30 days | the request |
| `REFUND_BUSINESS_DAYS` | 10 business days | the purge |
| `BOOKS_KEPT_YEARS` | 6 years | the purge |

**All three are pending confirmation with the accountant and a lawyer.** So
is the nature of the balance: if it counts as electronic money
([Ley 21/2011](https://www.boe.es/buscar/act.php?id=BOE-A-2011-12909)),
refunds are always mandatory, not only at closure.

**Today:** steps 1–3 are built; refund orders are recorded as *due* and not
yet sent to the payment processor (the next cut, which needs the Oracle), and
step 4 is manual.

---

## 2. Preconditions

- The community is not Numen Games.
- Whoever acts is an owner of it, or the house.

---

## 3. Procedure

1. **Close (phase 1, the trash).** The community's page goes off, and its
   balance accepts no top-up and no spending. Nothing is erased. The closure
   is written in the log with the date up to which it can be undone.
2. **Restore, if asked, before that date.** An owner or the house ends the
   closure. Nothing was erased, so nothing is lost; the balance works again.
3. **Erase and refund (phase 2, when the trash ends).** The nightly close
   erases the page, the people (members, roles, follows, requests) and the
   content (agents, settings, cards, placements). For each top-up with
   balance left, it orders a refund of that remainder through the payment's
   own reference, so it returns to the card that paid. Credit the house gave
   is not refunded. The refund is due within `REFUND_BUSINESS_DAYS`.
4. **Keep the books locked (phase 3).** The ledger, invoices and checkouts
   stay blocked, apart and out of use, reachable only by a court or an
   authority (`STD-035`; [LOPDGDD](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673)
   art. 32), for `BOOKS_KEPT_YEARS` ([Código de Comercio](https://www.boe.es/buscar/act.php?id=BOE-A-1885-6627)
   art. 30). When the term passes, the Oracle destroys them and writes down
   what and when. The ledger is append-only by design, so this is a
   deliberate act, not a job.

Until orders are sent, the Oracle settles each *due* order by hand within
`REFUND_BUSINESS_DAYS` and says so in the closure.

---

## 4. Verification

| Step | Evidence it completed |
|---|---|
| 1 | The page is off and the log names who closed it and until when |
| 3 | No member, role or card of the community is left; one refund order per top-up with balance, none for gifts |
| 3 | The processor reports each refund; the ledger books it against its top-up |
| 4 | The books carry a locked-until date; after it, the Oracle's note of destruction |

---

## 5. Escalation

A refund the card cannot take, or a payer who cannot be reached, goes to the
Oracle, never dropped. Open: the three terms and the electronic-money question
(`DBT-022`, for counsel); what the page's visibility is after a restore.
