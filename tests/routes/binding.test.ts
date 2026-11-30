import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';
import { investmentRoute } from './builders';

// Author (2026-11-30): money should bind. The big spending items are Great Projects and ministry funds, and a player
// cannot fund everything. Three styles, railway then sanitation, strike averted.
const big = { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' };
describe('Money binds between ministries and Great Projects', () => {
  it('funding the maximum ministries leaves no room for the round-1 railway', () => {
    const f = runRoute(investmentRoute('rail', 'sign', 'sanitation', 'sign', { strike: 'avert', deals: { term_budget: big }, budget: { first: { planning: 'high', health: 'regular', education: 'regular' } } })).game.state.flags;
    expect(f['budget.planning']).toBe('high');
    expect(f.project1_awarded).toBeUndefined();
  });

  it('a balanced budget can still build the railway, and the treasury runs low after the award', () => {
    let after = Infinity;
    const { game } = runRoute({ ...investmentRoute('rail', 'sign', 'sanitation', 'sign', { strike: 'avert', deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular', education: 'regular' } } }),
      setup: g => { const st = g.startTurn.bind(g); g.startTurn = () => { const r = st(); if (g.state.chapter === 4 && g.state.turn === 1) after = g.state.resources.FC; return r; }; } });
    expect(game.state.flags.project1_awarded).toBe(4);
    expect(after).toBeLessThan(30);
  });

  it('the mid-term window spends the balance built up since the first allocation', () => {
    const f = runRoute(investmentRoute('rail', 'sign', 'sanitation', 'sign', { strike: 'avert', budget: { mid: { health: 'regular' } } })).game.state.flags;
    expect(f['budget.health']).toBe('regular');
  });
});
