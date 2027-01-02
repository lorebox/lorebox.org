import { test, expect } from '@playwright/test';
import { labels, hasIndex } from './labels.mjs';

async function expectProductLogoSize(logo) {
  const rem = await logo.evaluate(el => parseFloat(getComputedStyle(el.ownerDocument.documentElement).fontSize));
  const bounds = await logo.boundingBox();
  expect(bounds.height).toBeCloseTo(1.8 * rem, 1);
  expect(bounds.width).toBeCloseTo(1.8 * rem * 235.665 / 52, 0);
}

for (const width of [320, 360, 480, 1280]) {
  test('brand navigation at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const brand = page.getByRole('link', { name: 'LoreBox', exact: true });
    await expect(brand).toHaveAttribute('href', '/');
    const logo = brand.locator('svg');
    await expect(logo).toHaveAttribute('viewBox', '0 0 235.665 52');
    await expectProductLogoSize(logo);
    await expect(brand).toHaveText('');
    await expect(logo.locator('text, image, foreignObject')).toHaveCount(0);
    const paths = () => logo.locator('path').evaluateAll(nodes => nodes.map(node => node.getAttribute('d')));
    const artwork = await paths();
    expect(artwork).toContain('M184.837 7.299 190.955 -0.95 199.535 -0.95 188.726 13.623Z');
    expect(artwork).toContain('M178.443 15.92 182.332 22.244 175.467 31.5 166.887 31.5Z');
    expect(artwork).not.toContain('M22.954601 -0.95h8.58L7.467499 31.5h-8.58Z');
    await expect(page.locator('link[rel~="icon"]')).toHaveAttribute('href', '/favicon.svg');
    await page.keyboard.press('Tab');
    await expect(brand).toBeFocused();
    await expect(brand).toHaveCSS('outline-style', 'solid');
    const help = page.getByRole('navigation').getByRole('link', { name: labels.docs, exact: true });
    await expect(help).toHaveCSS('font-family', /Inter Variable/);
    await expect(help).toHaveAttribute('target','_blank');
    await page.goto('/docs/');
    await expect(page).toHaveURL(/\/docs\/$/);
    await expect(page.getByRole('banner')).toHaveCSS('height', '56px');
    await expect(logo).toBeVisible();
    await expectProductLogoSize(logo);
    expect(await paths()).toEqual(artwork);
    await expect(page.locator('link[rel~="icon"]')).toHaveAttribute('href', '/favicon.svg');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.locator('main')).toHaveCSS('font-family', /Geist/i);
    await expect(page.locator('[data-theme-toggle]:visible')).toHaveCount(1);
    await expect(page.locator('a[href*="chatgpt.com"], a[href*="claude.ai"]')).toHaveCount(0);
    await page.locator('site-search button[data-open-modal]').click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    if (width < 800) {
      const menu = page.locator('black-menu-button button');
      const label = await menu.locator('.label').boundingBox();
      expect(label.height).toBeLessThanOrEqual((await menu.boundingBox()).height);
      await menu.click();
      await expect(page.locator('.mobile-nav')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('.mobile-nav')).toBeHidden();
    }
    await brand.click();
    await expect(page).toHaveURL('/');
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

const light = labels.light;
const dark = labels.dark;

test('theme defaults to dark and persists across navigation', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const root = page.locator('html');
  const logo = page.getByRole('link', { name: 'LoreBox', exact: true }).locator('svg');
  async function expectLogoColors(accent, lettering) {
    const fills = await logo.locator('path').evaluateAll(paths => paths.map(path => getComputedStyle(path).fill));
    expect(fills.slice(0, 3)).toEqual([accent, accent, accent]);
    expect(fills.slice(3, -2)).toEqual(Array(7).fill(lettering));
    expect(fills.slice(-2)).toEqual([accent, accent]);
  }
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await expectLogoColors('rgb(145, 75, 255)', 'rgb(250, 250, 250)');
  await page.getByRole('button', { name: light }).press('Enter');
  await expect(root).toHaveAttribute('data-theme', 'light');
  await expectLogoColors('rgb(105, 32, 246)', 'rgb(11, 12, 14)');
  await page.getByRole('link', { name: labels.view }).click();
  await expect(root).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(root).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: dark }).click();
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await expectLogoColors('rgb(145, 75, 255)', 'rgb(250, 250, 250)');
  await page.getByRole('link', { name: 'LoreBox', exact: true }).click();
  await expect(root).toHaveAttribute('data-theme', 'dark');
});

