import { defineConfig } from '@playwright/test';

const live = process.env.LIVE === '1';
const port = live ? 4593 : 4592;
const baseURL = 'http://127.0.0.1:' + port;
export default defineConfig({
  testDir: './test',
  testMatch: live ? ['live.spec.mjs'] : ['appearance.spec.mjs', 'release.spec.mjs'],
  use: { baseURL },
  webServer: {
    command: `npm run ${live ? 'preview' : 'dist'} -- --ignore-lock --host 127.0.0.1 --port ${port}`,
    timeout: 180_000,
    url: baseURL,
  },
});
