import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { redirects } from './build-portfolio.mjs';
import { github, projects } from './portfolio-content.mjs';

const curl = promisify(execFile);
const destinations = new Set([github, ...redirects.values()]);
for (const project of projects) {
  for (const url of [
    project.demo,
    project.github,
    ...(project.links ?? []).map(({ url }) => url),
  ]) {
    if (url) destinations.add(url);
  }
}
const external = [...destinations].filter((url) => url.startsWith('https://'));
const results = await Promise.allSettled(
  external.map(async (url) => {
    const { stdout } = await curl('curl', [
      '--fail',
      '--location',
      '--silent',
      '--show-error',
      '--max-time',
      '20',
      '--retry',
      '2',
      '--output',
      '/dev/null',
      '--write-out',
      '%{http_code}',
      url,
    ]);
    console.log(`${stdout} ${url}`);
  }),
);
for (const [index, result] of results.entries()) {
  if (result.status === 'fulfilled') continue;
  console.error(`Failed public link: ${external[index]}`);
  process.exitCode = 1;
}
