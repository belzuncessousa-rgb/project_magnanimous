// BAL-02 flag index: for every flag name, where it is written and where it is read, in src/**/*.ts and content/**.
// A rough static scan (no execution): content writes are `[flag: x = ...]` / `[flag: x += ...]`, content reads are
// `flag.x` in conditions; source writes are `flags.x =`, `f.x =`, `flags['x'] =` (also ??=, +=), reads are any other
// mention. Usage: node tools/bal02/flag-index.mjs [flag ...]  (no argument: JSON of the whole index)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
const root = new URL('../../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const walk = (dir, out = []) => { for (const n of readdirSync(dir)) { const p = join(dir, n); statSync(p).isDirectory() ? walk(p, out) : out.push(p); } return out; };
const files = [...walk(join(root, 'src')).filter(p => p.endsWith('.ts')), ...walk(join(root, 'content')).filter(p => /\.(md|json)$/.test(p))];
const index = {};
const add = (name, kind, file, line) => { const e = (index[name] ??= { writes: [], reads: [] }); e[kind].push(`${relative(root, file).split(String.fromCharCode(92)).join('/')}:${line}`); };
for (const file of files) {
  const lines = readFileSync(file, 'utf8').split('\n');
  const isContent = !file.endsWith('.ts');
  lines.forEach((text, i) => {
    const ln = i + 1;
    if (isContent) {
      for (const m of text.matchAll(/\[flag:\s*([A-Za-z0-9_.]+)\s*(\+=|-=|=)/g)) add(m[1], 'writes', file, ln);
      for (const m of text.matchAll(/(?<![A-Za-z0-9_])flag\.([A-Za-z0-9_.]+?)(?=[^A-Za-z0-9_.]|\.\s|$)/g)) add(m[1].replace(/\.$/, ''), 'reads', file, ln);
    } else {
      for (const m of text.matchAll(/\b(?:flags|f|state\.flags|s\.flags)(?:\.([A-Za-z0-9_]+)|\[['"`]([A-Za-z0-9_.]+)['"`]\])(\s*(?:\?\?=|\+=|-=|=(?!=)))?/g)) {
        const name = m[1] ?? m[2]; add(name, m[3] ? 'writes' : 'reads', file, ln);
      }
    }
  });
}
const args = process.argv.slice(2);
if (!args.length) console.log(JSON.stringify(index));
else for (const a of args) { const e = index[a] ?? { writes: [], reads: [] }; console.log(`${a}\n  writes ${e.writes.length}: ${e.writes.slice(0, 8).join(', ')}\n  reads ${e.reads.length}: ${e.reads.slice(0, 12).join(', ')}`); }
