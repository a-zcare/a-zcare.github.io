import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { format, resolveConfig } from 'prettier';
import { copy, intranet, languages, projects, title, toolGroups } from './portfolio-content.mjs';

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

const casePath = (language) =>
  `${language === 'en' ? portfolioPath : languagePath(language)}intranet/`;

function intranetIllustration(index) {
  const label = (key) => escape(copy[key][index]);
  return `<div class="intranet-illustration" aria-hidden="true">
    <div class="intranet-preview">
      <div class="preview-bar">${escape(intranet.name[index])}</div>
      <div class="preview-grid">
        <div class="preview-panel">
          <strong>${escape(intranet.features[0].title[index])}</strong>
          <p>${label('mockNews')}</p>
          <strong>${escape(intranet.features[1].title[index])}</strong>
          <p>${label('mockDocument')}</p>
        </div>
        <div class="preview-panel">
          <strong>${label('mockCalendar')}</strong>
          <div class="preview-days"><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span></div>
          <p>Mira Linden · ${label('mockVacation')}</p>
        </div>
      </div>
    </div>
  </div>`;
}

function intranetCard(language, index) {
  return `<article class="project">
    ${intranetIllustration(index)}
    <div class="project-body">
      <h2>${escape(intranet.name[index])}</h2>
      <p>${escape(intranet.description[index])}</p>
      <a class="demo case-link" href="${casePath(language)}">${escape(copy.caseStudy[index])}</a>
    </div>
  </article>`;
}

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
  const name = escape(tool.localizedName?.[index] ?? tool.name);
  const github = tool.repo
    ? `<a class="repo" href="${escape(tool.repo)}" aria-label="${escape(copy.repositories[index])} · ${name}">GitHub</a>`
    : '';
  return `<article class="tool">
    <h4>${name}</h4>
    <p>${escape(tool.description[index])}</p>
    ${github}
  </article>`;
}

function toolGroup(group, index) {
  return `<div class="tool-group">
    <h3>${escape(group.title[index])}</h3>
    <div class="tool-grid">${group.tools.map((tool) => toolCard(tool, index)).join('\n')}</div>
  </div>`;
}

function portfolio(language, index, isCase = false) {
  const label = (key) => escape(copy[key][index]);
  const pagePath = isCase ? casePath : languagePath;
  const pageTitle = isCase ? `${escape(intranet.name[index])} · ${title}` : title;
  const description = isCase ? escape(intranet.description[index]) : label('intro');
  const home = isCase ? languagePath(language) : '';
  const translations = languages
    .map(
      (locale) =>
        `<a href="${pagePath(locale)}" lang="${locale}" hreflang="${locale}"${locale === language ? ' aria-current="page"' : ''}>${locale.toUpperCase()}</a>`,
    )
    .join('\n');
  const content = isCase
    ? `<main class="wrap" id="case" tabindex="-1">
      <div class="intro">
        <h1>${escape(intranet.name[index])}</h1>
        <p>${description}</p>
      </div>
      <figure class="case-figure">
        ${intranetIllustration(index)}
        <figcaption>${label('caseIllustration')}</figcaption>
      </figure>
      <p class="case-platforms">${escape(intranet.platforms[index])}</p>
      <div class="case-features">
        ${intranet.features.map((feature) => `<section><h2>${escape(feature.title[index])}</h2><p>${escape(feature.text[index])}</p></section>`).join('\n')}
      </div>
    </main>`
    : `<main class="wrap">
      <div class="intro">
        <h1>${title}</h1>
        <p>${description}</p>
      </div>
      <section id="projects" class="project-grid" aria-label="${label('projects')}" tabindex="-1">
        ${projects.map((project, position) => projectCard(project, index, position)).join('\n')}
        ${intranetCard(language, index)}
      </section>
      <section id="tools" class="tools" aria-labelledby="tools-title">
        <h2 id="tools-title">${label('tools')}</h2>
        ${toolGroups.map((group) => toolGroup(group, index)).join('\n')}
      </section>
    </main>`;
  return `<!doctype html>
<html lang="${language}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="${description}" />
    <title>${pageTitle}</title>
    ${languages.map((locale) => `<link rel="alternate" hreflang="${locale}" href="https://a-zcare.github.io${pagePath(locale)}" />`).join('\n')}
    <link rel="canonical" href="https://a-zcare.github.io${pagePath(language)}" />
    <link rel="stylesheet" href="${assetsPath}portfolio.css" />
    ${
      !isCase && language === 'en'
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
    <a class="skip" href="${isCase ? '#case' : '#projects'}">${label(isCase ? 'skipCase' : 'skip')}</a>
    <header class="top">
      <div class="wrap top-inner">
        <a class="brand" href="${languagePath(language)}" aria-label="${title}">A-Z</a>
        <nav class="navigation" aria-label="${label('navigation')}">
          <a href="${home}#projects">${label('projects')}</a>
          <a href="${home}#tools">${label('tools')}</a>
        </nav>
        <nav class="languages" aria-label="${label('languages')}">${translations}</nav>
      </div>
    </header>
    ${content}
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
  pages.set(`${casePath(language).slice(1)}index.html`, portfolio(language, index, true));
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