test('theme still works when storage is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('Storage blocked'); } });
  });
  await page.emulateMedia({ colorScheme: 'light' });
  for (const path of ['/', '/docs/']) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.getByRole('button', { name: light }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  }
});

test('wrapped guide titles fit their sidebar links', async ({ page }) => {
  await page.setViewportSize({width: 1280, height: 800});
  await page.goto('/docs/');
  await page.evaluate(() => document.fonts.ready);
  const links = page.locator('nav.sidebar a.entry-link');
  expect(await links.count()).toBeGreaterThan(0);
  expect(await links.evaluateAll(nodes => nodes.filter(node =>
    node.scrollHeight > node.clientHeight + 1 || node.scrollWidth > node.clientWidth + 1
  ).map(node => node.textContent.trim()))).toEqual([]);
});

test('light search has a visible trigger and a compact empty dialog', async ({ page }) => {
  test.skip(!hasIndex, 'Search requires a built index');
  await page.addInitScript(() => localStorage.setItem('starlight-theme', 'light'));
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/docs/');
  const trigger = page.locator('site-search button[data-open-modal]');
  await expect(trigger.locator('svg')).toBeVisible({timeout: 2000});
  await trigger.click();
  const dialog = page.getByRole('dialog');
  const input = dialog.getByRole('textbox');
  await expect(input).toBeFocused();
  expect((await dialog.boundingBox()).height).toBeLessThan(150);
  await input.fill(labels.search);
  await expect(dialog.locator('.pagefind-ui__result-link').first()).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('cube field lifts, ripples outwards and follows the desktop theme', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('starlight-theme', 'light'));
  await page.goto('/');
  const backdrop = page.locator('.cube-backdrop');
  const canvas = backdrop.locator('canvas');
  await expect(canvas).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const header = await page.locator('header').boundingBox();
  const box = await canvas.boundingBox();
  expect(box.y).toBeCloseTo(header.y + header.height);
  await expect(backdrop).toHaveAttribute('aria-hidden', 'true');
  await expect(backdrop).toHaveCSS('pointer-events', 'none');
  const pixels = x => canvas.evaluate((el, left) => {
    const context = el.getContext('2d');
    const { data } = context.getImageData(left, 30, 100, 70);
    return data.reduce((hash, value) => Math.imul(hash ^ value, 16777619), 2166136261);
  }, x);
  const near = () => pixels(80);
  const far = () => pixels(360);
  const rest = await near();
  const farRest = await far();
  const point = { x: 130, y: box.y + 65 };
  await page.mouse.move(point.x, point.y);
  await expect.poll(near).not.toBe(rest);
  expect(await far()).toBe(farRest);
  await page.mouse.move(0, 0);
  await expect.poll(near).toBe(rest);

  // Sample the two distances on successive animation frames.
  const wave = await canvas.evaluate(async (el, { x, y }) => {
    const context = el.getContext('2d');
    const sample = left => context.getImageData(left, 30, 100, 70).data;
    const base = [sample(80), sample(360)];
    el.closest('.hero').dispatchEvent(new PointerEvent('pointerdown', {
      bubbles: true, pointerType: 'mouse', clientX: x, clientY: y,
    }));
    const first = [-1, -1];
    const start = performance.now();
    while (first.includes(-1) && performance.now() - start < 1500) {
      const time = await new Promise(requestAnimationFrame);
      [80, 360].forEach((left, index) => {
        if (first[index] === -1 && sample(left).some((value, i) => value !== base[index][i])) {
          first[index] = time;
        }
      });
    }
    return first;
  }, point);
  expect(wave[0]).toBeGreaterThan(0);
  expect(wave[1]).toBeGreaterThan(wave[0]);
  await expect.poll(far).toBe(farRest);
  await expect.poll(near).toBe(rest);

  await page.locator('[data-theme-toggle]').click();
  await expect.poll(near).not.toBe(rest);
  const dark = await near();
  await page.mouse.move(point.x, point.y);
  await expect.poll(near).not.toBe(dark);
  const darkLift = await near();
  await page.mouse.move(0, 0);
  await expect.poll(near).toBe(dark);
  await page.locator('[data-theme-toggle]').click();
  await expect.poll(near).toBe(rest);
  await page.mouse.move(point.x, point.y);
  await expect.poll(near).not.toBe(rest);
  expect(await near()).not.toBe(darkLift);
  await page.locator('.hero a').click({ trial: true });
});

