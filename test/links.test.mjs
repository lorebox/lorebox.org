import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkLinks } from '../tools/links.mjs';

test('local links, fragments and images resolve from each page', t => {
  const root = mkdtempSync(join(tmpdir(), 'links-'));
  t.after(() => rmSync(root, {recursive:true, force:true}));
  const page = html => writeFileSync(join(root, 'index.html'), html);
  page('<a href="#here" id="here">Here</a><a href="https://example.org">External</a>');
  checkLinks(root);
  for (const html of ['<a href="/missing/">', '<a href="#missing">', '<img src="missing.png">']) {
    page(html);
    assert.throws(() => checkLinks(root), /index.html.*missing/);
  }
});
