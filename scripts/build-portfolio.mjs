import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { format, resolveConfig } from 'prettier';
import { careDemo, github, intro, projects, site } from './portfolio-content.mjs';

const assets = '/portfolio/assets/';
const title = 'Portfolio';
const groups = {
  products: {
    id: 'projects',
    name: 'Products',
    aliases: ['commercial', 'enterprise', 'research-projects'],
  },
  clients: { id: 'clients', name: 'Client concepts', aliases: [] },
  tools: { id: 'tools', name: 'Open source', aliases: ['open-source', 'ai-tools'] },
};
export const legacyCareAnchors = [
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
const projectPath = ({ slug }) => `/projects/${slug}/`;
const arrow =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h9m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const external =
  '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function anchor(name, url, className = '', icon = '', label = '') {
  return `<a href="${escape(url)}"${className ? ` class="${className}"` : ''}${label ? ` aria-label="${escape(label)}"` : ''}>${escape(name)}${icon}</a>`;
}

function navigation(home) {
  const links = [
    ...Object.values(groups).map(({ id, name }) => [name, '/#' + id]),
    ['About', '/#about'],
    ['GitHub', github],
  ];
  const themeButton =
    '<button class="theme-toggle" type="button" aria-label="Switch colour theme" data-theme-toggle><span aria-hidden="true"></span></button>';
  return `<header class="site-header">
    <div class="shell header-layout">
      <a class="wordmark" href="/"${home ? ' aria-current="page"' : ''}>Portfolio</a>
      <nav class="site-nav" aria-label="Main">${links.map(([name, url]) => anchor(name, url, '', name === 'GitHub' ? external : '')).join('')}</nav>
      ${themeButton}
    </div>
  </header>`;
}