test('cube field stays static at narrow and touch-only widths', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ isMobile: true, hasTouch: true, viewport: { width: 390, height: 800 } });
  try {
    const page = await context.newPage();
    await page.goto(baseURL);
    const backdrop = page.locator('.cube-backdrop');
    await expect(backdrop.locator('svg')).toBeVisible();
    await expect(backdrop.locator('canvas')).toBeHidden();
    const tileWidth = () => backdrop.locator('svg rect:visible').evaluate(rect => {
      const id = rect.getAttribute('fill').slice(4, -1);
      return rect.ownerSVGElement.querySelector(id).width.baseVal.value;
    });
    const narrowTile = await tileWidth();
    const header = await page.locator('header').boundingBox();
    expect((await backdrop.boundingBox()).y).toBeCloseTo(header.y + header.height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
    const popup = page.waitForEvent('popup');
    await page.locator('.hero a').tap();
    await expect(await popup).toHaveURL(/\/docs\/$/);
    await page.goto(baseURL);
    const cdp = await context.newCDPSession(page);
    const touch = (type, ...touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
    await touch('touchStart', { x: 40, y: 300 });
    await touch('touchMove', { x: 40, y: 240 });
    await touch('touchMove', { x: 40, y: 150 });
    await touch('touchEnd');
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
    await page.setViewportSize({ width: 1000, height: 800 });
    await expect(backdrop.locator('canvas')).toBeHidden();
    expect(await tileWidth()).toBeGreaterThan(narrowTile);
  } finally {
    await context.close();
  }
});

test('cube field at rest is independent of the theme accent', async ({ page }) => {
  const backdrop = page.locator('.cube-backdrop');
  await page.addInitScript(() => localStorage.setItem('starlight-theme', 'light'));
  await page.clock.install();
  await page.goto('/');
  const canvas = backdrop.locator('canvas');
  await expect(canvas).toBeVisible();
  const recolor = accent => page.evaluate(async accent => {
    const root = document.documentElement;
    root.style.setProperty('--link', accent);
    root.dataset.theme = root.dataset.theme;
    await new Promise(requestAnimationFrame);
    await new Promise(requestAnimationFrame);
  }, accent);
  const idle = await canvas.evaluate(el => el.toDataURL());
  await recolor('#f00');
  expect(await canvas.evaluate((el, image) => el.toDataURL() === image, idle)).toBe(true);
  const box = await canvas.boundingBox();
  await page.mouse.move(130, box.y + 65);
  const tinted = (x, red) => canvas.evaluate((el, { x, red }) => {
    const { data } = el.getContext('2d').getImageData(x, 30, 100, 70);
    for (let i = 0; i < data.length; i += 4) {
      if ((data[i] - data[i + 2]) * (red ? 1 : -1) > 32) return true;
    }
    return false;
  }, { x, red });
  await expect.poll(() => tinted(80, true)).toBe(true);
  expect(await tinted(360, true)).toBe(false);
  await recolor('#00f');
  await expect.poll(() => tinted(80, false)).toBe(true);
  await page.mouse.move(0, 0);
  await expect.poll(() => canvas.evaluate((el, image) => el.toDataURL() === image, idle)).toBe(true);
  // Step through the wave so a slow browser cannot skip the sampled crest.
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await page.evaluate(({ y }) => {
    document.querySelector('.hero').dispatchEvent(new PointerEvent('pointerdown', {
      bubbles: true, pointerType: 'mouse', clientX: 130, clientY: y + 65,
    }));
  }, box);
  await page.clock.runFor(560);
  expect(await tinted(360, false)).toBe(true);
  await page.clock.runFor(1700);
  expect(await canvas.evaluate((el, image) => el.toDataURL() === image, idle)).toBe(true);
  await page.clock.resume();

  await page.setViewportSize({ width: 390, height: 800 });
  await expect(backdrop.locator('svg')).toBeVisible();
  const region = await backdrop.boundingBox();
  const sample = () => page.screenshot({
    clip: { x: 0, y: Math.ceil(region.y) + 2, width: 300, height: 44 },
  });
  const still = await sample();
  await recolor('#f00');
  expect((await sample()).equals(still)).toBe(true);
});

