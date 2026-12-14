// node tools/gov120-summary.mjs <replay.json> [--unseen]
// Input comes from tests/routes/gov120-replay.test.ts, with GOV120 set to the output path.
import { readFileSync } from 'node:fs';
const read = file => JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const all = read(process.argv[2]);
const runs = all.filter(r => ['reelected', 'defeated'].includes(r.ending));
if (runs.length < 2 || new Set(runs.map(r => r.name)).size !== runs.length)
  throw Error('Expected at least two distinct completed election terms.');
for (const run of all) if (run.warnings.length) throw Error([run.name, ...run.warnings].join('\n'));
// Distinguish changes a player could have acted on from branches created by the
// player's choices inside the current scene. Never count a single aside as a rewrite.
function mix(runs) {
  const result = [];
  for (let chapter = 1; chapter <= 8; chapter++) {
    const meetings = new Map();
    for (const run of runs) for (const step of run.steps) {
      if (Number(step.at.split('.')[0]) !== chapter) continue;
      if (!meetings.has(step.scene)) meetings.set(step.scene, new Map());
      const seen = meetings.get(step.scene);
      if (seen.has(run.name)) throw Error('Duplicate meeting ' + step.scene + ' in ' + run.name);
      seen.set(run.name, step);
    }
    const counts = { common: 0, adaptive: 0, conditional: 0 };
    for (const seen of meetings.values()) {
      if (seen.size < runs.length) {
        counts.conditional += seen.size;
        continue;
      }
      const menus = new Map(), passages = new Map();
      for (const step of seen.values()) {
        step.menus.forEach((labels, i) => {
          const prior = JSON.stringify(step.choices.slice(0, i));
          if (!menus.has(prior)) menus.set(prior, new Set());
          menus.get(prior).add(JSON.stringify([...labels].sort()));
        });
        const key = JSON.stringify(step.choices);
        if (!passages.has(key)) passages.set(key, []);
        passages.get(key).push(new Set(step.heard));
      }
      const differs = [...menus.values()].some(m => m.size > 1) ||
        [...passages.values()].some(group => {
          const lines = [...new Set(group.flatMap(set => [...set]))];
          const changed = lines.filter(line => group.some(set => !set.has(line)));
          return changed.length >= Math.max(6, lines.length / 4);
        });
      counts[differs ? 'adaptive' : 'common'] += seen.size;
    }
    result.push(counts);
  }
  return result;
}
function coverage(all, topics) {
  const normalize = s => s.normalize('NFC').replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
    .replace(/^"|"$/g, '').trim();
  const heard = new Map();
  const meetings = new Set(), papers = new Set(), posts = new Set(), notices = new Set();
  for (const run of all) {
    for (const s of run.steps) {
      if (s.scene.startsWith('gov-')) meetings.add(s.scene);
      if (!heard.has(s.scene)) heard.set(s.scene, new Set());
      for (const line of s.heard) {
        heard.get(s.scene).add(normalize(line));
        heard.get(s.scene).add(normalize(line.replace(/^[^:]{1,48}: /, '')));
      }
    }
    for (const e of run.editions) {
      for (const paper of e.papers) papers.add(paper.id);
      for (const [id] of e.posts) posts.add(id);
    }
    for (const [,id] of run.notices) notices.add(id);
  }
  const cases = topics.flatMap(t => t.cases.map(c => ({
    key: t.scene + ' · ' + c.when,
    seen: c.lines.every(([,text]) => heard.get(t.scene)?.has(normalize(text))),
  })));
  return { authored: cases.length, matched: cases.filter(c => c.seen).length,
    meetings: meetings.size, papers: papers.size, posts: posts.size, notices: notices.size,
    unseen: cases.filter(c => !c.seen).map(c => c.key) };
}

function percentages(counts) {
  const total = Object.values(counts).reduce((a,b) => a+b, 0);
  return Object.fromEntries(Object.entries(counts).map(([k,v]) => [k,total ? +(100*v/total).toFixed(1) : null]));
}
const pairs = Array.from({length:8}, () => ({common:0,adaptive:0,conditional:0}));
for (const [i, run] of runs.entries()) for (const other of runs.slice(i+1)) {
  mix([run,other]).forEach((row,k) => {
    for (const key of Object.keys(row)) pairs[k][key] += row[key];
  });
}
const {unseen,...reach} = coverage(all, read(new URL('../content/briefings.json', import.meta.url)));
console.log({ recorded: all.length, elections: runs.length, ...reach });
console.log('Share of meetings played, by chapter (%)');
console.table(mix(runs).map((row,i) => ({chapter:i+1,...percentages(row)})));
console.log('Same measure across pairs of terms, weighted by meetings played (%)');
console.table(pairs.map((row,i) => ({chapter:i+1,...percentages(row)})));
if (process.argv.includes('--unseen')) console.log(unseen.join('\n'));
