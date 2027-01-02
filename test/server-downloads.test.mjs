import {test} from 'node:test';
import assert from 'node:assert/strict';
import {packages, snapshot} from '../src/server-downloads.mjs';
import {refresh} from '../tools/sync-downloads.mjs';

test('release assets must form one complete verified platform set', async () => {
  const files = packages(snapshot);
  assert.equal(files.length,4);
  assert.deepEqual(files.map(file=>file.platform),['linux-amd64','linux-arm64','darwin-arm64','windows-amd64']);
  const urls = snapshot.urls;
  for (const invalid of [urls.slice(1), [...urls,urls[0]], ...['http:', 'https://example.org/', 'bad'].map(prefix=>[prefix+urls[0],...urls.slice(1)]),
    [urls[0].replace(/-v[\d.]+-/,'-v1.2.3-'),...urls.slice(1)]]) {
    assert.deepEqual(packages({...snapshot,urls:invalid}),[]);
  }
  await assert.rejects(refresh(async()=>{throw Error('offline')}),/offline/);
  assert.deepEqual(await refresh(async()=>Response.json({tag_name:snapshot.tag,assets:urls.map(browser_download_url=>({browser_download_url}))})),snapshot);
});
