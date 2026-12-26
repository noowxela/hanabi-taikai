// Agent-facing markdown consistency: links, Node version, leftover stale claims.
import { existsSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { ROOT, fail, read, walkFiles } from './lib/repo.ts';

const errors: string[] = [];
const docs = walkFiles('.', (rel) => rel.endsWith('.md') && !rel.startsWith('docs/archive/'));

const LINK = /\[[^\]]*]\(([^)]+)\)/g;

for (const file of docs) {
  const source = read(file);
  for (const match of source.matchAll(LINK)) {
    const href = match[1].split('#')[0].trim();
    if (!href || /^(https?:|mailto:)/.test(href)) continue;
    const target = normalize(join(dirname(file), href));
    if (!existsSync(join(ROOT, target))) errors.push(`${file}: broken link ${href}`);
  }
}

const nvm = read('.nvmrc').trim();
const engines = JSON.parse(read('package.json')).engines?.node as string | undefined;
const readme = read('README.md');
const agents = read('AGENTS.md');
if (nvm !== '24') errors.push(`.nvmrc is ${nvm}, expected 24`);
if (engines !== '>=24') errors.push(`package.json engines.node is ${engines}, expected >=24`);
if (!/Node\.js 24/.test(readme)) errors.push('README.md must require Node.js 24');
if (/20\.19|22\.12/.test(readme) || /20\.19|22\.12/.test(agents)) {
  errors.push('README.md or AGENTS.md still mentions Node 20.19/22.12');
}

const skill = read('.cursor/skills/pixel-art/SKILL.md');
if (/town 11/.test(skill)) errors.push('pixel-art skill still says town 11 px/unit');
if (/pixel_art_primer_zh/.test(skill)) errors.push('pixel-art skill still points at the duplicate ZH primer');

const verify = read('.cursor/skills/verify-hanabi-taikai/SKILL.md');
if (/20\.19|22\.12/.test(verify)) errors.push('verify skill still mentions Node 20.19/22.12');

if (!existsSync(join(ROOT, 'docs/archive/README.md'))) {
  errors.push('docs/archive/README.md is missing');
}

const ci = read('.github/workflows/ci.yml');
for (const needle of ['npm run check', 'npm run lint', 'npm test', 'npm run solve:train', 'npm run build']) {
  if (!ci.includes(needle)) errors.push(`.github/workflows/ci.yml must run ${needle}`);
}

if (errors.length) fail(errors);
console.log(`check-docs: ${docs.length} markdown files, links and Node version ok`);