test('cube field gives partially lifted faces a subtle light rim in dark mode', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const canvas = page.locator('.cube-backdrop canvas');
  await expect(canvas).toBeVisible();
  await page.evaluate(() => {
    const root = document.documentElement;
    root.style.setProperty('--link', '#ff0000');
    root.dataset.theme = root.dataset.theme;
  });
  const box = await canvas.boundingBox();
  // Hover slightly off-center so the sampled cube is lifted but still has an edge.
  await page.mouse.move(182, box.y + 76.56);
  await expect.poll(() => canvas.evaluate(el => {
    const context = el.getContext('2d');
    const rgb = (x, y) => context.getImageData(x, y, 1, 1).data;
    const chroma = ([r, , b]) => r - b;
    const brightness = ([r, g, b]) => .2126 * r + .7152 * g + .0722 * b;
    if (chroma(rgb(132, 63)) < 70) return { smooth: false, lighter: false };
    const ratios = [];
    const highlights = [];
    for (let x = 117; x < 128; x++) {
      // Sample the first pixel inside the upper-left slope of the lifted cube.
      const y = Math.ceil(50.47 + .58 * (132 - x - .5) - .5);
      const rim = rgb(x, y);
      const face = rgb(x, y + 3);
      ratios.push(chroma(rim) / chroma(face));
      highlights.push(brightness(rim) - brightness(face));
    }
    return {
      smooth: ratios.reduce((sum, ratio) => sum + ratio, 0) / ratios.length > .75,
      lighter: highlights.filter(delta => delta > 2).length >= 3,
    };
  }), { intervals: [650] }).toEqual({ smooth: true, lighter: true });
});

test('cube field animates without Canvas 2D isContextLost', async ({ page }) => {
  await page.addInitScript(() => {
    delete CanvasRenderingContext2D.prototype.isContextLost;
  });
  await page.goto('/');
  const canvas = page.locator('.cube-backdrop canvas');
  await expect(canvas).toBeVisible();
  const sample = () => canvas.evaluate(el =>
    Array.from(el.getContext('2d').getImageData(120, 55, 20, 20).data)
  );
  const rest = await sample();
  await canvas.hover({ position: { x: 130, y: 65 }, force: true });
  await expect.poll(sample).not.toEqual(rest);
});

test('cube field retains a static illustration when animation is unavailable', async ({ page, browser, baseURL }) => {
  const backdrop = page.locator('.cube-backdrop');
  await page.goto('/');
  await expect(backdrop.locator('canvas')).toBeVisible();
  await page.setViewportSize({ width: 390, height: 800 });
  await expect(backdrop.locator('svg')).toBeVisible();
  await expect(backdrop.locator('canvas')).toBeHidden();
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(backdrop.locator('canvas')).toBeVisible();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(backdrop.locator('svg')).toBeVisible();
  await expect(backdrop.locator('canvas')).toBeHidden();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(backdrop.locator('canvas')).toBeVisible();
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.reload();
  await expect(backdrop.locator('svg')).toBeVisible();
  await expect(backdrop.locator('canvas')).toBeHidden();
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const staticPage = await context.newPage();
    await staticPage.goto(baseURL);
    await expect(staticPage.locator('.cube-backdrop svg')).toBeVisible();
    await expect(staticPage.locator('.cube-backdrop canvas')).toBeHidden();
    const popup = staticPage.waitForEvent('popup');
    await staticPage.locator('.hero a').click();
    await expect(await popup).toHaveURL(/\/docs\/$/);
  } finally {
    await context.close();
  }
});

test('the homepage keeps MaxLoreServer out of the header', async ({ page }) => {
  await page.goto('/');
  const github = page.locator('a.github');
  await expect(github).toBeVisible({timeout: 2000});
  await expect(github).toHaveAttribute('href','https://github.com/lorebox/lorebox');
  await expect(page.locator('nav a[href="/maxloreserver/"]')).toHaveCount(0);
  await expect(page.locator('header a[href="/maxloreserver/"]')).toHaveCount(0);
  for (const width of [1440, 1220, 1090, 1024, 768, 360, 320]) {
    await page.setViewportSize({width, height:800});
    await expect(page.getByRole('banner')).toHaveCSS('height', '56px');
    await expect(page.getByRole('banner').getByRole('navigation')).toHaveCSS('height', '56px');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('header a[href="/maxloreserver/"]')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.locator('.servers a[href="/maxloreserver/"]').click();
  await expect(page).toHaveURL('/maxloreserver/');
  await expect(page.getByRole('banner')).toHaveCSS('height', '56px');
  await expectProductLogoSize(page.getByRole('link', { name: 'LoreBox', exact: true }).locator('svg'));
  await expect(page.locator('header a[href="/maxloreserver/"]')).toHaveCount(0);
  await expect(github).toBeVisible();
});

test('hero links to docs and the uncaptained screenshot opens full size', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero a')).toHaveAttribute('href', '/docs/', {timeout:1500});
  await expect(page.locator('.hero button', {hasText: labels.demo})).toBeDisabled();
  await expect(page.locator('figure figcaption')).toHaveCount(0);
  const image = page.locator('figure img');
  await expect(page.locator('figure a')).toHaveAttribute('href', await image.getAttribute('src'));
});

