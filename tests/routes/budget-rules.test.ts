import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';

// Permanent checks for the budget rules of docs/story/arcs/mechanics-budget.md (section 7 and the draft 1 review),
// in the order they were built. Each block names the rule it holds.

describe('Harness honesty at the vote and the first signature', () => {
  it('deals the Treasury cannot pay are reported and the vote is still resolved', () => {
    const { game, warnings } = runRoute({
      until: 4.2,
      deals: { tax_reform: { opp: 'medium-ipi', cv: 'deal', cp: 'deal', fff: 'deal' } },
      picks: { 'p3-tax-reform': [/here's what we'll propose/i, /higher taxes on high incomes/i] },
    });
    expect(warnings.join('\n')).toMatch(/p3-tax-reform: deals on tax_reform unaffordable/);
    expect(game.state.flags['vote.tax_reform']).toMatch(/passed|watered|failed/);
    // without the deals the reform does not pass whole, so the full rate change is not applied for free
    expect(game.state.flags['vote.tax_reform']).not.toBe('passed');
  });

  it('a deal the bench does not offer on that bill is reported and left out', () => {
    const { game, warnings } = runRoute({ until: 2.2, deals: { term_budget: { nf: 'deal' } } });
    expect(warnings.join('\n')).toMatch(/no deal 'deal' for nf on term_budget/);
    expect(typeof game.state.flags['vote.term_budget.margin']).toBe('number');
  });

  it('a missing vote result reads as a failure in the tax reform scene', () => {
    const { game } = runRoute({
      until: 4.2,
      picks: { 'p3-tax-reform': [/here's what we'll propose/i, /higher taxes on high incomes/i] },
      setup: g => {
        // remove the result the moment it is written, as the old harness did when the deals were unaffordable
        const start = g.startScene.bind(g);
        g.startScene = (id, o) => {
          const runner = start(id, o);
          if (id !== 'p3-tax-reform') return runner;
          const next = runner.next.bind(runner);
          runner.next = () => { delete g.state.flags['vote.tax_reform']; return next(); };
          return runner;
        };
      },
    });
    expect(game.state.flags.tax_failed).toBe(true);
    expect(game.state.flags.tax_reformed).toBeUndefined();
  });

  it('a route with its own first allocation is not overlaid with the Planning cut', () => {
    // no deal, national districts, merit port: the reduced ceiling (20.0), met here by cutting Defense
    const { game, warnings } = runRoute({
      until: 2.3,
      picks: { 'p1-panorama': [/i'm ready to decide/i, /no political appointments/i], 'term-port': [/independent shortlist/i], 'term-budget-bargain': [/keep the money in the national programme/i] },
      budget: { first: { defense: 'cut' } },
    });
    expect(game.state.flags.budget_outcome).toBe('reduced');
    expect(warnings.filter(w => /budget/.test(w))).toEqual([]);
    expect(game.state.flags['budget.defense']).toBe('cut');
    expect(game.state.flags['budget.planning']).toBe('low');
  });
});
