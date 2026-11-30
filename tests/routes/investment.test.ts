import { describe, expect, it } from 'vitest';
import { formatTrace, runRoute, type Route } from './harness';
import { investmentRoute, second, first, ids, type InvestmentRow } from './builders';

function row(p1: keyof typeof first, a1: 'sign' | 'hold', p2: keyof typeof second, a2: 'sign' | 'hold'): InvestmentRow {
  const { game, steps, warnings } = runRoute(investmentRoute(p1, a1, p2, a2));
  const f = game.state.flags;
  const fcAt = (re: RegExp) => steps.filter(s => re.test(s.scene)).map(s => s.changes.find(c => c.startsWith('FC:'))?.replace(/^FC: /, '') ?? '·').join(',') || '—';
  return {
    route: `${p1}/${a1} → ${p2}/${a2}`,
    offered: steps.find(s => s.scene === 'term-project-second')?.choices.join() ?? '—',
    second: f.great_project2,
    award2: steps.find(s => /^term-award-2-/.test(s.scene))?.scene ?? '—',
    fc: `${fcAt(/^term-award-1-/)} | ${fcAt(/^term-award-2-/)}`,
    operating: `${f.project1_operating ?? '—'}/${f.project2_operating ?? '—'}`,
    finalFC: fcAt(/^term-final-allocation$/),
    warnings: warnings.length,
  };
}

describe('Reopened investment and the final allocation', () => {
  it('matrix', () => {
    const rows: InvestmentRow[] = [];
    for (const p1 of Object.keys(first) as (keyof typeof first)[])
      for (const a1 of ['sign', 'hold'] as const)
        for (const p2 of Object.keys(second) as (keyof typeof second)[])
          for (const a2 of p2 === 'none' ? (['hold'] as const) : (['sign', 'hold'] as const)) rows.push(row(p1, a1, p2, a2));
    if (process.env.TRACE) {
      console.log('| Route | 2nd selected | award scene | FC at awards (1st \\| 2nd) | operating 1/2 | final allocation FC | warnings |\n|---|---|---|---|---|---|---|');
      for (const r of rows) console.log(`| ${r.route} | ${r.second ?? '—'} | ${r.award2} | ${r.fc} | ${r.operating} | ${r.finalFC} | ${r.warnings} |`);
    }
    // the second selection never re-offers a project awarded in the first round
    for (const r of rows.filter(r => r.route.includes('/sign →'))) {
      const p1 = r.route.split('/')[0] as keyof typeof first;
      expect(r.offered).not.toMatch(second[p1]);
    }
    expect(rows.length).toBeGreaterThan(0);
  });
});

export const traceInvestment = (name: string, route: Route) => {
  const result = runRoute({ watch: [/great_project|project[12]_|budget|second_budget|forecast/], ...route });
  if (process.env.TRACE) console.log(`\n### ${name}\n\n${formatTrace(result, s => /award|project-second|final|delivery/.test(s.scene) || s.changes.length > 0)}\n`);
  return result;
};

describe('The final allocation', () => {
  const regular = (ids: string[]) => Object.fromEntries(ids.map(id => [id, 'regular' as const]));
  const all = ['defense', 'justice', 'intelligence', 'planning', 'health', 'education', 'chief_of_staff'];
  function allocate(name: string, pick: RegExp, final?: Record<string, 'cut' | 'low' | 'regular'>, firstTiers?: Record<string, 'cut' | 'low' | 'regular'>) {
    const fc: string[] = [];
    const route = investmentRoute('rail', 'sign', 'sanitation', 'sign', {
      picks: { 'term-final-allocation': [pick] },
      budget: { first: firstTiers, final },
      setup: g => { const end = g.endTurn.bind(g); g.endTurn = () => { if (g.state.chapter >= 6) fc.push(`${g.state.chapter}.${g.state.turn}:${Math.round(g.state.resources.FC)}`); return end(); }; },
    });
    const result = traceInvestment(name, route);
    if (process.env.TRACE) console.log(`${name} FC by turn: ${fc.join(' ')} | warnings: ${result.warnings.join(' | ') || '—'} | signed total ${result.game.state.flags.budget_signed_total}`);
    return { ...result, fc };
  }

  it('reserve: no signature, no new spending', () => {
    const { game } = allocate('A1 reserve', /keep the balance in reserve/i);
    expect(game.state.flags.second_budget_reserved).toBe(true);
    expect(game.state.flags.second_budget_signed).toBeUndefined();
  });

  it('open and sign what is in force: no change in the signed total', () => {
    const { game, warnings } = allocate('A2 open, unchanged', /open the final allocation/i);
    expect(warnings).toEqual([]);
    expect(game.state.flags.second_budget_signed).toBe(true);
  });

  it('raise Health to regular: charged per remaining turn from the next turn', () => {
    const { game, warnings } = allocate('A3 Health regular', /open the final allocation/i, { health: 'regular' });
    expect(warnings).toEqual([]);
    expect(game.state.flags['budget.health']).toBe('regular');
  });

  it('a department cannot be lowered at the final allocation', () => {
    const { game, warnings } = allocate('A4 lower Health', /open the final allocation/i, { health: 'cut' }, { health: 'regular', planning: 'cut' });
    expect(warnings.join()).toMatch(/budget not signed/);
    expect(game.state.flags['budget.health']).toBe('regular');
  });

  it('raising every department at once', () => {
    const { warnings } = allocate('A5 everything regular', /open the final allocation/i, regular(all));
    if (process.env.TRACE) console.log('A5 refused?', warnings.length > 0);
  });
});

describe('The technology hub at the second selection', () => {
  it('higher-education mandate → strawberry research partnership → hub offered and signed', () => {
    const { game, steps } = traceInvestment('H1 hub', investmentRoute('rail', 'sign', 'hub', 'sign', {
      first: ['term-mandate-education', 'p3-strawberry'],
      // R1: the research programme needs an increased Education total, and the total needs room under the ceiling
      deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { education: 'regular' } },
      picks: { 'term-mandate-education': [/fund research and higher education/i], 'p3-strawberry': [/research partnership with the universities/i] },
    }));
    expect(game.state.flags['initiative.higher_ed']).toBe(true);
    expect(game.state.flags.strawberry_research).toBe(true);
    expect(steps.find(s => s.scene === 'term-project-second')?.choices.join()).toMatch(/university hub/i);
    expect(game.state.flags.project2_awarded).toBe(2);
  });
});
