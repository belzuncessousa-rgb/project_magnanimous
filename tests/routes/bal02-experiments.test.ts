// BAL-02 experiments (docs/collab/BAL-02-RESULTS.md), one mechanism each, on the reply branch only.
// A. the shortfall forecast (src/game/fiscal-forecast.ts): data for the scenes, no change to any outcome.
import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';
import { governments } from './election-governments';
import { NO_SHORTFALL } from '../../src/game/fiscal-forecast';

const gov = (name: string) => governments().find(g => g.name.startsWith(name + ' '))!.route;

/** chapter.turn -> the forecast written at that turn's start, and the overdue balance then */
function path(name: string): { at: string; forecast?: number; net?: number; arrears: number }[] {
  const rows: { at: string; forecast?: number; net?: number; arrears: number }[] = [];
  runRoute({ ...gov(name), seed: 1, setup: g => {
    gov(name).setup?.(g);
    const start = g.startTurn.bind(g);
    g.startTurn = () => {
      start();
      const f = g.state.flags;
      rows.push({ at: `${g.state.chapter}.${g.state.turn}`, forecast: f.fiscal_shortfall_in as number | undefined, net: f.fiscal_net_turn as number | undefined, arrears: Number(f.arrears ?? 0) });
    };
  } });
  return rows;
}

describe('BAL-02 experiment A: the shortfall forecast', () => {
  it('G17 is told of its shortfall before the 4.3 tax notice, the last window that changes its course', () => {
    const rows = path('G17');
    const firstOverdue = rows.find(r => r.arrears > 0)!;
    const firstWarned = rows.find(r => r.forecast !== undefined && r.forecast <= 3)!;
    // the first unpaid bill is charged at the end of 5.1: 5.2 is the first turn that opens with a balance overdue
    expect(firstOverdue.at).toBe('5.2');
    if (process.env.TRACE) console.log(rows.map(r => `${r.at}:${r.forecast ?? '-'}/${r.net ?? '-'}/${Math.round(r.arrears)}`).join(' '));
    // the forecast reaches three turns or fewer at least two turns ahead of the first unpaid bill, and by 4.3
    const index = (at: string) => rows.findIndex(r => r.at === at);
    expect(index(firstOverdue.at) - index(firstWarned.at)).toBeGreaterThanOrEqual(2);
    expect(index(firstWarned.at)).toBeLessThanOrEqual(index('4.3'));
  }, 60000);

  it('a solvent government is never warned, and the forecast stops at the term ending', () => {
    const rows = path('G1');
    expect(rows.filter(r => r.arrears > 0)).toEqual([]);
    expect(rows.filter(r => r.forecast !== undefined).every(r => r.forecast! >= 4 || r.forecast === NO_SHORTFALL)).toBe(true);
  }, 60000);
});

// B. the austerity answer cuts (src/game/politics.ts austerityTiers, TUNING.arrears.austerityStep)
import { TUNING } from '../../src/core/tuning';
import { record } from './bal01-record';

function withStep<T>(step: number, run: () => T): T {
  const was = TUNING.arrears.austerityStep;
  (TUNING.arrears as { austerityStep: number }).austerityStep = step;
  try { return run(); } finally { (TUNING.arrears as { austerityStep: number }).austerityStep = was; }
}

