import { describe, expect, it } from 'vitest';
import { runRoute, type Route } from './harness';
import { investmentRoute } from './builders';

// Election outcomes across ordinary routes in which Lara stands for the PM and campaigns.
const stand = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i], 'term-campaign': [/continue with the public appearances/i] };

describe('Election outcomes across ordinary routes', () => {
  it('who wins, and by which round', () => {
    const cases: [string, Route][] = [];
    const projects = [['rail', 'sign', 'water'], ['rail', 'hold', 'rail'], ['mine', 'sign', 'none'], ['sanitation', 'sign', 'rail'], ['sanitation', 'hold', 'none']] as const;
    const budgets: Record<string, Record<string, string>> = { reduced: {}, flat: { opp: 'small' }, growth: { opp: 'medium-ipi' } };
    const taxes: Record<string, RegExp> = { progressive: /higher taxes on high incomes/i, lower: /lower and simpler taxes/i, none: /no reform this year/i };
    for (const [p1, a1, p2] of projects)
      for (const [b, deals] of Object.entries(budgets))
        for (const [t, re] of Object.entries(taxes))
          cases.push([`${p1}/${a1}→${p2}, ${b}, tax ${t}`, investmentRoute(p1, a1, p2, 'sign', { deals: { term_budget: deals }, picks: { ...stand, 'p3-tax-reform': [/here's what we'll propose/i, re] } })]);
    const tally: Record<string, number> = {};
    const rows: string[] = [];
    for (const [name, route] of cases) {
      const { game } = runRoute(route);
      const f = game.state.flags;
      const key = `${f.election_winner ?? '—'}${f.runoff ? ' (runoff)' : ''}`;
      tally[key] = (tally[key] ?? 0) + 1;
      const share = (id: string) => Number(f['election.total.' + id] ?? 0);
      const total = share('lara') + share('lucas') + share('solano');
      rows.push(`| ${name} | ${key} | ${total ? ['lara', 'lucas', 'solano'].map(id => (100 * share(id) / total).toFixed(0) + '%').join(' / ') : '—'} |`);
    }
    if (process.env.TRACE) {
      console.log('| Route | winner | final count Lara / Lucas / Solano |\n|---|---|---|\n' + rows.join('\n'));
      console.log('\nTALLY ' + JSON.stringify(tally) + ` of ${cases.length}`);
    }
    expect(cases.length).toBe(45);
  });
});
