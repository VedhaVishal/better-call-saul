// Copies the canonical markdown in docs/ into Starlight's content folder before
// each build. Source files stay plain markdown (readable on GitHub); here the
// first "# Heading" becomes the frontmatter title Starlight requires.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = join(dirname(fileURLToPath(import.meta.url)), '..');
const docs = join(site, '..');
const out = join(site, 'src', 'content', 'docs');

function convert(srcPath, destPath, order) {
  const text = readFileSync(srcPath, 'utf8').replace(/\r\n/g, '\n');
  const match = text.match(/^# (.+)\n/m);
  if (!match) throw new Error(`${srcPath}: no "# Title" heading`);
  const body = text.replace(match[0], '').trimStart();
  const front = ['---', `title: ${JSON.stringify(match[1].trim())}`];
  if (order !== undefined) front.push('sidebar:', `  order: ${order}`);
  front.push('---', '');
  mkdirSync(dirname(destPath), { recursive: true });
  writeFileSync(destPath, front.join('\n') + '\n' + body);
}

// Generated folders/files are rebuilt from scratch each time.
rmSync(join(out, 'adr'), { recursive: true, force: true });
for (const page of ['roadmap', 'kanban', 'progress']) {
  convert(join(docs, `${page}.md`), join(out, `${page}.md`));
}

const adrs = readdirSync(join(docs, 'adr'))
  .filter((f) => /^ADR-\d{3}.*\.md$/.test(f))
  .sort();
for (const file of adrs) {
  const number = Number(file.slice(4, 7));
  convert(join(docs, 'adr', file), join(out, 'adr', file.toLowerCase()), number);
}
console.log(`sync-docs: ${adrs.length} ADRs + roadmap, kanban, progress`);
