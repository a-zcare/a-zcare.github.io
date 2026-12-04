import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { formatPage, metadata, pages, redirects } from './build-portfolio.mjs';
import { projects, site } from './portfolio-content.mjs';

const publicFields = new Set([
  'id',
  'slug',
  'name',
  'group',
  'category',
  'description',
  'summary',
  'overview',
  'status',
  'development',
  'color',
  'logo',
  'screenshots',
  'demo',
  'github',
  'links',
  'stack',
  'features',
]);
const repositories = new Set([
  'az-platform-demo',
  'az-care-demo',
  'taxsolutions',
  'FlowerParadise',
  'az-local-ai',
  'az-agent-kit',
  'chrome-tabdeck',
  'azella',
]);
const demoPaths = new Set([
  '/az-care-demo/',
  '/az-care-demo/device-lab.html',
  '/az-platform-demo/',
  '/taxsolutions/en/',
  '/FlowerParadise/',
]);

assert.deepEqual(
  projects.map(({ slug }) => slug),
  [
    'az-platform',
    'az-care',
    'azella',
    'taxsolutions',
    'flower-paradise',
    'az-ai-center',
    'chrome-tabdeck',
  ],
);
assert.deepEqual(
  projects.map(({ group }) => group),
  ['products', 'products', 'products', 'clients', 'clients', 'tools', 'tools'],
);

for (const project of projects) {
  assert(
    Object.keys(project).every((field) => publicFields.has(field)),
    project.id,
  );
  for (const [object, fields] of [
    [project.logo, ['file', 'text']],
    ...project.screenshots.map((shot) => [
      shot,
      ['file', 'width', 'height', 'small', 'alt', 'caption', 'card'],
    ]),
    ...project.screenshots
      .filter(({ card }) => card)
      .map(({ card }) => [card, ['file', 'preview', 'width', 'height', 'alt']]),
    ...(project.links ?? []).map((link) => [link, ['name', 'url']]),
  ]) {
    assert(
      Object.keys(object).every((field) => fields.includes(field)),
      project.id,
    );
  }
  for (const url of [
    project.demo,
    project.github,
    ...(project.links ?? []).map(({ url }) => url),
  ].filter(Boolean)) {
    const target = new URL(url);
    assert(!target.search && !target.hash && !target.username && !target.password, project.id);
    assert(
      (target.origin === site && demoPaths.has(target.pathname)) ||
        (target.origin === 'https://github.com' &&
          target.pathname.startsWith('/a-zcare/') &&
          repositories.has(target.pathname.slice(9).replace(/\/releases$/, ''))),
      `Unexpected public URL for ${project.id}`,
    );
  }
  assert(project.screenshots.length > 0 && project.features.length > 0 && project.stack.length > 0);
  for (const asset of [
    project.logo.file,
    ...project.screenshots.flatMap(({ file, small, card }) => [
      file,
      small,
      card?.file,
      card?.preview,
    ]),
  ].filter(Boolean)) {
    assert.match(asset, /^[a-z0-9][a-z0-9.-]+\.(?:png|webp|svg)$/);
    assert(readFileSync(join('portfolio/assets', asset)).length > 0, asset);
  }
  for (const shot of project.screenshots) {
    assert(Number.isInteger(shot.width) && shot.width > 0);
    assert(Number.isInteger(shot.height) && shot.height > 0);
    assert(shot.alt && shot.caption);
  }
}

for (const [file, content] of pages) {
  const checked = readFileSync(file, 'utf8');
  assert.equal(checked, await formatPage(file, content), 'Regenerate ' + file);
  assert.match(checked, /<html lang="en">/);
  if (!redirects.has(file)) {
    assert.match(checked, /name="color-scheme" content="light dark"/);
    assert.match(checked, /property="og:image"/);
  }
}
for (const [file, content] of metadata) assert.equal(readFileSync(file, 'utf8'), content);
assert.deepEqual(readdirSync('projects').sort(), projects.map(({ slug }) => slug).sort());
console.log(
  `Verified 7 project pages, ${redirects.size} legacy redirects, registry allowlists, local assets and metadata.`,
);