function documentPage(path, pageTitle, description, main, script = '') {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light dark" />
  <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#111113" media="(prefers-color-scheme: dark)" />
  <script>try{const t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
  <meta name="description" content="${escape(description)}" />
  <title>${escape(pageTitle)}</title>
  <link rel="canonical" href="${site + path}" />
  <link rel="icon" href="${assets}favicon.svg" type="image/svg+xml" />
  <link rel="preload" href="${assets}geist.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="${assets}portfolio.css" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${title}" />
  <meta property="og:title" content="${escape(pageTitle)}" />
  <meta property="og:description" content="${escape(description)}" />
  <meta property="og:url" content="${site + path}" />
  <meta property="og:image" content="${site + assets}social.png" />
  <meta property="og:image:alt" content="Portfolio" />
  <meta name="twitter:card" content="summary_large_image" />
  ${script}
  <script src="${assets}navigation.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  ${navigation(path === '/')}
  ${main}
  <footer class="site-footer">
    <div class="shell footer-layout">
      <span>Portfolio</span>
      ${anchor('GitHub', github, '', external)}
    </div>
  </footer>
</body>
</html>`;
}

function logo() {
  return '';
}

function screenshot(shot, { lead = false, card = false } = {}) {
  const sizes = card ? '(max-width: 1099px) 100vw, 480px' : '(max-width: 720px) 100vw, 1100px';
  const srcset = shot.small
    ? ` srcset="${assets + shot.small} 640w, ${assets + shot.file} ${shot.width}w" sizes="${sizes}"`
    : '';
  const image = `<img src="${assets + shot.file}" alt="${escape(shot.alt)}" width="${shot.width}" height="${shot.height}"${srcset} ${lead ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />`;
  return `<figure class="${card ? 'card-figure' : 'gallery-figure'}">${image}${!card ? `<figcaption>${escape(shot.caption)}</figcaption>` : ''}</figure>`;
}

function projectLinks(project, card = false) {
  const links = [];
  if (project.demo)
    links.push(
      anchor(
        card ? 'Demo' : 'Live demo',
        project.demo,
        card ? '' : 'button button-primary',
        external,
        `Live Demo · ${project.name}`,
      ),
    );
  for (const { name, url } of project.links ?? []) {
    if (!card || name === 'Device Lab' || name === 'Releases')
      links.push(anchor(name, url, card ? '' : 'button', external));
  }
  if (project.github && (!card || project.id !== 'az-care'))
    links.push(
      anchor(
        card ? 'Code' : 'Source',
        project.github,
        card ? '' : 'button',
        external,
        `GitHub · ${project.name}`,
      ),
    );
  return `<div class="actions">${links.join('')}</div>`;
}

function card(project) {
  const shot = project.screenshots[0];
  const stack = project.stack.slice(0, 3).map(escape).join(' · ');
  const preview = assets + shot.file;
  return `<li class="project-row" data-preview="${preview}" data-preview-alt="${escape(shot.alt)}" data-preview-caption="${escape(project.name + ' · ' + shot.caption)}">
    <article>
      <div class="row-main">
        <h3><a href="${projectPath(project)}" aria-label="Details · ${escape(project.name)}">${escape(project.name)}</a></h3>
        <p class="row-summary">${escape(project.summary)}</p>
        <p class="row-meta"><span class="tag">${escape(project.status)}</span><span>${escape(project.category)} · ${stack}</span></p>
      </div>
      ${projectLinks(project, true)}
      <div class="row-preview">${screenshot(shot, { card: true })}</div>
    </article>
  </li>`;
}

function section(group, { id, name, aliases }) {
  const items = projects.filter((project) => project.group === group);
  return `<section class="project-section" id="${id}" aria-labelledby="${id}-heading" tabindex="-1">
    ${aliases.map((alias) => `<span id="${alias}" class="legacy-anchor" aria-hidden="true"></span>`).join('')}
    <h2 id="${id}-heading" class="section-title">${escape(name)} <span class="count">${items.length}</span></h2>
    <ul class="project-list" role="list">${items.map(card).join('')}</ul>
  </section>`;
}

const home = documentPage(
  '/',
  `Portfolio · Products, client concepts and open source`,
  intro,
  `
  <main id="main" tabindex="-1">
    <div class="shell hero">
      <h1>Portfolio</h1>
      <p class="lead">${intro}</p>
    </div>
    <div class="shell work">
      <div class="work-list">
        ${Object.entries(groups)
          .map(([group, settings]) => section(group, settings))
          .join('')}
      </div>
      <aside class="preview-pane" aria-hidden="true">
        <figure>
          <img src="${assets + projects[0].screenshots[0].file}" alt="" width="${projects[0].screenshots[0].width}" height="${projects[0].screenshots[0].height}" decoding="async" />
          <figcaption>${escape(projects[0].name + ' · ' + projects[0].screenshots[0].caption)}</figcaption>
        </figure>
      </aside>
    </div>
    <section class="shell about" id="about" aria-labelledby="about-heading" tabindex="-1">
      <h2 id="about-heading">About</h2>
      <div><p>Independent development of business platforms, product concepts and open-source tools. Public demos run in the browser with fictional data; source code is published where a project is open source.</p>
      ${anchor('All repositories on GitHub', github, 'primary-link', external)}</div>
    </section>
  </main>`,
  `<script>
    const legacy = ${JSON.stringify(legacyCareAnchors)};
    if (legacy.includes(location.hash.slice(1))) location.replace('${careDemo}' + location.search + location.hash);
  </script>`,
);

function detail(project, previous, next) {
  const features = project.features
    .map(
      ([name, text]) =>
        `<div${name === 'Intranet' ? ' id="intranet"' : ''}><dt>${escape(name)}</dt><dd>${escape(text)}</dd></div>`,
    )
    .join('');
  const { id, name } = groups[project.group];
  return documentPage(
    projectPath(project),
    `${project.name} · ${title}`,
    project.description,
    `
  <main class="shell detail tone-${project.color}" id="main" tabindex="-1">
    <div class="detail-heading">
      ${anchor(name, '/#' + id, 'back-link')}
      <div class="project-category">${logo(project)}<span>${escape(project.category)}</span></div>
      <h1>${escape(project.name)}</h1>
      <p class="lead">${escape(project.description)}</p>
      <p class="status">${escape(project.status)}</p>
      ${projectLinks(project)}
    </div>
    <section class="gallery" aria-label="Project gallery">
      ${project.screenshots.map((shot, index) => screenshot(shot, { lead: index === 0 })).join('')}
    </section>
    <div class="detail-content">
      <section><h2>Overview</h2><p>${escape(project.overview)}</p></section>
      <section><h2>Features</h2><dl class="features">${features}</dl></section>
      <section><h2>Technology</h2><ul class="stack">${project.stack.map((item) => `<li>${escape(item)}</li>`).join('')}</ul></section>
      <section><h2>Development status</h2><p>${escape(project.development)}</p></section>
    </div>
    <nav class="project-nav" aria-label="Project navigation">
      <a href="${projectPath(previous)}"><span>Previous project</span>${escape(previous.name)}</a>
      <a href="${projectPath(next)}"><span>Next project</span>${escape(next.name)}${arrow}</a>
    </nav>
  </main>`,
  );
}

export const redirects = new Map([
  ['portfolio/index.html', '/'],
  ['portfolio/lv/index.html', '/'],
  ['portfolio/ru/index.html', '/'],
  ['portfolio/intranet/index.html', '/projects/az-platform/#intranet'],
  ['portfolio/lv/intranet/index.html', '/projects/az-platform/#intranet'],
  ['portfolio/ru/intranet/index.html', '/projects/az-platform/#intranet'],
  ['azcare/index.html', careDemo],
]);
for (const route of ['ecosystem', 'hardware', 'watch', 'device-lab', 'privacy']) {
  redirects.set(`${route}.html`, `${careDemo}${route}.html`);
  redirects.set(`${route}/index.html`, `${careDemo}${route}.html`);
}

function redirectPage(target) {
  const portfolioHome = target === '/';
  const care = target.startsWith(careDemo);
  const label = care ? 'Care' : portfolioHome ? title : 'Platform';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex" />
  <link rel="canonical" href="${care ? target : site + target.split('#')[0]}" />
  <link rel="stylesheet" href="${assets}portfolio.css" />
  <script>
    const destination = new URL(${JSON.stringify(target)}, location.origin);
    destination.search = location.search;
    ${portfolioHome ? "destination.hash = location.hash === '#research' ? '#projects' : location.hash;" : care ? 'destination.hash = location.hash;' : ''}
    location.replace(destination);
  </script>
  <noscript><meta http-equiv="refresh" content="0; url=${target}" /></noscript>
  <title>${label}</title>
</head>
<body><main class="shell redirect"><h1>${label}</h1><p>${anchor(`Continue to ${label}`, target)}</p></main></body>
</html>`;
}

export const pages = new Map([['index.html', home]]);
for (const [index, project] of projects.entries()) {
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];
  pages.set(projectPath(project).slice(1) + 'index.html', detail(project, previous, next));
}
for (const [path, target] of redirects) pages.set(path, redirectPage(target));

const canonicalPaths = ['/', ...projects.map(projectPath)];
export const metadata = new Map([
  [
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${canonicalPaths.map((path) => `  <url><loc>${site + path}</loc></url>`).join('\n')}\n</urlset>\n`,
  ],
  ['robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`],
]);

export async function formatPage(path, content) {
  return format(content, { ...(await resolveConfig(path)), filepath: path });
}

if (process.argv.includes('--write')) {
  for (const [path, content] of pages) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, await formatPage(path, content));
  }
  for (const [path, content] of metadata) writeFileSync(path, content);
}
