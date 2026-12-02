import { describe, expect, it } from 'vitest';
import { content } from './harness';
import { ceilings, ledger } from './builders';

// Fiscal calibration evidence: the balance and its components by turn, under each budget ceiling.
const r1 = (x: number) => Math.round(x * 10) / 10;

describe('Fiscal evidence', () => {
  it('ledger by ceiling (railway, first award signed, second award signed)', async () => {
    const { investmentRoute } = await import('./builders');
    const lines: string[] = [];
    const summary: string[] = [];
    for (const [name, deals] of Object.entries(ceilings)) {
      const { game, rows } = ledger(investmentRoute('rail', 'sign', 'water', 'sign', { deals: { term_budget: deals } }));
      const at = (t: string) => rows.find(r => r.at === t);
      if (name === 'flat') for (const r of rows) lines.push(`| ${r.at} | ${r1(r.fc)} | ${r1(r.revenue)} | ${r1(r.fixed)} | ${r1(r.interest)} | ${r1(r.principal)} | ${r1(r.ministries)} | ${r1(r.revenue - r.fixed - r.interest - r.principal - r.ministries)} |`);
      summary.push(`| ${name} | ${game.state.flags.budget_outcome} | ${r1(at('2.3')?.ministries ?? 0)} | ${r1(at('3.3')?.fc ?? NaN)} | ${r1(at('6.1')?.fc ?? NaN)} | ${r1(game.state.resources.FC)} |`);
    }
    if (process.env.TRACE) {
      console.log('Flat ceiling, turn by turn (FC at turn end, before the next refresh)\n| Turn | FC | revenue | fixed costs | interest | principal | ministries | net flow |\n|---|---|---|---|---|---|---|---|\n' + lines.join('\n'));
      console.log('\n| Deals | ceiling | ministries/turn | FC at 3.3 | FC at 6.1 | FC at end |\n|---|---|---|---|---|---|\n' + summary.join('\n'));
    }
    expect(summary).toHaveLength(4);
  });
});

// Calibration experiment (no engine change): A = smaller recurring receipts (fixed costs as a larger share of revenue);
// (B, charging the inherited totals from 1.1, is now in the engine.)
// Each ceiling signs what it actually allows: reduced cuts planning; flat keeps the inherited totals; growth raises
// Health and Education; large also raises Planning and Justice.
describe('Fiscal calibration experiment', () => {
  const spend: Record<string, Record<string, 'cut' | 'low' | 'regular'>> = {
    reduced: { planning: 'cut' },
    flat: {},
    growth: { health: 'regular', education: 'regular' },
    large: { health: 'regular', education: 'regular', planning: 'regular', justice: 'regular' },
  };
  const districts: Record<string, RegExp> = { reduced: /keep the money in the national programme/i, flat: /keep the money in the national programme/i, growth: /keep the money in the national programme/i, large: /keep the money in the national programme/i };
  // The engine now charges the inherited totals from 1.1 and carries deficits into the arrears ledger.
  const variants: Record<string, { costShare: number; chargeInherited: boolean }> = {
    'baseline 81%': { costShare: 0.81, chargeInherited: false },
    '82%': { costShare: 0.82, chargeInherited: false },
  };
  it('room at both award windows', async () => {
    const { investmentRoute } = await import('./builders');
    const { inheritedBudget } = await import('../../src/game/term');
    const lines: string[] = [];
    for (const [vname, v] of Object.entries(variants))
      for (const [cname, deals] of Object.entries(ceilings)) {
        const route = investmentRoute('rail', 'sign', 'water', 'sign', {
          deals: { term_budget: deals },
          budget: { first: spend[cname] },
          picks: { 'term-budget-bargain': [districts[cname]!] },
          setup: g => {
            g.state.nation.costPerCapita *= v.costShare / 0.81;
            if (v.chargeInherited) for (const [m, c] of Object.entries(inheritedBudget(content))) g.state.flags['budget.' + m] = c.tier;
          },
        });
        const { game, rows } = ledger(route);
        const at = (t: string) => rows.find(r => r.at === t);
        const f = game.state.flags;
        const min = Math.min(...rows.map(r => r.fc));
        lines.push(`| ${vname} | ${cname} → ${f.budget_outcome} | ${r1(at('2.3')?.ministries ?? 0)} | ${r1(at('3.2')?.fc ?? NaN)} | ${r1(at('5.3')?.fc ?? NaN)} | ${r1(game.state.resources.FC)} | ${r1(min)} | ${f.project1_awarded ?? '—'}/${f.project2_awarded ?? '—'} | ${r1(Number(f.arrears ?? 0))} |`);
      }
    if (process.env.TRACE) console.log('| Variant | deals → ceiling | ministries/turn | room before 1st award (3.2) | room before 2nd award (5.3) | FC at end | lowest FC | awards | arrears at end |\n|---|---|---|---|---|---|---|---|---|\n' + lines.join('\n'));
    expect(lines).toHaveLength(8);
  });
});
