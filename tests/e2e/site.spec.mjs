import { expect, test } from '@playwright/test';
import { legacyCareAnchors, redirects } from '../../scripts/build-portfolio.mjs';
import { careDemo, github, projects } from '../../scripts/portfolio-content.mjs';

const paths = ['/', ...projects.map(({ slug }) => `/projects/${slug}/`)];
const viewports = [
  { width: 320, height: 700 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 900 },
  { width: 1440, height: 900 },
];

for (const viewport of viewports) {
  test.describe(`${viewport.width}px`, () => {
    test.use({ viewport, colorScheme: 'light', reducedMotion: 'reduce' });

    for (const [index, path] of paths.entries()) {
      test(`${path} renders with loaded assets and no overflow`, async ({ page }) => {
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        page.on('response', (response) => {
          if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
        });
        expect((await page.goto(path)).ok()).toBe(true);
        await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
        await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(
          index ? projects[index - 1].name : 'Portfolio',
        );
        for (const image of await page.locator('main img:visible').all()) {
          await image.scrollIntoViewIfNeeded();
          await expect.poll(() => image.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
          viewport.width,
        );
        expect(errors).toEqual([]);
      });
    }
  });
}

test('home sections, project links and detail navigation match the registry', async ({
  page,
  baseURL,
}) => {
  await page.goto('/');
  await expect(page.locator('#projects article h3')).toHaveText(['Platform', 'Care', 'Azella']);
  await expect(page.locator('#clients article h3')).toHaveText(['TaxSolutions', 'Flower Paradise']);
  await expect(page.locator('#tools article h3')).toHaveText(['AI Center', 'Top Deck']);
  await expect(page.locator('.project-row')).toHaveCount(projects.length);
  await expect(page.locator('main')).not.toContainText(/A-Z|AZ /);
  await expect(page.getByRole('link', { name: 'Device Lab' })).toHaveAttribute(
    'href',
    careDemo + 'device-lab.html',
  );
  for (const project of projects) {
    await expect(page.getByRole('link', { name: 'Details · ' + project.name })).toHaveAttribute(
      'href',
      `/projects/${project.slug}/`,
    );
  }
  await page.getByRole('link', { name: 'Details · ' + projects[0].name }).click();
  for (const [index, project] of projects.entries()) {
    await expect(page).toHaveURL(baseURL + paths[index + 1]);
    await expect(page.getByRole('heading', { name: 'Development status' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'GitHub · ' + project.name })).toHaveAttribute(
      'href',
      project.github,
    );
    if (project.demo)
      await expect(page.getByRole('link', { name: 'Live Demo · ' + project.name })).toHaveAttribute(
        'href',
        project.demo,
      );
    await page.getByRole('link', { name: /Next project/ }).click();
  }
  await expect(page).toHaveURL(baseURL + paths[1]);
});

test('wide screens show a large preview pane, smaller screens show images inline', async ({
  page,
}) => {
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const rows = await page.locator('.project-row article').all();
    const widths = await Promise.all(rows.map(async (row) => (await row.boundingBox()).width));
    for (const rowWidth of widths) expect(rowWidth).toBeCloseTo(widths[0], 0);
    const pane = page.locator('.preview-pane');
    if (width >= 1100) {
      await expect(pane).toBeVisible();
      await expect(page.locator('.row-preview').first()).toBeHidden();
      await page.locator('#tools .project-row').first().hover();
      await expect(pane.locator('img')).toHaveAttribute('src', /ai-center\.webp$/);
      await expect(pane.locator('figcaption')).toContainText('AI Center');
      expect((await pane.locator('img').boundingBox()).width).toBeGreaterThan(400);
    } else {
      await expect(pane).toBeHidden();
      await expect(page.locator('.row-preview')).toHaveCount(projects.length);
      await expect(page.locator('.row-preview').first()).toBeVisible();
    }
  }
});

test('theme follows the system and the toggle remembers the choice', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const body = page.locator('body');
  const toggle = page.getByRole('button', { name: 'Switch colour theme' });
  await expect(body).toHaveCSS('background-color', 'rgb(17, 17, 19)');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await toggle.click();
  await expect(body).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await page.goto('/projects/az-care/');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
});

test('skip link and section links work with a keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  const nav = page.getByRole('navigation', { name: 'Main' });
  await nav.getByRole('link', { name: 'Client concepts', exact: true }).press('Enter');
  await expect(page).toHaveURL(/#clients$/);
  await expect(page.locator('#clients')).toBeFocused();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(nav.getByRole('link', { name: /GitHub/ })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Switch colour theme' })).toBeVisible();
});

test('internal links, metadata and anchors resolve', async ({ page, request, baseURL }) => {
  const destinationLinks = new Set([
    github,
    ...projects.flatMap(({ demo, github, links }) =>
      [demo, github, ...(links ?? []).map(({ url }) => url)].filter(Boolean),
    ),
  ]);
  const anchors = new Map();
  const links = new Map();
  for (const path of paths) {
    await page.goto(path);
    anchors.set(
      path,
      new Set(await page.locator('[id]').evaluateAll((nodes) => nodes.map(({ id }) => id))),
    );
    links.set(
      path,
      await page
        .locator('a[href], link[rel="stylesheet"], link[rel="preload"], link[rel="icon"]')
        .evaluateAll((nodes) => [...new Set(nodes.map((node) => node.getAttribute('href')))]),
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://a-zcare.github.io' + path,
    );
  }
  for (const [path, hrefs] of links) {
    for (const href of hrefs) {
      const url = new URL(href, baseURL + path);
      if (url.origin !== baseURL) {
        expect(destinationLinks.has(href), href).toBe(true);
      } else if (url.hash) {
        expect(anchors.get(url.pathname)?.has(url.hash.slice(1)), href).toBe(true);
      } else {
        expect((await request.get(url.href)).ok(), href).toBe(true);
      }
    }
  }
  for (const asset of ['/robots.txt', '/sitemap.xml', '/portfolio/assets/social.png']) {
    expect((await request.get(asset)).ok(), asset).toBe(true);
  }
});

test('legacy paths preserve working destinations, queries and fragments', async ({
  page,
  baseURL,
}) => {
  await page.route(careDemo + '**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<h1>External demo fixture</h1>' }),
  );
  for (const [file, target] of redirects) {
    const path = '/' + file.replace(/index\.html$/, '');
    await page.goto(path);
    await expect(page).toHaveURL(new URL(target, baseURL).href);
  }
  for (const hash of legacyCareAnchors) {
    await page.goto('/#' + hash);
    await expect(page).toHaveURL(careDemo + '#' + hash);
  }
  for (const hash of [
    'commercial',
    'clients',
    'open-source',
    'ai-tools',
    'enterprise',
    'research-projects',
  ]) {
    await page.goto('/#' + hash);
    await expect(page.locator('#' + hash)).toHaveCount(1);
  }
  await page.goto('/portfolio/lv/?ref=legacy#research');
  await expect(page).toHaveURL(baseURL + '/?ref=legacy#projects');
  await page.goto('/device-lab.html?ref=legacy#watch-device');
  await expect(page).toHaveURL(careDemo + 'device-lab.html?ref=legacy#watch-device');
  await page.goto('/portfolio/ru/intranet/');
  await expect(page.locator('#intranet')).toBeVisible();
});
