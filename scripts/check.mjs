import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { formatPage, pages, redirects } from './build-portfolio.mjs';
import { copy, languages, projects, tools } from './portfolio-content.mjs';

assert.deepEqual(languages, ['en', 'lv', 'ru']);
assert.deepEqual(
  projects.map(({ name }) => name),
  ['A-Z Care', 'A-Z Platform', 'TaxSolutions', 'Flower Paradise'],
);
assert.deepEqual(
  tools.map(({ name }) => name),
  ['Top Deck', 'Agent Kit', 'Local AI', 'Document AI'],
);
assert.equal(redirects.size, 12);

function checkTranslations(values, label) {
  assert.equal(values.length, languages.length, label);
  assert(
    values.every((value) => typeof value === 'string' && value.trim()),
    label,
  );
}

for (const [key, values] of Object.entries(copy)) checkTranslations(values, key);
for (const entry of [...projects, ...tools]) checkTranslations(entry.description, entry.name);
for (const project of projects) {
  if (Array.isArray(project.image)) checkTranslations(project.image, project.name + ' screenshot');
  for (const image of [project.image].flat()) {
    assert(existsSync('portfolio/assets/' + image), image);
  }
  if (Array.isArray(project.demo)) checkTranslations(project.demo, project.name + ' demo');
  for (const demo of [project.demo].flat()) {
    assert.equal(new URL(demo).protocol, 'https:', project.name);
  }
}

for (const [file, content] of pages) {
  assert.equal(readFileSync(file, 'utf8'), await formatPage(file, content), 'Regenerate ' + file);
}
assert(existsSync('portfolio/assets/theme.js'));
assert(existsSync('portfolio/assets/portfolio.css'));
console.log(
  'OK: 3 locales, 4 projects, 4 tools, 12 redirect documents, generated HTML and local assets',
);
