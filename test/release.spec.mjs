import { expect, test } from '@playwright/test';

test('English entry points work directly and link to each other', async ({ page }) => {
  await page.goto('/docs/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Help center');
  await expect(page.locator('language-select')).toHaveCount(0);
  await page.getByRole('link', { name: 'Back to home' }).click();
  await expect(page).toHaveURL('/');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  const popup = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'View Docs' }).click();
  const docs = await popup;
  await expect(docs).toHaveURL('/docs/');
  await expect(docs.getByRole('heading', { level: 1 })).toHaveText('Help center');
  await expect(page).toHaveURL('/');
});

test('English product pages and links are available', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.locator('#features')).toContainText('Push rules');
  await page.locator('.servers a[href="/maxloreserver/"]').click();
  await expect(page.locator('h1')).toHaveText('MaxLoreServer');
  expect(await (await request.get('/sitemap-0.xml')).text()).toContain('maxloreserver');
});

test('search indexes product guides', async ({ page }) => {
  await page.goto('/docs/');
  const results = await page.evaluate(async () => {
    const index = await import('/pagefind/pagefind.js');
    return Promise.all((await index.search('repositories')).results.map(async hit => (await hit.data()).url));
  });
  expect(results).toContain('/docs/repositories/list/');
});

test('English hero keeps the tagline together and gives the subtitle room', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const lines = locator => locator.evaluate(el =>
    Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight)));
  for (const width of [1440, 1024, 390, 320]) {
    await page.setViewportSize({width, height: 800});
    expect(await lines(page.locator('.hero h1'))).toBe(width >= 1024 ? 1 : 2);
    const size = selector => page.locator(selector).evaluate(el => parseFloat(getComputedStyle(el).fontSize));
    expect(await size('.hero h1')).toBeLessThanOrEqual(width >= 1024 ? 64 : 28);
    expect(await size('.hero p')).toBeLessThanOrEqual(18);
    if (width >= 1024) expect.soft(await lines(page.locator('.hero p'))).toBe(1);
    expect(await page.locator('.hero').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
});
