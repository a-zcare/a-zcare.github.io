import { expect, test } from '@playwright/test';
import { toolGroups } from '../../scripts/portfolio-content.mjs';

const origin = 'https://a-zcare.github.io';
const viewports = [
  { name: 'phone-320', width: 320, height: 700 },
  { name: 'phone-390', width: 390, height: 844 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];

const locales = [
  { lang: 'en', path: '/', demo: 'Open demo' },
  { lang: 'lv', path: '/portfolio/lv/', demo: 'Atvērt demonstrāciju' },
  { lang: 'ru', path: '/portfolio/ru/', demo: 'Открыть демо' },
];

const demosFor = (lang) => [
  origin + '/az-care-demo/',
  origin + '/az-platform-demo/',
  origin + '/taxsolutions/' + lang + '/',
  origin + '/FlowerParadise/',
  origin + '/az-care-demo/device-lab.html',
];

for (const viewport of viewports) {
  test.describe(viewport.name, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    test('loads without JavaScript errors, broken images or horizontal overflow', async ({
      page,
    }) => {
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('response', (response) => {
        if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
      });
      page.on('requestfailed', (request) => {
        const error = request.failure()?.errorText;
        if (error !== 'net::ERR_ABORTED') errors.push(`${error} ${request.url()}`);
      });
      await page.emulateMedia({ colorScheme: 'light' });

      await page.goto(locales[0].path);
      await expect(page).toHaveURL(new URL('/', page.url()).href);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('A-Z Ecosystem');
      const repositories = toolGroups
        .flatMap(({ tools }) => tools)
        .flatMap(({ repo }) => (repo ? [repo] : []));
      for (const [index, locale] of locales.entries()) {
        await page.getByRole('link', { name: locale.lang.toUpperCase(), exact: true }).click();
        await expect(page).toHaveURL(new URL(locale.path, page.url()).href);
        await expect(page.locator('html')).toHaveAttribute('lang', locale.lang);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText('A-Z Ecosystem');
        await expect(page.locator('.languages [aria-current="page"]')).toHaveText(
          locale.lang.toUpperCase(),
        );
        await expect(page.locator('#projects article')).toHaveCount(6);
        await expect(page.locator('#tools h3')).toHaveText(
          toolGroups.map(({ title }) => title[index]),
        );
        await expect(page.locator('#tools h4')).toHaveText(
          toolGroups.flatMap(({ tools }) =>
            tools.map(({ name, localizedName }) => localizedName?.[index] ?? name),
          ),
        );
        expect(
          await page.locator('.repo').evaluateAll((links) => links.map((link) => link.href)),
        ).toEqual(repositories);
        await expect(page.locator('#theme')).toHaveCount(0);
        const demoButtons = page.locator('#projects .demo:not(.case-link)');
        await expect(demoButtons).toHaveText(Array(5).fill(locale.demo));
        expect(await demoButtons.evaluateAll((links) => links.map((link) => link.href))).toEqual(
          demosFor(locale.lang),
        );
        for (const colorScheme of ['light', 'dark']) {
          await page.emulateMedia({ colorScheme });
          await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
          await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(16, 25, 19)');
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth),
          ).toBeLessThanOrEqual(viewport.width);
        }
        for (const image of await page.locator('img').all()) {
          await image.scrollIntoViewIfNeeded();
          await expect.poll(() => image.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
        }
        await expect(page.locator('#projects article img')).toHaveCount(5);
        await page.locator('.case-link').click();
        await expect(page.locator('main#case h1')).toHaveText(
          ['Intranet', 'Iekštīkls', 'Интранет'][index],
        );
        await expect(page.locator('.case-features section')).toHaveCount(4);
        await expect(page.locator('figcaption')).toBeVisible();
        await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
          viewport.width,
        );
        await page.locator('.brand').click();
      }
      expect(errors).toEqual([]);
    });
  });
}

