import { test, expect } from '@playwright/test';
import { labels } from './labels.mjs';

test('live guides filter locally without release indexes', async ({ page, request }) => {
  for (const path of ['/pagefind/pagefind.js', '/sitemap-index.xml', '/sitemap-0.xml']) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
  await page.goto('/docs/');
  await page.locator('main input[type="search"]').fill(labels.members);
  await expect(page.locator('.guide-finder a:visible').first()).toHaveAttribute('href', '/docs/repositories/members/');
  await page.locator('main input[type="search"]').fill(labels.local);
  await expect(page.locator('.guide-finder a[href="/docs/settings/uploads/"]:visible')).toBeVisible();
  await page.locator('main input[type="search"]').fill(labels.registration);
  await expect(page.locator('.guide-finder a[href="/docs/servers/register/"]:visible')).toBeVisible();
});

test('existing help tabs can still load the guide image script', async ({page, request}) => {
  const entry = '/src/components/GuideContent.astro?astro&type=script&index=0&lang.ts';
  await page.goto('/docs/');
  const script = await request.get(entry);
  expect(script.status()).toBe(200);
  await page.goto('/docs/repositories/members/');
  const image = page.locator('.zoom-image').first();
  await image.click();
  await expect(page.locator('dialog.guide-image img')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(image).toBeFocused();
});
