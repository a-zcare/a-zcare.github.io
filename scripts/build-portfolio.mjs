import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { format, resolveConfig } from 'prettier';
import { copy, languages, projects, title, tools } from './portfolio-content.mjs';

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

const languagePath = (language) => (language === 'en' ? '/' : `${portfolioPath}${language}/`);

function projectCard(project, index, position) {
  const label = (key) => escape(copy[key][index]);
  const name = escape(project.name);
  const image = Array.isArray(project.image) ? project.image[index] : project.image;
  const demo = Array.isArray(project.demo) ? project.demo[index] : project.demo;

  return `<article class="project">
    <img class="project-image" src="${assetsPath}${escape(image)}"
      width="1200" height="682"${position > 1 ? ' loading="lazy"' : ''}
      alt="${label('screenshot')} · ${name}" />
    <div class="project-body">
      <h2>${name}</h2>
      <p>${escape(project.description[index])}</p>
      <a class="demo" href="${escape(demo)}" aria-label="${label('demo')} · ${name}">${label('demo')}</a>
    </div>
  </article>`;
}

function toolCard(tool, index) {
  return `<article class="tool">
    <h3>${escape(tool.name)}</h3>
    <p>${escape(tool.description[index])}</p>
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
  return `<!doctype html>
<html lang="${language}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="${label('intro')}" />
    <title>${title}</title>
    ${languages.map((locale) => `<link rel="alternate" hreflang="${locale}" href="https://a-zcare.github.io${languagePath(locale)}" />`).join('\n')}
    <link rel="canonical" href="https://a-zcare.github.io${languagePath(language)}" />
    <link rel="stylesheet" href="${assetsPath}portfolio.css" />
    <script src="${assetsPath}theme.js" defer></script>
    ${
      language === 'en'
        ? `<script>
      const legacyCareAnchors = ${JSON.stringify(legacyCareAnchors)};
      if (legacyCareAnchors.includes(location.hash.slice(1))) {
        location.replace('${demoHome}' + location.hash);
      }
    </script>`
        : ''
    }
  </head>
  <body>
    <a class="skip" href="#projects">${label('skip')}</a>
    <header class="top">
      <div class="wrap top-inner">
        <a class="brand" href="${languagePath(language)}" aria-label="${title}">A-Z</a>
        <nav class="navigation" aria-label="${label('navigation')}">
          <a href="#projects">${label('projects')}</a>
          <a href="#tools">${label('tools')}</a>
        </nav>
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
    <main class="wrap">
      <div class="intro">
        <h1>${title}</h1>
        <p>${label('intro')}</p>
      </div>
      <section id="projects" class="project-grid" aria-label="${label('projects')}" tabindex="-1">
        ${projects.map((project, position) => projectCard(project, index, position)).join('\n')}
      </section>
      <section id="tools" class="tools" aria-labelledby="tools-title">
        <h2 id="tools-title">${label('tools')}</h2>
        <div class="tool-grid">${tools.map((tool) => toolCard(tool, index)).join('\n')}</div>
      </section>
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
  const pageTitle = isPortfolio ? title : 'A-Z Care';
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
        target.hash = ${isPortfolio ? "location.hash === '#research' ? '#projects' : " : ''}location.hash;
        location.replace(target);
      }
    </script>
    <meta http-equiv="refresh" content="0; url=${target}" />
    <title>${pageTitle}</title>
  </head>
  <body>
    <main>
      <h1>${pageTitle}</h1>
      <p><a href="${target}">Continue to ${pageTitle}</a></p>
      ${isPortfolio ? '' : `<p><a href="/">${title}</a></p>`}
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
