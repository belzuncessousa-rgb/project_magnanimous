// Regenerates the table in docs/story/arcs/_COMPASS-COVERAGE.md: choices that move Lara's compass, per axis and
// direction, per chapter. Run from the repository root: node tools/compass-coverage.mjs
// A choice is a numbered option line in a scene file carrying a token such as [+1 ECON] or [-2 RELIG]; [0 AXIS] is
// not counted. A scene's chapter is the calendar slot that lists it (content/chapters.json), otherwise its front matter.
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const AXES = ['ECON', 'WELF', 'IDEN', 'FORCE', 'STRUCT', 'RELIG'];
const walk = dir => readdirSync(dir).flatMap(f => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const chapters = JSON.parse(readFileSync('content/chapters.json', 'utf8')).chapters;
const listed = new Map();
for (const c of chapters) for (const t of c.turns) for (const id of t.scenes) if (!listed.has(id)) listed.set(id, c.id);

const count = {};   // chapter -> axis -> { plus, minus }
const scenes = {};  // chapter -> Set of scene ids with a compass choice
const cell = (ch, axis) => ((count[ch] ??= {})[axis] ??= { plus: 0, minus: 0 });
for (const file of walk('content/scenes').filter(f => f.endsWith('.md'))) {
  const text = readFileSync(file, 'utf8');
  const id = /^id:\s*(\S+)/m.exec(text)?.[1];
  if (!id) continue;
  const ch = listed.get(id) ?? Number(/^chapter:\s*(\d+)/m.exec(text)?.[1] ?? 0);
  for (const line of text.split(/\r?\n/)) {
    if (!/^\d+\.\s/.test(line)) continue;
    for (const m of line.matchAll(/\[([+-])(\d+(?:\.\d+)?)\s+(ECON|WELF|IDEN|FORCE|STRUCT|RELIG)\]/g)) {
      if (Number(m[2]) === 0) continue;
      cell(ch, m[3])[m[1] === '+' ? 'plus' : 'minus']++;
      (scenes[ch] ??= new Set()).add(id);
    }
  }
}
const ids = [...new Set([...chapters.map(c => c.id), ...Object.keys(count).map(Number)])].sort((a, b) => a - b);
const rows = ['| Chapter | ' + AXES.map(a => `${a} + / -`).join(' | ') + ' | Scenes |', '|---|' + AXES.map(() => '---').join('|') + '|---|'];
const total = Object.fromEntries(AXES.map(a => [a, { plus: 0, minus: 0 }]));
for (const ch of ids) {
  const cells = AXES.map(a => { const c = count[ch]?.[a] ?? { plus: 0, minus: 0 }; total[a].plus += c.plus; total[a].minus += c.minus; return `${c.plus} / ${c.minus}`; });
  rows.push(`| ${ch === 0 ? 'unslotted' : ch} | ${cells.join(' | ')} | ${scenes[ch]?.size ?? 0} |`);
}
rows.push(`| **Total** | ${AXES.map(a => `${total[a].plus} / ${total[a].minus}`).join(' | ')} | ${Object.values(scenes).reduce((n, s) => n + s.size, 0)} |`);
const table = rows.join('\n');

const path = 'docs/story/arcs/_COMPASS-COVERAGE.md';
const START = '<!-- table:start -->', END = '<!-- table:end -->';
let doc;
try { doc = readFileSync(path, 'utf8'); } catch { doc = `# Compass coverage\n\n${START}\n${END}\n`; }
const a = doc.indexOf(START), b = doc.indexOf(END);
writeFileSync(path, doc.slice(0, a + START.length) + '\n' + table + '\n' + doc.slice(b));
console.log(table);
