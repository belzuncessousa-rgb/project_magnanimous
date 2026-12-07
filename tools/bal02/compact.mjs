// BAL-02: one line per run without the turn-by-turn rows (end of term, election, keys, substitutions), for seeds whose
// full runs.jsonl is not kept. Usage: node tools/bal02/compact.mjs <runs.jsonl> > runs-compact.jsonl
import { readFileSync } from 'node:fs';
for (const line of readFileSync(process.argv[2], 'utf8').trim().split('\n')) {
  const r = JSON.parse(line);
  const { turns, selected, requested, unavailable, ...rest } = r;
  console.log(JSON.stringify({ ...rest, gdpPath: turns.map(t => t.gdpPct), arrearsPath: turns.map(t => t.arrears), crisesFired: turns.flatMap(t => t.crisesFired.map(c => `${c} ${t.at}`)) }));
}
