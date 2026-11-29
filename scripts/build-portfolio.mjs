import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { format, resolveConfig } from 'prettier';
import { copy, languages, sections } from './portfolio-content.mjs';

const demoHome = 'https://a-zcare.github.io/az-care-demo/';
const portfolioPath = '/portfolio/';
const assetsPath = `${portfolioPath}assets/`;
const legacyCareAnchors = [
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
];
const escape = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const languagePath = (language) =>
  language === 'en' ? '/' : `${portfolioPath}${language}/`;

function card(project, index) {
  const label = (key) => escape(copy[key][index]);
  const name = escape(project.name);
  const demo = Array.isArray(project.demo) ? project.demo[index] : project.demo;
  return `<article class="project">
    <header>
      <p class="status">${escape(copy.status[project.status][index])}</p>
      <h3>${name}</h3>
      <p>${escape(project.description[index])}</p>
    </header>
    ${
      project.image
        ? `<figure>
      <a href="${assetsPath}${project.image}">
        <img src="${assetsPath}${project.image}" width="880" height="500" loading="lazy" alt="${label('screenshot')} · ${name}" />
      </a>
    </figure>`
        : ''
    }
    <details>
      <summary>${label('details')}</summary>
      <dl>
        <dt>${label('problem')}</dt><dd>${escape(project.problem[index])}</dd>
        <dt>${label('stack')}</dt><dd>${escape(project.stack)}</dd>
      </dl>
    </details>
    <p class="demo">${demo ? `<a href="${escape(demo)}" aria-label="${label('demo')} · ${name}">${label('demo')} <span aria-hidden="true">↗</span></a>` : label('noDemo')}</p>
  </article>`;
}

function portfolio(language, index) {
  const label = (key) => escape(copy[key][index]);
  const translations = languages
    .map(
      (locale) =>
        `<a href="${languagePath(locale)}" lang="${locale}" hreflang="${locale}"${locale === language ? ' aria-current="page"' : ''}>${locale.toUpperCase()}</a>`,
    )
    .join('\n');
  const sectionId = (id) => (language === 'en' && id === 'research' ? 'research-projects' : id);
  const categories = sections
    .map(({ id, title }) => `<a href="#${sectionId(id)}">${escape(title[index])}</a>`)
    .join('\n');

  return `<!doctype html>
<html lang="${language}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="${label('intro')}" />
    <title>${label('title')} | A-Z</title>
    ${languages.map((locale) => `<link rel="alternate" hreflang="${locale}" href="https://a-zcare.github.io${languagePath(locale)}" />`).join('\n')}
    <link rel="canonical" href="https://a-zcare.github.io${languagePath(language)}" />
    <link rel="stylesheet" href="${assetsPath}portfolio.css" />
    <script src="${assetsPath}theme.js" defer></script>
    ${language === 'en' ? `<script>
      const legacyCareAnchors = ${JSON.stringify(legacyCareAnchors)};
      if (legacyCareAnchors.includes(location.hash.slice(1))) {
        location.replace('${demoHome}' + location.hash);
      }
    </script>` : ''}
  </head>
  <body>
    <a class="skip" href="#projects">${label('skip')}</a>
    <header class="top">
      <div class="wrap top-inner">
        <a class="brand" href="${languagePath(language)}" aria-label="A-Z · ${label('title')}">A-Z</a>
        <div class="preferences">
          <nav class="languages" aria-label="${label('languages')}">${translations}</nav>
          <label class="theme" hidden>
            ${label('theme')}
            <select id="theme">
              <option value="system">${label('system')}</option>
              <option value="light">${label('light')}</option>
              <option value="dark">${label('dark')}</option>
            </select>
          </label>
        </div>
      </div>
    </header>
    <main id="projects" class="wrap">
      <div class="intro">
        <h1>${label('title')}</h1>
        <p>${label('intro')}</p>
      </div>
      <nav class="categories" aria-label="${label('categories')}">${categories}</nav>
      ${sections
        .map(
          ({ id, title, projects }) => `<section id="${sectionId(id)}" aria-labelledby="${id}-title">
        <h2 id="${id}-title">${escape(title[index])}</h2>
        <div class="grid">${projects.map((project) => card(project, index)).join('\n')}</div>
      </section>`,
        )
        .join('\n')}
    </main>
  </body>
</html>
`;
}

export const pages = new Map();
export const redirects = new Map([
  ['portfolio/index.html', '/'],
  ['azcare/index.html', demoHome],
]);
for (const route of ['ecosystem', 'hardware', 'watch', 'device-lab', 'privacy']) {
  const target = `${demoHome}${route}.html`;
  redirects.set(`${route}.html`, target);
  redirects.set(`${route}/index.html`, target);
}
for (const [file, target] of redirects) {
  const isPortfolio = target === '/';
  const title = isPortfolio ? 'Project portfolio' : 'A-Z Care';
  pages.set(
    file,
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="canonical" href="${target}" />
    <script>
      if (location.hash) {
        const target = new URL(document.querySelector('link[rel="canonical"]').href);
        target.hash = ${isPortfolio ? "location.hash === '#research' ? '#research-projects' : " : ''}location.hash;
        location.replace(target);
      }
    </script>
    <meta http-equiv="refresh" content="0; url=${target}" />
    <title>${title}</title>
  </head>
  <body>
    <main>
      <h1>${title}</h1>
      <p><a href="${target}">Continue to ${title}</a></p>
      ${isPortfolio ? '' : '<p><a href="/">Project portfolio</a></p>'}
    </main>
  </body>
</html>
`,
  );
}
languages.forEach((language, index) => {
  pages.set(`${languagePath(language).slice(1)}index.html`, portfolio(language, index));
});

export function formatPage(path, content) {
  return resolveConfig(path).then((options) => format(content, { ...options, filepath: path }));
}

if (process.argv.includes('--write')) {
  for (const [path, content] of pages) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, await formatPage(path, content));
  }
}