test('feature galleries present eight workflows with independent keyboard controls', async ({page}) => {
  await page.goto('/');
  const cards = page.locator('#features article');
  await expect(cards).toHaveCount(8, {timeout:2000});
  for (const [index, count] of [2,2,1,1,2,2,2,3].entries()) {
    const card = cards.nth(index);
    await card.scrollIntoViewIfNeeded();
    await expect(card.locator('img')).toHaveCount(count);
    const sizes = await card.locator('img').evaluateAll(images =>
      images.map(img => [img.getAttribute('width'), img.getAttribute('height')]));
    for (const size of sizes) expect(size).toEqual(['1440','990']);
    await expect(card.locator('img:visible')).toHaveCount(1);
    await expect(card.getByRole('button')).toHaveCount(count > 1 ? 2 : 0);
    await expect(card.locator('p')).toHaveCount(1);
    await expect(card.locator('.dots > *')).toHaveCount(count > 1 ? count : 0);
    await expect(card.locator('h2')).toHaveCSS('text-align', 'center');
  }
  const browser = cards.first();
  const active = browser.locator('img:visible');
  await expect(active).toHaveAttribute('src', /homepage.asset-list/);
  await browser.getByRole('button').last().press('Enter');
  await expect(active).toHaveAttribute('src', /homepage.asset-grid/);
  await expect(browser.getByRole('status')).toHaveText('2 / 2');
  await expect(browser.locator('.dots > *').nth(1)).toHaveClass(/active/);
  await expect(cards.nth(1).locator('img:visible')).toHaveAttribute('src', /versions.discussion/);
  await browser.getByRole('button').first().press('Space');
  await expect(active).toHaveAttribute('src', /homepage.asset-list/);
  await expect(page.locator('#features > h2, #features > p')).toHaveCount(0);
  for (const width of [320,390,768,1200,1440]) {
    await page.setViewportSize({width,height:800});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const shot = await active.boundingBox();
    const hero = await page.locator('figure a').boundingBox();
    expect(Math.abs(shot.width - hero.width)).toBeLessThan(3);
    for (const button of await browser.getByRole('button').all()) {
      const box = await button.boundingBox();
      expect(box.x + box.width <= shot.x || box.x >= shot.x + shot.width || box.y >= shot.y + shot.height).toBe(true);
    }
  }
});

test('the lock guide uses the current screenshot revision in development', async ({page}) => {
  await page.goto('/docs/files/locks/');
  const image = page.locator('main figure img[src*="assets.locks"]');
  const src = new URL(await image.getAttribute('src'), page.url());
  if (src.pathname !== '/_image') return;
  const {createHash} = await import('node:crypto');
  const {readFileSync} = await import('node:fs');
  const expected = createHash('sha256').update(readFileSync('src/assets/screenshots/assets.locks.png')).digest('hex').slice(0,16);
  expect(src.searchParams.get('v')).toBe(expected);
});

