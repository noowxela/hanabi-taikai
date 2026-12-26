// Static pixel-pipeline rules that used to live only in skills and SDDs.
import { fail, read, walkFiles } from './lib/repo.ts';

const files = walkFiles('src', (rel) => rel.endsWith('.ts'));
const errors: string[] = [];

for (const file of files) {
  const source = read(file);
  if (file !== 'src/render/keyLight.ts' && /new THREE\.DirectionalLight\b/.test(source)) {
    errors.push(`${file}: DirectionalLight must be created through keyLight()`);
  }
  if (/\b(?:Bayer|bayer|dither)\b/.test(source)) {
    errors.push(`${file}: Bayer/dither must not appear in src`);
  }
  if (/LinearFilter/.test(source)) {
    errors.push(`${file}: LinearFilter breaks nearest sampling`);
  }
  if (file !== 'src/save.ts' && /localStorage/.test(source)) {
    errors.push(`${file}: localStorage must go through src/save.ts`);
  }

  for (const match of source.matchAll(/new THREE\.(PointsMaterial|LineBasicMaterial)\(\s*\{([\s\S]*?)\}\s*\)/g)) {
    if (!/depthWrite:\s*false/.test(match[2])) {
      errors.push(`${file}: ${match[1]} must set depthWrite: false`);
    }
  }
  for (const match of source.matchAll(/new THREE\.MeshBasicMaterial\(\s*\{([\s\S]*?)\}\s*\)/g)) {
    const body = match[1];
    if (/transparent:\s*true/.test(body) && !/depthWrite:\s*false/.test(body)) {
      errors.push(`${file}: transparent MeshBasicMaterial must set depthWrite: false`);
    }
  }
}

const pipeline = read('src/render/pixelPipeline.ts');
if (!/minFilter:\s*THREE\.NearestFilter/.test(pipeline) || !/magFilter:\s*THREE\.NearestFilter/.test(pipeline)) {
  errors.push('src/render/pixelPipeline.ts: low-res target must use NearestFilter');
}

const materials = read('src/render/materials.ts');
if (!/minFilter = THREE\.NearestFilter/.test(materials) || !/magFilter = THREE\.NearestFilter/.test(materials)) {
  errors.push('src/render/materials.ts: toon gradient map must use NearestFilter');
}

const key = read('src/render/keyLight.ts');
if (!/KEY_DIRECTION = \[-8, 20, 6\]/.test(key)) {
  errors.push('src/render/keyLight.ts: key direction must stay (-8, 20, 6)');
}

const saveKeys = walkFiles('src', (rel) => rel.endsWith('.ts')).flatMap((file) =>
  [...read(file).matchAll(/SAVE_KEY = '([^']+)'/g)].map((match) => ({ file, key: match[1] })),
);
for (const { file, key: saveKey } of saveKeys) {
  if (!/^[a-z]+\.v1$/.test(saveKey)) errors.push(`${file}: SAVE_KEY ${saveKey} must look like feature.v1`);
}

if (errors.length) fail(errors);
console.log('check-render: nearest sampling, key light, depthWrite, save prefix ok');
