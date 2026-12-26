// Fail if a mesh/sprite colour is not in PALETTE_HEX. Light tints and scene backgrounds
// are quantized by the post pass and are not palette entries.
import { PALETTE_HEX } from '../src/render/palette.ts';
import { fail, read, walkFiles } from './lib/repo.ts';

const palette = new Set(PALETTE_HEX);
const files = walkFiles('src', (rel) => rel.endsWith('.ts'));
const errors: string[] = [];

const LITERAL = /(?:toon|glow)\(\s*(0x[0-9a-fA-F]+)/g;
const MATERIAL_COLOR = /new THREE\.(?:MeshToonMaterial|MeshBasicMaterial|PointsMaterial|LineBasicMaterial)\(\s*\{[^}]*color:\s*(0x[0-9a-fA-F]+)/g;
const NAMED = /(?:const|let)\s+(?:INK|LOCKED|COLORS|[A-Z_]*COLORS)\b[\s\S]*?(?:;|\n\n)/g;
const HEX = /0x[0-9a-fA-F]+/g;

function check(file: string, hex: string, why: string): void {
  const value = Number.parseInt(hex, 16);
  if (!palette.has(value)) errors.push(`${file}: ${why} ${hex} is not in PALETTE_HEX`);
}

for (const file of files) {
  if (file === 'src/render/palette.ts') continue;
  const source = read(file);
  for (const match of source.matchAll(LITERAL)) check(file, match[1], 'material');
  for (const match of source.matchAll(MATERIAL_COLOR)) check(file, match[1], 'material');
  if (file === 'src/world/town.ts' || file === 'src/ui/koiSprite.ts') {
    for (const block of source.matchAll(NAMED)) {
      for (const hex of block[0].match(HEX) ?? []) check(file, hex, 'named colour');
    }
  }
}

if (PALETTE_HEX.length !== 34) errors.push(`PALETTE_HEX length is ${PALETTE_HEX.length}, expected 34`);
if (new Set(PALETTE_HEX).size !== PALETTE_HEX.length) errors.push('PALETTE_HEX has duplicate entries');

if (errors.length) fail(errors);
console.log(`check-palette: ${PALETTE_HEX.length} colours, material literals ok`);