test('the homepage closes with server choices and a docs link', async ({page}) => {
  await page.goto('/');
  const choices = page.locator('.servers article');
  await expect(choices).toHaveCount(2, {timeout:1500});
  await expect(choices.first().locator('a')).toHaveAttribute('href','/docs/servers/register/');
  await expect(choices.last().locator('a')).toHaveAttribute('href','/maxloreserver/');
  await expect(choices.last()).toContainText(labels.rules);
  await expect(page.locator('main')).not.toContainText(labels.terminal);
  await expect(page.locator('main')).not.toContainText(labels.deploy);
  await expect(page.locator('footer a[href="/docs/"]')).toHaveText(labels.browse);
  for (const width of [1440, 820, 375, 320]) {
    await page.setViewportSize({width,height:900});
    const left = await choices.first().boundingBox();
    const right = await choices.last().boundingBox();
    if (width >= 820) {
      expect(left.y).toEqual(right.y);
      expect(left.x + left.width).toBeLessThan(right.x);
    } else {
      expect(left.y + left.height).toBeLessThan(right.y);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  const popup = page.waitForEvent('popup');
  await choices.first().locator('a').click();
  const guide = await popup;
  await expect(guide).toHaveURL('/docs/servers/register/');
  await expect(guide.locator('main')).toContainText('Create server');
});

test('homepage labels link only the affected features to MaxLoreServer', async ({page}) => {
  await page.goto('/');
  const badges = page.locator('#features a[href="/maxloreserver/"]');
  await expect(badges).toHaveCount(3);
  for (const id of ['rules','hooks','site']) {
    const feature = page.locator('article[aria-labelledby="feature-'+id+'"]');
    const link = feature.locator('a[href="/maxloreserver/"]');
    await expect(link).toHaveText(labels.requires);
    for (const width of [1440,768,390,320]) {
      await page.setViewportSize({width,height:800});
      await page.evaluate(()=>document.fonts.ready);
      const title = await feature.locator('h2').boundingBox();
      const badge = await link.boundingBox();
      expect(badge.x).toBeGreaterThan(title.x + title.width);
      expect(Math.abs(badge.y + badge.height/2 - title.y - title.height/2)).toBeLessThan(2);
      expect(badge.x + badge.width).toBeLessThanOrEqual(width);
    }
  }
  await badges.first().click();
  await expect(page).toHaveURL('/maxloreserver/');
});

test('guide notices explain the scope directly below the page title', async ({page}) => {
  test.setTimeout(60000);
  await page.setViewportSize({width:360,height:820});
  for (const [route,pattern] of Object.entries({
    'rules/configure': labels.push,
    'rules/checks': labels.push,
    'hooks/configure': labels.standard,
    'hooks/deliveries': labels.standard,
    'hooks/examples': labels.standard,
    'start/workspace': labels.comment,
    'versions/comments': labels.comment,
    'servers/register': labels.handshake,
    'servers/status': labels.handshake,
    'maxloreserver/events': labels.handshake,
  })) {
    await page.goto('/docs/'+route+'/');
    const note = page.locator('main .page-title:has(h1) + [role="note"]');
    await expect(note).toContainText(pattern,{timeout:1500});
    await expect(note.locator('svg').first()).toBeVisible();
    await expect(note.getByRole('link',{name:'MaxLoreServer'})).toHaveAttribute('href','/maxloreserver/');
    expect(await note.evaluate(n=>n.scrollWidth <= n.clientWidth)).toBe(true);
  }
  await page.locator('main .page-title:has(h1) + [role="note"] a').click();
  await expect(page).toHaveURL('/maxloreserver/');
  for (const path of ['/docs/','/docs/files/locks/','/docs/versions/compare/']) {
    await page.goto(path);
    await expect(page.locator('main .page-title:has(h1) + [role="note"]')).toHaveCount(0);
  }
});

test('MaxLoreServer introduces the independent project and guides a server choice', async ({page}) => {
  await page.goto('/maxloreserver/');
  await expect(page.locator('main h1')).toHaveText('MaxLoreServer');
  await expect(page.locator('main table tbody tr')).toHaveCount(8,{timeout:1200});
  await expect(page.locator('main table')).toContainText(labels.official);
  for (const path of ['servers/choose','servers/register','servers/status','maxloreserver/events','rules/configure','hooks/configure']) {
    await expect(page.locator('main a[href="/docs/'+path+'/"]').first()).toBeVisible();
  }
  await expect(page.locator('canvas, main a[download], main a[href="#"]')).toHaveCount(0);
  await expect(page.locator('main a[href="/docs/servers/choose/"]').first()).toHaveAttribute('target','_blank');
});

test('public links and platform downloads', async ({page}) => {
  for (const path of ['/','/maxloreserver/']) {
    await page.goto(path);
    const links = page.locator('a[href^="/docs/"],a[href^="https://github.com/"]:not([href*="/releases/download/"])');
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('target','_blank');
      await expect(link).toHaveAttribute('rel',/noopener/);
    }
    await expect(page.locator('a[href="https://github.com/lorebox/'+(path==='/'?'lorebox.org':'maxloreserver')+'"]')).toHaveCount(1);
  }
  const button = page.locator('.project-actions button');
  await button.press('Enter');
  await page.keyboard.press('Tab');
  const files = page.locator('.project-actions a[href*="/releases/download/"]');
  await expect(files).toHaveCount(4);
  await expect(files.first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(button).toBeFocused();
  await expect(files.first()).toBeHidden();
  await page.setViewportSize({width:320,height:740});
  await page.route('https://github.com/**', route=>route.fulfill({body:'fixture',headers:{'Content-Disposition':'attachment'}}));
  for (const file of await files.all()) {
    await button.click();
    await expect(file).toBeInViewport();
    const pending = page.waitForEvent('download');
    await file.click();
    expect((await pending).url()).toBe(await file.getAttribute('href'));
    await expect(file).toBeHidden();
  }
  await button.click();
  await page.mouse.click(2,2);
  await expect(files.first()).toBeHidden();
});

test('help landing searches the current guides and restores four picks', async ({page}) => {
  await page.goto('/docs/');
  const field = page.locator('main input[type="search"]');
  const links = page.locator('main .guide-finder a:visible');
  await expect(field).toBeEnabled({timeout:1600});
  await expect(links).toHaveCount(4);
  await field.fill('nothingmatching123987');
  await expect(links).toHaveCount(0);
  await expect(page.locator('.guide-finder [role="status"]')).not.toBeEmpty();
  await field.press('Escape');
  await expect(links).toHaveCount(4);
  await field.fill('webHOOK');
  await expect(links.first()).toBeVisible();
  await field.fill(labels.local);
  await expect(page.locator('main .guide-finder a[href="/docs/settings/uploads/"]:visible')).toBeVisible();
  await field.fill(labels.registration);
  await expect(page.locator('main .guide-finder a[href="/docs/servers/register/"]:visible')).toBeVisible();
  await field.fill(labels.members);
  await links.first().click();
  await expect(page).toHaveURL('/docs/repositories/members/');
});

test('adjacent guide titles stay within single-line links', async ({page}) => {
  await page.goto('/docs/servers/status/');
  const links = page.locator('main .pagination-links a');
  await expect(links).toHaveCount(2);
  for (const width of [375,1440,320]) {
    await page.setViewportSize({width,height:800});
    const boxes = await links.evaluateAll(nodes=>nodes.map(a=>({
      top:a.offsetTop, fits:a.scrollWidth<=a.clientWidth && a.scrollHeight<=a.clientHeight,
      single:getComputedStyle(a.querySelector('span') || a).whiteSpace==='nowrap'
    })));
    expect(boxes.every(b=>b.fits && b.single)).toBe(true);
    expect(boxes[0].top === boxes[1].top).toBe(width>400);
  }
});

test('guide dialog captures stay centered at native width and shrink on mobile', async ({page}) => {
  for (const path of ['start/device','repositories/create','repositories/members','spaces/invitations','versions/branches','files/locks']) {
    await page.goto('/docs/'+path+'/');
    const image = page.locator('.zoom-image img[width="448"], .zoom-image img[width="1440"]').filter({visible:true});
    const target = path==='files/locks' ? image.first() : page.locator('.zoom-image img[width="448"]').first();
    await target.scrollIntoViewIfNeeded();
    await target.evaluate(img => img.decode());
    for (const width of [1440,375]) {
      await page.setViewportSize({width,height:900});
      const size = await target.evaluate(img=>{
        const picture=img.getBoundingClientRect();
        const figure=img.closest('figure').getBoundingClientRect();
        return {width:picture.width, expected:Math.min(Number(img.getAttribute('width')),figure.width-2),
          offset:Math.abs(picture.x+picture.width/2-figure.x-figure.width/2)};
      });
      expect(Math.abs(size.width-size.expected)).toBeLessThan(2);
      expect(size.offset).toBeLessThan(2);
    }
  }
});

test('zoom viewer centers small images and keeps wide images scrollable from the left', async ({page}) => {
  for (const [path,width] of [['start/device',1440],['files/locks',375]]) {
    await page.setViewportSize({width,height:900});
    await page.goto('/docs/'+path+'/');
    await page.locator('.zoom-image').first().click();
    const image = page.locator('dialog.guide-image[open] img');
    const offset = await image.evaluate(async img=>{
      await img.decode();
      const pane = img.parentElement;
      const left = img.getBoundingClientRect().left - pane.getBoundingClientRect().left;
      return left - Math.max(0,(pane.clientWidth-img.naturalWidth)/2);
    });
    expect(Math.abs(offset)).toBeLessThan(1);
    await page.keyboard.press('Escape');
  }
});

for (const colorScheme of ['light', 'dark']) {
  test(`theme ignores invalid preferences on a ${colorScheme} system`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => localStorage.setItem('starlight-theme', 'invalid'));
    for (const path of ['/', '/docs/']) {
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      await expect(page.locator('[data-theme-toggle]:visible')).toHaveCount(1);
    }
  });
}

