import { expect, test } from '@playwright/test';

const viewports = [
  { name: 'phone-320', width: 320, height: 700 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];

const locales = [
  { lang: 'en', path: '/portfolio/', heading: 'Project portfolio' },
  { lang: 'lv', path: '/portfolio/lv/', heading: 'Projektu portfolio' },
  { lang: 'ru', path: '/portfolio/ru/', heading: 'Портфолио проектов' },
];

for (const viewport of viewports) {
  test.describe(viewport.name, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    test('loads without JavaScript errors, broken images or horizontal overflow', async ({
      page,
    }) => {
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.emulateMedia({ colorScheme: 'dark' });

      await page.goto(locales[0].path);
      await expect(page.locator('html')).toHaveCSS('color-scheme', 'light dark');
      const systemBackground = await page
        .locator('body')
        .evaluate((body) => getComputedStyle(body).backgroundColor);

      for (const locale of locales) {
        await page.getByRole('link', { name: locale.lang.toUpperCase(), exact: true }).click();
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
      expect(errors).toEqual([]);
    });
  });
}

test('internal links and anchors resolve', async ({ page, request }) => {
  const origin = 'https://a-zcare.github.io';
  const demo = origin + '/az-care-demo/';
  const routes = new Map([
    ['/', demo],
    ['/index.html', demo],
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
      } else {
        // Project Pages are deployed from separate repositories.
        const isProjectDemo =
          href.startsWith('/az-care-demo/') || href.startsWith('/az-platform-demo/');
        const response = await request.get(isProjectDemo ? origin + href : href);
        expect(response.ok(), href).toBe(true);
      }
    }
  }

  const arrivals = new Set(routes.values());
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.hostname === '127.0.0.1') return route.continue();
    if (arrivals.has(url.origin + url.pathname)) {
      return route.fulfill({ contentType: 'text/html', body: '<h1>Local redirect fixture</h1>' });
    }
    return route.abort();
  });
  for (const [path, target] of routes) {
    const response = await request.get(path);
    expect(response.ok(), path).toBe(true);
    const html = await response.text();
    const destination = path === '/azcare/' ? '/' : target;
    expect(html).toContain(`<link rel="canonical" href="${target}"`);
    expect(html).toContain(`content="0; url=${destination}"`);
    expect(html).toContain(`<a href="${destination}">`);
    await page.goto(path);
    await expect(page).toHaveURL(target);
    await expect(page.getByRole('heading', { name: 'Local redirect fixture' })).toBeVisible();
  }

  await page.goto('/device-lab.html#watch-device');
  await expect(page).toHaveURL(demo + 'device-lab.html#watch-device');
});
