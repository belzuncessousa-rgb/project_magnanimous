// BAL-02 accounting report: compares the BAL-01 runs (docs/collab/bal-01/runs.jsonl, random seeds, original recorder)
// with the corrected replays under fixed seeds, and lists duplicate histories, substituted plans and unmatched picks.
// Usage: node tools/bal02/accounting.mjs <original runs.jsonl> <seed dir>... > report.md
import { existsSync, readFileSync } from 'node:fs';
const load = p => readFileSync(p, 'utf8').trim().split('\n').map(l => JSON.parse(l));
const [origPath, ...dirs] = process.argv.slice(2);
const orig = load(origPath);
const seeds = dirs.map(d => ({ dir: d, runs: load(existsSync(`${d}/runs.jsonl`) ? `${d}/runs.jsonl` : `${d}/runs-compact.jsonl`) }));
const by = runs => Object.fromEntries(runs.map(r => [r.id, r]));
const O = by(orig);
const sg = x => (x >= 0 ? '+' : '') + x;
const vote = r => {
  const e = r.election;
  if (e.outcome) return e.outcome + (e.firstRound && e.firstRound !== 'no ballot' && e.firstRound.lara !== undefined ? ` (R1 ${Math.round(100 * e.firstRound.lara)}%${e.runoffShare !== undefined && e.laraInRunoff === true ? `, R2 ${Math.round(100 * e.runoffShare)}%` : ''})` : '');
  return e.firstRound === 'no ballot' ? 'no ballot' : e.winner === 'lara' ? 'won' : `lost to ${e.winner}`;
};
const firstDiff = (a, b) => {
  const n = Math.max(a.selected.length, b.selected.length);
  for (let i = 0; i < n; i++) {
    const x = a.selected[i], y = b.selected[i];
    if (JSON.stringify(x) !== JSON.stringify(y)) return `${(x ?? y).at} ${(x ?? y).scene}`;
  }
  return '';
};
const out = [];
out.push('## Original BAL-01 runs against fixed-seed replays\n');
out.push(`| Run | BAL-01 (random seed) | ${seeds.map(s => s.dir.split('/').pop()).join(' | ')} | First difference in choices (BAL-01 vs ${seeds[0].dir.split('/').pop()}) |`);
out.push(`|---|---|${seeds.map(() => '---|').join('')}---|`);
for (const r of orig) {
  const cells = seeds.map(s => { const x = by(s.runs)[r.id]; return x ? `${sg(x.end.gdpPct)}%, ${vote(x)}` : 'absent'; });
  const s1 = by(seeds[0].runs)[r.id];
  const differs = cells.some(c => c !== cells[0]) || !s1 || s1.end.gdpPct !== r.end.gdpPct || (s1.election.winner !== r.election.winner);
  if (!differs) continue;
  out.push(`| ${r.id} | ${sg(r.end.gdpPct)}%, ${vote(r)} | ${cells.join(' | ')} | ${s1 ? firstDiff(r, s1) || 'none' : '—'} |`);
}
out.push('\nRuns not listed are identical in GDP and winner across the original and every seed.\n');
for (const s of seeds) {
  const runs = s.runs;
  out.push(`## ${s.dir.split('/').pop()}: duplicate plays, substitutions, unmatched picks\n`);
  const groups = (key) => { const m = {}; for (const r of runs) (m[r[key]] ??= []).push(r.id); return Object.values(m).filter(g => g.length > 1); };
  const hist = groups('historyKey'), ch = groups('choicesKey');
  out.push(`- ${runs.length} runs, ${new Set(runs.map(r => r.historyKey)).size} distinct turn histories, ${new Set(runs.map(r => r.choicesKey)).size} distinct executed choice lists.`);
  out.push(`- Identical turn histories: ${hist.map(g => g.join(' = ')).join('; ') || 'none'}.`);
  out.push(`- Identical executed choices: ${ch.map(g => g.join(' = ')).join('; ') || 'none'}.`);
  const subs = runs.filter(r => r.substitutions.length);
  out.push(`- Plans the game refused or replaced (${subs.length} runs):`);
  for (const r of subs) out.push(`  - ${r.id}: ${r.substitutions.join('; ')}`);
  const ref = runs.filter(r => r.refused.length);
  out.push(`- Requested options shown locked or unaffordable, another taken (${ref.length} runs):`);
  for (const r of ref) out.push(`  - ${r.id}: ${r.refused.map(u => `${u.at} ${u.scene}: wanted "${u.wanted}", took "${u.taken}"`).join('; ')}`);
  // grouped by scene and request: which runs asked for something the scene never offered
  const agg = {};
  for (const r of runs.filter(x => x.family !== "control")) for (const u of r.missedIntent) {
    const key = `${u.scene} | ${u.wanted.map(w => '/' + w + '/').join(' or ').slice(0, 140)} | ${u.taken.slice(-1).map(t => '"' + t.slice(0, 60) + '"').join('')}`;
    (agg[key] ??= []).push(r.id);
  }
  out.push(`- Played scenes where none of the route's requests was taken (${runs.filter(r => r.missedIntent.length).length} runs; stale or unreachable picks):\n`);
  out.push('  | Scene | Requested | Last option taken | Runs |\n  |---|---|---|---|');
  for (const [key, ids] of Object.entries(agg).sort((a, b) => b[1].length - a[1].length)) out.push(`  | ${key} | ${ids.length > 8 ? ids.length + ' runs: ' + ids.slice(0, 6).join(', ') + ', ...' : ids.join(', ')} |`);
  const early = runs.filter(r => r.end.endingKind === 'early');
  out.push(`- Early endings: ${early.map(r => `${r.id} ${r.end.earlyCause} @${r.end.endingAt}`).join('; ') || 'none'}.`);
  const notStanding = runs.filter(r => r.election.ballot !== 'standing' && r.election.ballot !== 'no ballot');
  out.push(`- Lara not on the ballot: ${notStanding.map(r => `${r.id} (${r.election.ballot})`).join('; ') || 'none'}.`);
  const peakFinal = runs.filter(r => String(r.end.arrearsPeakAt ?? '').includes('final'));
  out.push(`- Overdue peak reached only after the last turn end: ${peakFinal.map(r => r.id).join(', ') || 'none'}.\n`);
}
console.log(out.join('\n'));