test('guide navigation keeps the menu position and starts the next article at the top', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 550 });
  await page.goto('/docs/');
  await page.evaluate(() => document.fonts.ready);
  const menu = page.locator('nav.sidebar .sidebar-pane');
  const link = menu.locator('a.entry-link').last();
  await link.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollTo(0, 400));
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  const top = await menu.evaluate(el => el.scrollTop);
  expect(top).toBeGreaterThan(0);
  const href = await link.getAttribute('href');
  await link.click();
  await page.waitForURL(href);
  await page.evaluate(() => document.fonts.ready);
  expect(await menu.evaluate(el => el.scrollTop)).toBeCloseTo(top, 0);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

for (const path of ['/', '/maxloreserver/']) {
  test('gallery preserves the active slide and focus on ' + path, async ({page}) => {
    await page.goto(path);
    const gallery = page.locator('.gallery:has(.controls)').first();
    await gallery.locator('[data-step="1"]').click();
    const link = gallery.locator('.shots a:visible');
    await link.focus();
    const y = await page.evaluate(()=>scrollY);
    await link.press('Enter');
    const dialog = page.locator('dialog.guide-image');
    await expect(dialog).toBeVisible({timeout:1800});
    await expect(dialog.locator('img')).toHaveAttribute('src',await link.evaluate(a => a.href));
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(link).toBeFocused();
    expect(await page.evaluate(()=>scrollY)).toBe(y);
  });
}

