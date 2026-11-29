import { expect, test } from '@playwright/test';

const origin = 'https://a-zcare.github.io';
const viewports = [
  { name: 'phone-320', width: 320, height: 700 },
  { name: 'phone-390', width: 390, height: 844 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];

const locales = [
  { lang: 'en', path: '/', heading: 'Project portfolio' },
  { lang: 'lv', path: '/portfolio/lv/', heading: 'Projektu portfolio' },
  { lang: 'ru', path: '/portfolio/ru/', heading: 'Портфолио проектов' },
];

for (const viewport of viewports) {
  test.describe(viewport.name, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    test('loads without JavaScript errors, broken images or horizontal overflow', async ({
      page,
      baseURL,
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
      await page.emulateMedia({ colorScheme: 'dark' });

      await page.goto(locales[0].path);
      await expect(page).toHaveURL(new URL('/', page.url()).href);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(locales[0].heading);
      await expect(page.locator('html')).toHaveCSS('color-scheme', 'light dark');
      const systemBackground = await page
        .locator('body')
        .evaluate((body) => getComputedStyle(body).backgroundColor);

      for (const locale of locales) {
        await page.getByRole('link', { name: locale.lang.toUpperCase(), exact: true }).click();
        await expect(page).toHaveURL(new URL(locale.path, page.url()).href);
        await expect(page.locator('html')).toHaveAttribute('lang', locale.lang);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(locale.heading);
        await expect(page.locator('main section')).toHaveCount(6);
        await expect(page.locator('main article')).toHaveCount(10);

        const theme = page.locator('#theme');
        for (const choice of ['light', 'dark']) {
          await theme.selectOption(choice);
          await expect(page.locator('html')).toHaveCSS('color-scheme', choice);
          await expect
            .poll(() =>
              page.evaluate(
                () =>
                  document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
              ),
            )
            .toBe(true);
        }
        await page.reload();
        await expect(theme).toHaveValue('dark');
        await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
        await theme.selectOption('system');
        await expect(page.locator('html')).not.toHaveAttribute('data-theme');
        await expect(page.locator('body')).toHaveCSS('background-color', systemBackground);

        for (const image of await page.locator('img').all()) {
          await image.scrollIntoViewIfNeeded();
          await expect.poll(() => image.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
        }
        const details = page.locator('details').first();
        await details.locator('summary').press('Enter');
        await expect(details.locator('dd').first()).toBeVisible();
      }
      if (baseURL === origin) {
        for (const path of ['/az-care-demo/', '/az-platform-demo/']) {
          await page.goto('/');
          await page.locator(`a[href="${path}"]`).click();
          await expect(page).toHaveURL(origin + path);
          await page.locator('a[href="../portfolio/"]').first().click();
          await expect(page).toHaveURL(origin + '/');
          await expect(page.getByRole('heading', { level: 1 })).toHaveText(locales[0].heading);
        }

        for (const path of ['/taxsolutions/en', '/FlowerParadise/']) {
          await page.goto('/');
          await page.locator(`a[href="${origin + path}"]`).click();
          await expect(page).toHaveURL(new RegExp(`^${origin + path}/?$`));
          await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
        }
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

  const publicDemos = new Set([
    origin + '/taxsolutions/en',
    origin + '/taxsolutions/lv',
    origin + '/taxsolutions/ru',
    origin + '/FlowerParadise/',
  ]);

  for (const locale of locales) {
    await page.goto(locale.path);
    const links = await page
      .locator('a[href]')
      .evaluateAll((nodes) => [...new Set(nodes.map((node) => node.getAttribute('href')))]);
    for (const href of links) {
      if (href.startsWith('#')) {
        expect(await page.locator(href).count(), `Missing anchor ${href}`).toBeGreaterThan(0);
      } else if (href.startsWith('https:')) {
        expect(publicDemos.has(href), href).toBe(true);
        if (baseURL === origin) expect((await request.get(href)).ok(), href).toBe(true);
      } else {
        // Project Pages are deployed from separate repositories.
        const isProjectDemo =
          href.startsWith('/az-care-demo/') || href.startsWith('/az-platform-demo/');
        const response = await request.get(isProjectDemo ? origin + href : href);
        expect(response.ok(), href).toBe(true);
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
  await expect(page.locator('main#projects')).toBeVisible();

  await page.goto('/portfolio/#research');
  await expect(page).toHaveURL(baseURL + '/#research-projects');
  await expect(page.locator('#research-projects')).toBeVisible();

  await page.goto('/azcare/#family');
  await expect(page).toHaveURL(demo + '#family');

  await page.goto('/device-lab.html#watch-device');
  await expect(page).toHaveURL(demo + 'device-lab.html#watch-device');
  if (live) await expect(page.locator('#watch-device')).toHaveCount(1);
});
