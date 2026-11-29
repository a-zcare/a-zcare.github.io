import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { formatPage, pages, redirects } from './build-portfolio.mjs';
import { copy, languages, sections } from './portfolio-content.mjs';

const requiredSections = [
  'commercial',
  'clients',
  'open-source',
  'ai-tools',
  'enterprise',
  'research',
];

assert.deepEqual(languages, ['en', 'lv', 'ru']);
assert.deepEqual(
  sections.map(({ id }) => id),
  requiredSections,
);
assert.equal(redirects.size, 12);

function checkTranslations(values, label) {
  assert.equal(values.length, languages.length, label);
  assert(
    values.every((value) => typeof value === 'string' && value.trim()),
    label,
  );
}

for (const [key, values] of Object.entries(copy)) {
  if (key !== 'status') checkTranslations(values, key);
}
for (const [key, values] of Object.entries(copy.status)) checkTranslations(values, key);

for (const section of sections) {
  checkTranslations(section.title, section.id);
  assert(section.projects.length, section.id);
  for (const project of section.projects) {
    assert(project.name.trim() && project.stack.trim(), section.id);
    assert(Object.hasOwn(copy.status, project.status), project.name);
    checkTranslations(project.description, project.name + ' description');
    checkTranslations(project.problem, project.name + ' problem');
    if (project.image) assert(existsSync('portfolio/assets/' + project.image), project.image);
    if (Array.isArray(project.demo)) checkTranslations(project.demo, project.name + ' demo');
  }
}

for (const [file, content] of pages) {
  assert.equal(readFileSync(file, 'utf8'), await formatPage(file, content), 'Regenerate ' + file);
}
assert(existsSync('portfolio/assets/theme.js'));
assert(existsSync('portfolio/assets/portfolio.css'));
console.log('OK: 3 locales, 6 categories, 12 redirect documents, generated HTML and local assets');