test('touch downloads and guide navigation', async ({browser,baseURL}) => {
  const page = await browser.newPage({baseURL,hasTouch:true,viewport:{width:375,height:760}});
  try {
    await page.goto('/maxloreserver/');
    const picker = page.locator('.picker');
    await picker.locator('button').tap();
    await expect(picker.locator('a').last()).toBeInViewport();
    await page.touchscreen.tap(3,3);
    await expect(picker.locator('a').last()).toBeHidden();
    const popup = page.waitForEvent('popup');
    await page.locator('.project-actions a[href^="/docs/"]').tap();
    const guide = await popup;
    await expect(guide).toHaveURL('/docs/maxloreserver/install/');
    expect(await guide.evaluate(()=>window.opener)).toBeNull();
    await expect(guide.locator('a[href="https://github.com/lorebox/maxloreserver/releases"]').first()).toHaveAttribute('target','_blank');
    await guide.locator('main a[href="/docs/maxloreserver/upgrade/"]').first().click();
    await expect(guide).toHaveURL('/docs/maxloreserver/upgrade/');
    await expect(page).toHaveURL('/maxloreserver/');
  } finally {
    await page.context().close();
  }
});

test('GitHub matches theme controls and the website source is a text link', async ({page}) => {
  await page.goto('/');
  const github = page.locator('a.github');
  const theme = page.locator('[data-theme-toggle]');
  const style = locator => locator.evaluate(el => {
    const css = getComputedStyle(el);
    return [css.width,css.height,css.color,css.borderRadius,css.backgroundColor];
  });
  for (const width of [1280,320]) {
    await page.setViewportSize({width,height:800});
    await github.hover();
    const hover = await style(github);
    await theme.hover();
    expect(hover).toEqual(await style(theme));
    await page.mouse.move(0,0);
    expect(await style(github)).toEqual(await style(theme));
    await expect(github.locator('svg')).toHaveCSS('width','18px');
    await theme.click();
  }
  const source = page.locator('footer .source');
  await expect(source.locator('svg')).toBeVisible();
  await expect(source).toHaveCSS('padding','0px');
  await expect(source).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
});

test('navigation tooltips describe the available action', async ({page}) => {
  await page.goto('/');
  const toggle = page.locator('[data-theme-toggle]');
  await expect(toggle).toHaveAttribute('title', labels.light, {timeout:1500});
  await toggle.click();
  await expect(toggle).toHaveAttribute('title', labels.dark);
  await expect(page.locator('a.github')).toHaveAttribute('title', /GitHub/);
  await expect(page.locator('footer .source')).toHaveAttribute('title', /GitHub/);
  await expect(page.locator('.hero a')).not.toHaveAttribute('title', /.+/);
});
