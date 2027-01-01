import {test} from 'node:test';
import assert from 'node:assert/strict';
import {projectLinks} from '../src/server-downloads.mjs';

test('project links validate the repository and source archive independently', () => {
  const repo = 'https://github.com/example/project';
  const archive = repo + '/archive/main.zip';
  assert.deepEqual(projectLinks(repo,archive),{github:repo,source:archive});
  assert.deepEqual(projectLinks(null,archive),{github:null,source:archive});
  for (const invalid of [null, '', 'http://example.org/file', 'not a URL']) {
    assert.deepEqual(projectLinks(repo,invalid),{github:repo,source:null});
  }
  assert.deepEqual(projectLinks(repo+'/issues',null),{github:null,source:null});
});
