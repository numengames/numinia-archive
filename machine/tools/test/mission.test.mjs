// SPDX-FileCopyrightText: 2026 Numen Games S.L.
// SPDX-License-Identifier: MIT
//
// mission.test.mjs — an incomplete card is refused, and the refusal names the gap.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../scripts/lib/frontmatter.mjs';
import { gaps, main, noComments } from '../mission.mjs';

const DIR = path.join(ROOT, 'machine', 'templates');
const EXAMPLE = path.join(DIR, 'MIS-TEMPLATE-EXAMPLE.md');
const example = readFileSync(EXAMPLE, 'utf8');
const blank = readFileSync(path.join(DIR, 'MIS-TEMPLATE.md'), 'utf8');
const swap = (from, to) => {
  assert.ok(from instanceof RegExp ? from.test(example) : example.includes(from), `the example holds ${from}`);
  return example.replace(from, to);
};

test('the example can start', () => assert.deepEqual(gaps(example), []));

test('the blank template cannot: its own words count as empty', () => {
  const g = gaps(blank).join('\n');
  for (const k of ['title', 'requested_by', 'Pragmatic value', 'Hypothesis', 'Scope', 'Acceptance', 'Money', 'Biggest risk'])
    assert.match(g, new RegExp(k));
});

test('each missing piece is named', () => {
  const cases = [
    [/requested_by:.*\n/, '', /requested_by is empty/],
    [/budget_tokens:.*/, 'budget_tokens: 0', /budget_tokens must be a number/],
    [/budget_minutes: 30/, 'budget_minutes: 40', /over 30, split/],
    [/^weight: 8/m, 'weight: 13', /weight "13" cannot start/],
    [/so that I can move/, 'and I move', /Story: write/],
    [/paths:.*\n/, '', /paths is empty/],
    [/ — check: a person with goggles[^\n]*/, '', /number 2 does not say "check:"/],
    [/ {2}- Validated by:[^\n]*\n/, '', /Validated by is empty/],
    [/- Card: 8[\s\S]*?higher card\./, '- Card: 8, mine.', /sealed by the estimators/],
    [/- \[x\][\s\S]*?(?=\n---)/, '', /there is none/],
  ];
  for (const [from, to, want] of cases) {
    const g = gaps(swap(from, to));
    assert.equal(g.length, 1, `${want}: ${g.join(' | ')}`);
    assert.match(g[0], want);
  }
});

test('weight 2 needs no round of estimators', () => {
  assert.deepEqual(gaps(swap(/^weight: 8/m, 'weight: 2').replace('sealed in round 2', 'round 0')), []);
});

test('closing asks for every measured row', () => {
  // The example was closed before direction and people's time were measured.
  assert.deepEqual(gaps(example, { close: true }), [
    'Invoice: — direction and review has no measured figure', "Invoice: People's time has no measured figure"]);
  const full = example.replace('| not budgeted | not measured then |', '| $1.00 | opus · $1.20 · 900 tokens |')
    .replace('| — | not measured then |', '| — | 4 min |');
  assert.deepEqual(gaps(full, { close: true }), []);
  assert.match(gaps(full.replace('- [x]', '- [ ]'), { close: true }).join(), /not ticked/);
});

test('closing asks for the result and what is left', () => {
  const extra = (card) => gaps(card, { close: true }).filter((g) => !g.startsWith('Invoice'));
  assert.deepEqual(extra(example), []);
  assert.deepEqual(extra(swap(/> \*\*Result:.*\n/, '')), ['Result: is empty']);
  assert.deepEqual(extra(swap(/### What is left\n[\s\S]*?(?=\n---)/, '')), ['What is left: is empty, write "Nothing." when nothing is']);
  assert.deepEqual(extra(swap(/- \[ \] Try it[\s\S]*?(?=\n---)/, 'Nothing.\n')), []);
});

test('the command exits 0, 1 or 2', () => {
  const quiet = () => {};
  assert.equal(main(['check', EXAMPLE], quiet), 0);
  assert.equal(main(['check', EXAMPLE, '--close'], quiet), 1);
  assert.equal(main(['check'], quiet), 2);
  assert.equal(main(['check', EXAMPLE, '--wat'], quiet), 2);
});

test('comments leave nothing behind, nested or unclosed', () => {
  assert.equal(noComments('a<!-- x -->b<!-- y\nz -->c'), 'abc');
  assert.ok(!noComments('<!<!-- x -->-- a <!-- <!-- b --> c <!-- d').includes('d'));
  assert.equal(noComments('a <!-- never closed'), 'a ');
});
