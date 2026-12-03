import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { format, resolveConfig } from 'prettier';
import { careDemo, github, intro, projects, site } from './portfolio-content.mjs';

const assets = '/portfolio/assets/';
const title = 'A-Z Portfolio';
const groups = { products: 'Products & Platforms', tools: 'Open Source & Tools' };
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
    ['Home', '/'],
    [groups.products, '/#projects'],
    [groups.tools, '/#tools'],
    ['About', '/#about'],
    ['GitHub', github],
  ];
  return `<header class="site-header">
    <div class="shell header-layout">
      <a class="brand" href="/" aria-label="A-Z Portfolio home"><img src="${assets}mark.svg" width="36" height="36" alt="" /><span>A-Z</span></a>
      <nav class="desktop-nav" aria-label="Main">${links.map(([name, url]) => (name === 'Home' && home ? '<a href="/" aria-current="page">Home</a>' : anchor(name, url, '', name === 'GitHub' ? external : ''))).join('')}</nav>
      <details class="mobile-menu">
        <summary>Menu<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3 6h12M3 12h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></summary>
        <nav aria-label="Main">${links.map(([name, url]) => anchor(name, url, '', name === 'GitHub' ? external : '')).join('')}</nav>
      </details>
    </div>
  </header>`;
}

function documentPage(path, pageTitle, description, main, script = '') {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="dark" />
  <meta name="theme-color" content="#08090D" />
  <meta name="description" content="${escape(description)}" />
  <title>${escape(pageTitle)}</title>
  <link rel="canonical" href="${site + path}" />
  <link rel="icon" href="${assets}mark.svg" type="image/svg+xml" />
  <link rel="preload" href="${assets}geist.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="${assets}portfolio.css" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${title}" />
  <meta property="og:title" content="${escape(pageTitle)}" />
  <meta property="og:description" content="${escape(description)}" />
  <meta property="og:url" content="${site + path}" />
  <meta property="og:image" content="${site + assets}social.png" />
  <meta property="og:image:alt" content="A-Z Portfolio and its geometric ecosystem illustration" />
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
      <a class="brand" href="/" aria-label="A-Z Portfolio home"><img src="${assets}mark.svg" width="32" height="32" alt="" /><span>A-Z</span></a>
      ${anchor('About', '/#about')}
      ${anchor('GitHub', github, '', external)}
    </div>
  </footer>
</body>
</html>`;
}

function logo({ logo }) {
  const content = logo.file
    ? `<img src="${assets + logo.file}" width="28" height="28" alt="" />`
    : escape(logo.text);
  return `<span class="product-mark" aria-hidden="true">${content}</span>`;
}

function screenshot(shot, { lead = false, card = false } = {}) {
  const sizes = card ? '(max-width: 720px) 100vw, 65vw' : '(max-width: 720px) 100vw, 1100px';
  const image = `<img src="${assets + shot.file}" alt="${escape(shot.alt)}" width="${shot.width}" height="${shot.height}"${shot.small ? ` srcset="${assets + shot.small} 640w, ${assets + shot.file} ${shot.width}w" sizes="${sizes}"` : ''} ${lead ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />`;
  return `<figure class="${card ? 'card-figure' : 'gallery-figure'}">${image}${!card || shot.file.endsWith('.svg') ? `<figcaption>${escape(shot.caption)}</figcaption>` : ''}</figure>`;
}

function projectLinks(project, card = false) {
  const links = [];
  if (card)
    links.push(
      anchor(
        'Project details',
        projectPath(project),
        'primary-link',
        arrow,
        `Project details · ${project.name}`,
      ),
    );
  if (project.demo)
    links.push(
      anchor(
        'Live Demo',
        project.demo,
        card ? '' : 'button button-primary',
        external,
        `Live Demo · ${project.name}`,
      ),
    );
  for (const { name, url } of project.links ?? []) {
    if (!card || name === 'Device Lab')
      links.push(anchor(name, url, card ? '' : 'button', external));
  }
  if (project.github)
    links.push(
      anchor('GitHub', project.github, card ? '' : 'button', external, `GitHub · ${project.name}`),
    );
  return `<div class="actions">${links.join('')}</div>`;
}

function card(project) {
  return `<article class="project-card project-${project.id} tone-${project.color}">
    <div class="card-copy">
      <div class="project-category">${logo(project)}<span>${escape(project.category)}</span></div>
      <h3>${escape(project.name)}</h3>
      <p class="card-description">${escape(project.description)}</p>
      <p class="status">${escape(project.status)}</p>
      ${projectLinks(project, true)}
    </div>
    ${screenshot(project.screenshots[0], { card: true })}
  </article>`;
}

const legacyPortfolioAnchors = {
  projects: ['commercial', 'clients', 'enterprise', 'research-projects'],
  tools: ['open-source', 'ai-tools'],
};

function section(group, id) {
  return `<section class="project-section shell" id="${id}" aria-labelledby="${id}-heading" tabindex="-1">
    ${legacyPortfolioAnchors[id].map((anchor) => `<span id="${anchor}" class="legacy-anchor" aria-hidden="true"></span>`).join('')}
    <div class="section-heading"><h2 id="${id}-heading">${escape(groups[group])}</h2></div>
    <div class="project-grid grid-${group}">
      ${projects
        .filter((project) => project.group === group)
        .map(card)
        .join('')}
    </div>
  </section>`;
}

const home = documentPage(
  '/',
  `A-Z Portfolio · Independent Technology Development`,
  intro,
  `
  <main id="main" tabindex="-1">
    <div class="shell hero">
      <div class="hero-copy">
        <p class="eyebrow">INDEPENDENT TECHNOLOGY DEVELOPMENT</p>
        <h1>Technology without boundaries.</h1>
        <p class="lead">${intro}</p>
        <div class="actions">
          ${anchor('Explore projects', '#projects', 'button button-primary', arrow)}
          ${anchor('GitHub', github, 'button', external)}
        </div>
      </div>
      <div class="hero-art"><img src="${assets}ecosystem.svg" alt="" width="620" height="560" fetchpriority="high" /></div>
    </div>
    ${section('products', 'projects')}
    ${section('tools', 'tools')}
    <section class="shell about" id="about" aria-labelledby="about-heading" tabindex="-1">
      <h2 id="about-heading">About A-Z</h2>
      <div><p>A-Z is an independent technology initiative building business platforms, digital product concepts and open-source tools. This portfolio brings together public demos, project notes and source repositories.</p>
      ${anchor('A-Z on GitHub', github, 'primary-link', external)}</div>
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
  return documentPage(
    projectPath(project),
    `${project.name} · ${title}`,
    project.description,
    `
  <main class="shell detail tone-${project.color}" id="main" tabindex="-1">
    <div class="detail-heading">
      ${anchor(groups[project.group], project.group === 'products' ? '/#projects' : '/#tools', 'back-link')}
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
  const label = care ? 'A-Z Care' : portfolioHome ? title : 'A-Z Platform';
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
