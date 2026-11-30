import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { formatPage, pages, redirects } from './build-portfolio.mjs';
import { copy, intranet, languages, projects, toolGroups } from './portfolio-content.mjs';

assert.deepEqual(languages, ['en', 'lv', 'ru']);
assert.deepEqual(
  projects.map(({ name }) => name),
  ['A-Z Care', 'A-Z Platform', 'TaxSolutions', 'Flower Paradise', 'Device Lab'],
);
const tools = toolGroups.flatMap((group) => group.tools);
assert.deepEqual(
  tools.map(({ name }) => name),
  [
    'Top Deck',
    'Browser Bookmarks',
    'AZ Agent Kit',
    'AZ Local AI',
    'Azella for Telegram',
    'Azella for Discord',
    'Mute Sync',
  ],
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
for (const group of toolGroups) checkTranslations(group.title, 'Tool group');
for (const tool of tools) {
  if (tool.localizedName) checkTranslations(tool.localizedName, tool.name);
  if (tool.repo) assert.match(tool.repo, /^https:\/\/github\.com\/a-zcare\/[\w-]+$/);
}
for (const key of ['name', 'description', 'platforms']) checkTranslations(intranet[key], key);
for (const feature of intranet.features) {
  checkTranslations(feature.title, 'Intranet feature');
  checkTranslations(feature.text, 'Intranet feature description');
}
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
assert(existsSync('portfolio/assets/portfolio.css'));
console.log(
  'OK: 3 locales, 5 demos, Intranet case, 7 tools, 12 redirect documents, generated HTML and local assets',
);
