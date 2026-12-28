#!/usr/bin/env node
// SPDX-FileCopyrightText: 2026 Numen Games S.L.
// SPDX-License-Identifier: MIT
//
// header-download.test.mjs — the bar offers the platform download, and the
// page behind it promises nothing that is not published.
// The source checks run always; the built-page checks run when web/dist exists.
//
// Run: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { ROOT } from '../lib/frontmatter.mjs';

const read = (p) => readFileSync(path.join(ROOT, p), 'utf8');
const built = (p) => path.join(ROOT, 'web', 'dist', p);
const notBuilt = !existsSync(built('index.html')) && 'web/dist not built';

test('the download address lives in one constant the bar reads', () => {
  const lib = read('web/src/lib/download.ts');
  assert.match(lib, /export const INSTALLER_URL: string \| null = null;/, 'no installer is published yet');
  assert.match(lib, /export const DOWNLOAD_HREF = INSTALLER_URL \?\? "\/download";/);
  const nav = read('web/src/components/Navigation.astro');
  assert.match(nav, /import \{ DOWNLOAD_HREF \} from "@\/lib\/download"/);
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

test('/download says the installer is not published and links the source', { skip: notBuilt }, () => {
  const page = readFileSync(built('download/index.html'), 'utf8');
  const main = page.slice(page.indexOf('<main'), page.indexOf('</main>'));
  assert.match(main, /not published yet/);
  assert.match(main, /href="https:\/\/github\.com\/numengames\/numinia-platform"/);
  assert.doesNotMatch(main, /\.(AppImage|exe|msi|deb|rpm|zip|tar\.gz)\b|\/releases/, 'no file may be linked');
});
