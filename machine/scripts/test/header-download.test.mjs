#!/usr/bin/env node
// SPDX-FileCopyrightText: 2026 Numen Games S.L.
// SPDX-License-Identifier: MIT
//
// header-download.test.mjs — the bar offers the platform download, and the
// page behind it offers one card per system, never linking a file that is not
// published. The source checks run always; built-page checks need web/dist.
//
// Run: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from '../lib/frontmatter.mjs';

const read = (p) => readFileSync(path.join(ROOT, p), 'utf8');
const built = (p) => path.join(ROOT, 'web', 'dist', p);
const notBuilt = !existsSync(built('index.html')) && 'web/dist not built';
const data = () => import(pathToFileURL(path.join(ROOT, 'web/src/data/downloads.ts')).href);
const main = () => {
  const page = readFileSync(built('download/index.html'), 'utf8');
  return page.slice(page.indexOf('<main'), page.indexOf('</main>'));
};

test('one data file lists Linux, Windows and macOS', async () => {
  const { DOWNLOADS } = await data();
  assert.deepEqual(DOWNLOADS.map((d) => d.id), ['linux', 'windows', 'macos']);
  for (const d of DOWNLOADS) assert.ok(d.url === null || d.url.startsWith('https://'), d.id);
  assert.deepEqual(DOWNLOADS.filter((d) => d.comingSoon).map((d) => d.id), ['macos']);
});

test('without a url the button is disabled and says why', async () => {
  const { downloadAction } = await data();
  const base = { id: 'linux', name: 'Linux', icon: 'linux-logo', url: null };
  assert.deepEqual(downloadAction(base), { enabled: false, label: 'Not published yet' });
  assert.deepEqual(downloadAction({ ...base, comingSoon: true }), { enabled: false, label: 'Coming soon' });
});

test('setting the url alone enables the button', async () => {
  const { downloadAction } = await data();
  const url = 'https://example.org/numinia.tar.gz';
  for (const comingSoon of [false, true]) {
    assert.deepEqual(downloadAction({ id: 'linux', name: 'Linux', icon: 'linux-logo', url, comingSoon }),
      { enabled: true, href: url, label: 'Download for Linux' });
  }
});

test('the bar reads the address of the page from the data file', () => {
  const nav = read('web/src/components/Navigation.astro');
  assert.match(nav, /import \{ DOWNLOAD_HREF \} from "@\/data\/downloads"/);
  assert.doesNotMatch(nav, /href="\/download"/, 'the bar hardcodes the address');
});

test('/download is a declared standalone address', () => {
  assert.match(read('machine/scripts/check-url-shape.mjs'), /^\s*'\/download',/m);
});

test('the bar and the mobile panel both carry Download, 44 px tall', { skip: notBuilt }, () => {
  const home = readFileSync(built('index.html'), 'utf8');
  const links = [...home.matchAll(/<a href="\/download" data-nav="download"[^>]*>/g)].map((m) => m[0]);
  assert.equal(links.length, 2, 'expected one link in the bar and one in the mobile panel');
  for (const a of links) assert.match(a, /min-h-\[44px\]|\bh-11\b/);
  assert.match(links[0], /aria-label="Download"/, 'the icon-only width needs a name');
});

test('/download shows each system, with a button that matches its data', { skip: notBuilt }, async () => {
  const { DOWNLOADS, downloadAction } = await data();
  const page = main();
  for (const d of DOWNLOADS) {
    const card = page.match(new RegExp(`<article[^>]*data-os="${d.id}"[\\s\\S]*?</article>`))?.[0];
    assert.ok(card, `no card for ${d.id}`);
    assert.match(card, new RegExp(`#i-${d.icon}`));
    const action = downloadAction(d);
    assert.ok(card.includes(action.label), `${d.id}: ${action.label}`);
    if (action.enabled) assert.ok(card.includes(`href="${action.href}"`));
    else {
      assert.match(card, /<button[^>]*\sdisabled[\s>]/);
      assert.doesNotMatch(card, /<a\s/);
    }
  }
});

test('/download covers contents, requirements, questions, source and licence', { skip: notBuilt }, () => {
  const page = main();
  for (const id of ['get', 'requirements', 'faq', 'source']) assert.match(page, new RegExp(`id="${id}"`));
  assert.match(page, /href="https:\/\/github\.com\/numengames\/numinia-platform"/);
  assert.match(page, /AGPL-3\.0/);
});