test('internal links and anchors resolve', async ({ page, request, baseURL }) => {
  const demo = origin + '/az-care-demo/';
  const routes = new Map([
    ['/portfolio/', '/'],
    ['/azcare/', demo],
  ]);
  for (const name of ['ecosystem', 'hardware', 'watch', 'device-lab', 'privacy']) {
    routes.set('/' + name + '.html', demo + name + '.html');
    routes.set('/' + name + '/', demo + name + '.html');
  }

  for (const locale of locales) {
    await page.goto(locale.path);
    const links = await page
      .locator('a[href]')
      .evaluateAll((nodes) => [...new Set(nodes.map((node) => node.getAttribute('href')))]);
    for (const href of links) {
      if (href.startsWith('#')) {
        expect(await page.locator(href).count(), `Missing anchor ${href}`).toBeGreaterThan(0);
      } else if (href.startsWith('https:')) {
        expect([
          ...demosFor(locale.lang),
          ...toolGroups.flatMap(({ tools }) => tools.map(({ repo }) => repo)),
        ]).toContain(href);
        if (baseURL === origin) expect((await request.get(href)).ok(), href).toBe(true);
      } else {
        expect((await request.get(href)).ok(), href).toBe(true);
      }
    }
  }

  const live = baseURL === origin;
  const arrivals = new Set([...routes.values()].filter((target) => target.startsWith('https:')));
  if (!live)
    await page.route('**/*', (route) => {
      const url = new URL(route.request().url());
      if (url.origin === new URL(baseURL).origin) return route.continue();
      if (arrivals.has(url.origin + url.pathname)) {
        return route.fulfill({ contentType: 'text/html', body: '<h1>Local redirect fixture</h1>' });
      }
      return route.abort();
    });
  for (const [path, target] of routes) {
    const response = await request.get(path);
    expect(response.ok(), path).toBe(true);
    const html = await response.text();
    const navigations = [];
    const recordNavigation = (frame) => {
      if (frame === page.mainFrame()) navigations.push(frame.url());
    };
    page.on('framenavigated', recordNavigation);
    expect(html).toContain(`<link rel="canonical" href="${target}"`);
    expect(html).toContain(`content="0; url=${target}"`);
    expect(html).toContain(`<a href="${target}">`);
    await page.goto(path);
    await expect(page).toHaveURL(new URL(target, baseURL).href);
    page.off('framenavigated', recordNavigation);
    if (path === '/azcare/') expect(navigations).toEqual([new URL(path, baseURL).href, demo]);
    if (!live && target !== '/') {
      await expect(page.getByRole('heading', { name: 'Local redirect fixture' })).toBeVisible();
    }
  }

  for (const hash of [
    'audiences',
    'connect',
    'family',
    'health',
    'how',
    'phone-demo',
    'phoneView',
    'privacy',
    'product',
    'protect',
    'research',
    'site-navigation',
    'top',
    'watch-device',
    'watchDemoState',
    'watchDetailPanel',
    'watchKicker',
    'watchMetric',
    'watchPageIndicator',
    'watchStats',
    'watchValue',
    'watchWave',
  ]) {
    await page.goto('/#' + hash);
    await expect(page).toHaveURL(demo + '#' + hash);
    if (live && hash !== 'watch-device')
      await expect(page.locator('[id="' + hash + '"]')).toHaveCount(1);
  }
  await page.goto('/#projects');
  await expect(page).toHaveURL(baseURL + '/#projects');
  await expect(page.locator('main #projects')).toBeVisible();

  await page.goto('/portfolio/#research');
  await expect(page).toHaveURL(baseURL + '/#projects');
  await expect(page.locator('#projects')).toBeVisible();

  await page.goto('/azcare/#family');
  await expect(page).toHaveURL(demo + '#family');

  await page.goto('/device-lab.html#watch-device');
  await expect(page).toHaveURL(demo + 'device-lab.html#watch-device');
  if (live) await expect(page.locator('#watch-device')).toHaveCount(1);
});
