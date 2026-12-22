---
id: "MIS-154"
uid: ""
title: "Audit the three live sites against the design system and bring them to it"
status: todo
priority: high
weight: 8
model_planned: sonnet
budget_usd: 15.00
budget_minutes: 90
effort: L
guild: "Alchemists"
section: "Brand and marketing"
executor: hybrid
assigned_to: null
completed: null

type: mission
version: "0.1.7"
created: "2026-09-24T17:00:00+02:00"
updated: "2026-12-22T10:11:24Z"
author: "ursa"
owner: "oracle"
tags: [design-system, audit, web, day-night, four-sites]
license: "CC0-1.0"

requires_owner_approval: true
context: "2026-09-24T17:10:00+02:00"
paths: [standards/STD-008-design-tokens.md, standards/STD-023-design-values.md, designs/DES-009-web-pieces.md, standards/STD-032-the-design-system.md]
---

<!--
SPDX-FileCopyrightText: 2026 Numen Games S.L.
SPDX-License-Identifier: CC0-1.0
-->

# MIS-154 — Audit the three live sites against the design system and bring them to it

> **Summary:** Checks the three live public sites against every rule of the
> design system, reports the result in one table, and fixes each site,
> starting with day and night mode.
> **Epistemic:** Where the three sites stand against the design system, rule
> by rule, measured and not assumed.
> **Pragmatic:** A report the Oracle reads in five minutes and one pull
> request per site that closes its gaps.
> **Audience:** Agents · Oracles

---

## 1. Story

As an Oracle, I want the three live sites audited rule by rule against the design
system and then fixed, so that they all follow it, day and night mode
included.

---

## 2. Scope

The three live public sites and their repositories (numinia.org left the
mission on 2026-12-22, when the Oracle deprecated it):

| Site | Repository | Package manager |
|---|---|---|
| numinia.com | `numengames/numinia-web` | npm workspaces + turbo |
| numen.games | `numengames/numengames-web` | pnpm via corepack |
| nwos.numen.games | `numengames/nwos-deploy` | npm |

**The rules** are the sixteen of `standards/STD-008-design-tokens.md`
(DSN-001 to DSN-016), with their closed lists in `STD-023` and the web recipe
in `DES-009`, all in `numengames/numinia-archive`.

**Phase 1 — audit, one report.** For every site and every rule: *holds*,
*fails* (with the evidence: file and line, or URL and what it shows), or
*cannot tell* (and why). Check in the source, not only the served page. At
least:

- **DSN-016, day and night.** The switch exists among the bar's utilities;
  the icon shows where a tap leads (sun → day, moon-stars → night); the page
  follows the device until the visitor chooses; the choice is kept under
  `numinia-modo` and applied before painting (no flash on reload);
  `data-modo` on `<html>`, absent = Nocturno; both modes pass AA.
  **numinia.com is the reference implementation** — read how it does it
  before touching the others, and copy it rather than invent.
- **DSN-001 / DSN-010, closed palette.** Every hex in the source is one of
  `STD-023` or the kit's tokens. Tailwind defaults (`#22C55E`, `#3B82F6`,
  `#A855F7`, `#F97316`…) are a fail.
- **DSN-002, fonts** self-hosted; **DSN-004, icons** Phosphor from the house
  subset, no thin, no duotone; **DSN-003**, space and radii on the scale.
- **DSN-012, motion** — every animation is one of the fifteen.
- **DSN-013 footer, DSN-014 favicon + title + share card, DSN-015 storage**
  — these have CI checks in some repos; say which run where.
- **DSN-009** — the kit installed from the package, not copied.

Output of phase 1: `reports/RPT-NNN-four-sites-design-audit.md` (use the
template in `machine/templates/RPT-TEMPLATE.md`), one table with rules as
rows and sites as columns, and under it, per site, the fails ranked by what
a visitor notices first.

**Phase 2 — fix, one PR per site.** Day and night first on each site that
lacks it, then the fails in the report's order.

### Out of scope

- numinia.org, deprecated by the Oracle on 2026-12-22.
- Writing new rules or changing `STD-008`/`STD-023`. A rule that looks wrong
  goes in the report as a finding for the Oracle, not into a change.
- Sound (the files from Fernando come later, into `numinia-assets`).
- Redesigning pages. This mission brings sites to the system; it does not
  change the system.

### Prompt for the session that runs this

> Paste this as the first message of a new session.

```
Vamos a revisar que las tres webs vivas cumplen el sistema de diseño y a
arreglarlas. La misión está escrita en numinia-archive:
missions/MIS-0154-four-sites-design-audit.md — léela entera antes de nada.

Las reglas de sí o no son las dieciséis
de standards/STD-008-design-tokens.md; la más nueva, DSN-016, dice que
todas las webs tienen modo día y noche con el botón de sol y luna, y hoy
solo lo tiene numinia.com — úsala de referencia.

Primero la auditoría: una tabla de reglas por webs con lo que cumple, lo
que falla y la prueba, en un informe en reports/. Enséñamelo antes de
tocar nada. Después, un PR por web, empezando por el día y la noche.
Explícamelo en castellano y claro: qué veré en cada web cuando esté hecho.
```

---

## 3. Acceptance criteria

- [ ] `reports/RPT-NNN-four-sites-design-audit.md` exists with a verdict for
  each of the 16 rules × 3 sites and the evidence for every fail.
  *(Today: no such report.)*
- [ ] On each of the three sites, a Playwright run clicks the mode switch,
  finds `data-modo="diurno"` on `<html>`, reloads and still finds it, and
  the icon has swapped. *(Today: passes only on numinia.com.)*
- [ ] `grep -rEo '#[0-9A-Fa-f]{6}' src` in each site's source returns only
  values present in `machine/packages/design-kit/sistema.tokens.json`, or
  each remaining one is listed in the report with its reason.
  *(Today: not measured.)*
- [ ] Each fix is a PR with its checks green, one per repository.

---

## 4. Budget

**Weight — how much thinking it needs**
- Card: 8, one agent's estimate, no round.
- Why this card: the audit is wide but mechanical; the day mode on
  numinia.org and telling a real fail from a tolerated one take judgement,
  with an opus rescue.
- Process: sonnet, about $15.00 (compared with MIS-250 and MIS-245 (weight
  8, $15.00, 90 min, budgeted, not closed); an estimate, not a measured
  cost).

**Time — how much work there is**
- 90 minutes.
- Like: MIS-250 and MIS-245 (weight 8, $15.00, 90 min, budgeted, not
  closed).
- Biggest risk: the day mode of numinia.org; 90 minutes is well over 30, so
  it should be split (audit, then one mission per site).

Estimated on 2026-12-22 by one agent while documenting the card; not sealed
by the estimators. The estimate still counts numinia.org, which left the
mission later that day; it has not been redone.

---

## 5. What we learned

Nothing yet: the mission has not closed.

*(Fill when the mission closes.)*

---

## 6. Invoice

Not measured yet.