describe('BAL-02 experiment B: "we cut until it is paid" cuts', () => {
  it('G17 answers the debt crisis with austerity: the departments run a tier lower while bills are overdue', () => {
    const off = withStep(0, () => record('G17-off', 'exp', 'B off', '', { ...gov('G17'), seed: 1 }));
    const on = withStep(1, () => record('G17-on', 'exp', 'B on', '', { ...gov('G17'), seed: 1 }));
    if (process.env.TRACE) for (const r of [off, on]) console.log(r.level, r.end.gdpPct, r.end.arrears, r.end.arrearsPeak, r.election.outcome, r.end.earlyCause ?? '', r.turns.map(t => `${t.at}:${t.arrears}`).join(' '));
    // the same play until the crisis answer at 5.3; afterwards the cut slows the spiral
    expect(on.turns.find(t => t.at === '5.2')!.arrears).toBe(off.turns.find(t => t.at === '5.2')!.arrears);
    // at the same date the overdue balance is smaller (the term also runs longer, so the peaks are not comparable)
    const at = (r: typeof on, when: string) => r.turns.find(t => t.at === when)!.arrears;
    expect(at(on, '7.2')).toBeLessThan(at(off, '7.2'));
    expect(on.end.endingAt).not.toBe(off.end.endingAt);
  }, 120000);

  it('a government that never chose austerity is untouched', () => {
    const off = withStep(0, () => record('R3-off', 'exp', 'B off', '', { ...gov('G17'), seed: 1, picks: { ...gov('G17').picks, 'term-crisis-debt': [/we cannot pay/i] } }));
    const on = withStep(1, () => record('R3-on', 'exp', 'B on', '', { ...gov('G17'), seed: 1, picks: { ...gov('G17').picks, 'term-crisis-debt': [/we cannot pay/i] } }));
    expect(on.historyKey).toBe(off.historyKey);
  }, 120000);
});

// C. a window may lower a signed total while bills are overdue (src/game/term.ts allocationRefusal, TUNING.budget.lowerWhenOverdue)
function withLower<T>(on: boolean, run: () => T): T {
  const was = TUNING.budget.lowerWhenOverdue;
  (TUNING.budget as { lowerWhenOverdue: boolean }).lowerWhenOverdue = on;
  try { return run(); } finally { (TUNING.budget as { lowerWhenOverdue: boolean }).lowerWhenOverdue = was; }
}
const ALL_LOW = Object.fromEntries(['planning', 'health', 'education', 'justice', 'chief_of_staff', 'defense', 'intelligence'].map(m => [m, 'low' as const]));
/** G17 opens the final allocation at 6.2, with 192 overdue, and asks for every department at its low total */
const g17Cut = () => ({ ...gov('G17'), seed: 1, first: [...(gov('G17').first ?? []), 'term-final-allocation'],
  picks: { ...gov('G17').picks, 'term-final-allocation': [/open the final allocation/i] }, budget: { ...gov('G17').budget, final: ALL_LOW } });

describe('BAL-02 experiment C: what to postpone, chosen at the window', () => {
  it('off, the 6.2 window refuses the cut; on, it signs it and the spiral slows', () => {
    const off = withLower(false, () => record('G17-cut-off', 'exp', 'C off', '', g17Cut()));
    const on = withLower(true, () => record('G17-cut-on', 'exp', 'C on', '', g17Cut()));
    if (process.env.TRACE) for (const r of [off, on]) console.log(r.level, r.end.gdpPct, r.end.arrears, r.election.outcome, r.end.earlyCause ?? '', r.substitutions.join('; '), r.turns.map(t => `${t.at}:${t.arrears}`).join(' '));
    expect(off.substitutions.join()).toMatch(/term-final-allocation: budget not signed \(lowered/);
    expect(on.substitutions.join()).not.toMatch(/term-final-allocation: budget not signed/);
    const at = (r: typeof on, when: string) => r.turns.find(t => t.at === when)!.arrears;
    expect(at(on, '7.2')).toBeLessThan(at(off, '7.2'));
  }, 120000);

  it('a government with nothing overdue still cannot lower a signed total', () => {
    const m = { ...gov('G1'), seed: 1, first: [...(gov('G1').first ?? []), 'term-final-allocation'], picks: { ...gov('G1').picks, 'term-final-allocation': [/open the final allocation/i] }, budget: { ...gov('G1').budget, final: ALL_LOW } };
    const on = withLower(true, () => record('G1-cut-on', 'exp', 'C on', '', m));
    expect(on.substitutions.join()).toMatch(/budget not signed \(lowered/);
  }, 120000);
});
