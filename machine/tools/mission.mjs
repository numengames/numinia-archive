#!/usr/bin/env node
// SPDX-FileCopyrightText: 2026 Numen Games S.L.
// SPDX-License-Identifier: MIT
/**
 * mission.mjs — a mission does not start with an incomplete card.
 *
 *   node machine/tools/mission.mjs check <file>           # before starting
 *   node machine/tools/mission.mjs check <file> --close   # before asking for review
 *
 * Exit 0 when the card is complete, 1 with one line per gap, 2 on bad usage.
 * The contract is machine/templates/MIS-TEMPLATE.md: a line still written as
 * the template wrote it counts as empty. It is run by hand on one card, not by
 * run-checks.mjs, so cards opened before these fields existed stay valid.
 *
 * WHAT THIS TOOL DOES NOT CHECK: see machine/scripts/blind-spots.json, "mission".
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, parseFM, stripFM } from '../scripts/lib/frontmatter.mjs';
import { declareBlindSpots } from '../scripts/lib/blindness.mjs';

const TEMPLATE = path.join(ROOT, 'machine', 'templates', 'MIS-TEMPLATE.md');
const TEXT = ['title', 'owner', 'requested_by', 'section', 'model_planned'];
const NUMBERS = ['agents_planned', 'budget_tokens', 'budget_usd', 'budget_minutes'];
const DECK = ['0', '1', '2', '3', '5', '8'];
const MAX_MINUTES = 30;

const flat = (s) => s.replace(/\s+/g, ' ').trim();
/** The text outside HTML comments. One that never closes hides the rest, as it does on the page. */
export const noComments = (s) => s.split('<!--').map((part, i) => {
  if (i === 0) return part;
  const end = part.indexOf('-->');
  return end < 0 ? '' : part.slice(end + 3);
}).join('');

/** The body of the numbered section whose heading starts with `name`. */
function section(body, name) {
  const m = new RegExp(`(?:^|\\n)## \\d+\\. ${name}[^\\n]*\\n([\\s\\S]*?)(?=\\n## \\d+\\. |$)`).exec(body);
  return m ? m[1] : '';
}

/** The text after `label:`, with its wrapped lines, up to the next item or blank line. */
function labelled(text, label) {
  const m = new RegExp(`^\\s*- \\**${label}:\\**[ \\t]*([^\\n]*(?:\\n(?!\\s*- |\\s*\\n)[^\\n]*)*)`, 'm').exec(text);
  return m ? flat(m[1]) : '';
}

/** Every gap of a card, as sentences. An empty list means it can start (or close). */
export function gaps(card, { close = false, template = readFileSync(TEMPLATE, 'utf8') } = {}) {
  const out = [];
  const fm = parseFM(card) ?? {};
  const blank = parseFM(template);
  const body = noComments(stripFM(card));
  const blankBody = noComments(stripFM(template));

  for (const k of TEXT) {
    const v = String(fm[k] ?? '').trim();
    // section and model_planned hold real vocabulary in the template
    if (!v || v === 'null' || (!['section', 'model_planned'].includes(k) && v === String(blank[k]))) out.push(`header: ${k} is empty`);
  }
  for (const k of NUMBERS) if (!(Number(fm[k]) > 0)) out.push(`header: ${k} must be a number above 0`);
  if (Number(fm.budget_minutes) > MAX_MINUTES) out.push(`header: budget_minutes is over ${MAX_MINUTES}, split the mission`);
  const paths = [fm.paths ?? []].flat().map(String).filter((p) => p && p !== 'null' && ![blank.paths].flat().includes(p));
  if (!paths.length) out.push('header: paths is empty, say where the work starts');
  const weight = String(fm.weight ?? '');
  if (!DECK.includes(weight)) out.push(`header: weight "${weight}" cannot start; 13 and above is split, inf and ? are not ready`);

  const filled = (sec, label) => {
    const v = labelled(section(body, sec), label);
    if (!v || v === labelled(section(blankBody, sec), label)) out.push(`${sec}: ${label} is empty`);
    return v;
  };

  const story = flat(section(body, 'Story'));
  if (!/\bAs (a|an|the) .+ I want .+ so that /.test(story) || /\{[^}]+\}/.test(story)) out.push('Story: write "As a …, I want …, so that …"');
  for (const l of ['Pragmatic value', 'Epistemic value', 'Hypothesis', 'Validated by']) filled('Story', l);

  const scope = flat(section(body, 'Scope'));
  if (!scope || scope === flat(section(blankBody, 'Scope'))) out.push('Scope: is empty');

  const boxes = (s) => [...section(s, 'Acceptance').matchAll(/^- \[[ x]\] (.+(?:\n +\S.*)*)/gm)].map((m) => flat(m[1]));
  const own = boxes(body).filter((b) => !boxes(blankBody).includes(b));
  if (!own.length) out.push('Acceptance criteria: there is none');
  own.forEach((b, i) => {
    for (const word of ['today', 'check']) if (!new RegExp(`\\b${word}: \\S`).test(b)) out.push(`Acceptance criteria: number ${i + 1} does not say "${word}:"`);
  });

  const card_ = filled('Budget', 'Card');
  if (Number(weight) >= 3 && !/round [12]\b/i.test(card_)) out.push('Budget: weight 3 and above is sealed by the estimators in round 1 or 2');
  for (const l of ['Why this card', 'Process', 'Tokens', 'Money \\(API price\\)', 'Like', 'Biggest risk']) filled('Budget', l);

  if (close) {
    const result = (s) => flat((/^> \*\*Result:\*\*((?:.*)(?:\n> (?!\*\*).*)*)/m.exec(s)?.[1] ?? '').replace(/\n> /g, ' '));
    if (!result(body) || result(body) === result(blankBody)) out.push('Result: is empty');
    const left = (s) => flat(/\n### What is left\n([\s\S]*?)(?=\n---|\n### |$)/.exec(section(s, 'What we learned'))?.[1] ?? '');
    if (!left(body) || left(body) === left(blankBody)) out.push('What is left: is empty, write "Nothing." when nothing is');
    for (const l of ['What was done', 'What diverged, and why', 'For the next similar mission']) filled('What we learned', l);
    const invoice = section(body, 'Invoice');
    for (const row of ['Time', 'Tokens', 'Money \\(API price\\)', '— agents', '— direction and review', "People's time"]) {
      const cells = new RegExp(`^\\| ${row} \\|([^|\\n]*)\\|([^|\\n]*)\\|`, 'm').exec(invoice);
      if (!cells || !/\d/.test(cells[2])) out.push(`Invoice: ${row.replaceAll('\\', '')} has no measured figure`);
    }
    filled('Invoice', 'Evidence');
    if (own.length && section(body, 'Acceptance').match(/^- \[ \]/m)) out.push('Acceptance criteria: one is not ticked');
  }
  return out.map((l) => l.replaceAll('\\', ''));
}

export function main(argv, log = console.log) {
  const [cmd, ...rest] = argv;
  const files = rest.filter((a) => !a.startsWith('--'));
  const unknown = rest.filter((a) => a.startsWith('--') && a !== '--close');
  if (cmd !== 'check' || files.length !== 1 || unknown.length) {
    log('usage: node machine/tools/mission.mjs check <file> [--close]');
    return 2;
  }
  const found = gaps(readFileSync(files[0], 'utf8'), { close: rest.includes('--close') });
  for (const g of found) log(`  ✗ ${g}`);
  log(found.length ? `${found.length} gaps: the card is not ready` : 'the card is complete');
  declareBlindSpots('mission');
  return found.length ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv.slice(2)));
