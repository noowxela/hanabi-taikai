// After a Pages build, asset URLs must use the /hanabi-taikai/ base.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, fail, read } from './lib/repo.ts';

const index = join(ROOT, 'dist/index.html');
if (!existsSync(index)) fail(['dist/index.html is missing; run the Pages build first']);
const html = read('dist/index.html');
if (!html.includes('/hanabi-taikai/')) {
  fail(['Pages build output does not reference base /hanabi-taikai/']);
}
if (html.includes('src="/src/main.ts"') || html.includes('href="/src/')) {
  fail(['Pages build still references local /src paths']);
}
console.log('check-pages-base: dist uses /hanabi-taikai/');
