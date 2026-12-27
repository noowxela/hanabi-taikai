import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

export const ROOT = join(import.meta.dirname, '..', '..');

export function read(rel: string): string {
  return readFileSync(join(ROOT, rel), 'utf8');
}

export function walkFiles(dir: string, pred: (rel: string) => boolean): string[] {
  const out: string[] = [];
  const abs = join(ROOT, dir);
  const visit = (current: string): void => {
    for (const name of readdirSync(current)) {
      const path = join(current, name);
      const rel = relative(ROOT, path);
      if (statSync(path).isDirectory()) {
        if (name === 'node_modules' || name === 'dist' || name === '.git') continue;
        visit(path);
      } else if (pred(rel)) {
        out.push(rel);
      }
    }
  };
  visit(abs);
  return out.sort();
}

export function fail(messages: string[]): never {
  for (const message of messages) console.error(message);
  process.exit(1);
}
