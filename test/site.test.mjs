import assert from 'node:assert/strict';
import test from 'node:test';
import { englishContent } from '../tools/site.mjs';

test('English content can be selected with literal, existing paths only', () => {
  assert.deepEqual(englishContent(['home.json']).pages, []);
  for (const entry of ['../home.json', 'docs/*.md', 'docs/missing.md']) {
    assert.throws(() => englishContent(['home.json', entry]), error => error.message.includes(entry));
  }
  assert.throws(() => englishContent(['docs/index.md']), /home.json/);
});
