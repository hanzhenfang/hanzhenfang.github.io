// Run with Node after changing any small icon. No build is needed for Pages.
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const page = new URL('index.html', root);
const before = readFileSync(page, 'utf8');
const types = {webp:'image/webp', svg:'image/svg+xml'};
const after = before.replace(/data-icon="([\w-]+\.(webp|svg))" (href|src)="[^"]*"/g,
  (_, file, ext, attr) => {
    const bytes = readFileSync(new URL('assets/' + file, root));
    if (bytes.length > 8192) throw new Error('Icon too large to inline: ' + file);
    return `data-icon="${file}" ${attr}="data:${types[ext]};base64,${bytes.toString('base64')}"`;
  });

if (before !== after) {
  if (process.argv.includes('--check')) throw new Error('Run node tools/inline-icons.mjs to update index.html');
  writeFileSync(page, after);
}
