import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';
import { investmentRoute } from './builders';

// Great Projects carry into a second term: operating projects and the second project's handover state.
describe('Great Project legacy for the next term', () => {
  it('records each operating project and the handover of an unfinished second project', () => {
    const { game } = runRoute({ ...investmentRoute('rail', 'sign', 'water', 'sign'), strike: 'avert' });
    const f = game.state.flags;
    expect(f['legacy.project4']).toBe(true);
    if (f.project_handover) expect(['owed', 'running', 'pending']).toContain(f['legacy.handover']);
  });

  it('the harness can force or avert the Ibicuí strikes for clean project comparisons', () => {
    const route = investmentRoute('rail', 'sign', 'none', 'sign');
    expect(runRoute({ ...route, strike: 'refuse' }).game.state.flags.crisis_strikes).toBe(true);
    expect(runRoute({ ...route, strike: 'avert' }).game.state.flags.crisis_strikes).toBeUndefined();
  });

  it('contractor and Planning tier set the pace independently (round 1: three turns from the award)', () => {
    const contractors = { consortium: /the national consortium|direct contracts/i, mixed: /the state company with halvard|the mixed model/i, tender: /the state company with the zharani|open international tender/i };
    const opening = (c: keyof typeof contractors, high: boolean) => {
      let awardAt = -1, openAt = -1;
      runRoute({
        ...investmentRoute('rail', 'sign', 'none', 'sign', { budget: { first: high ? { planning: 'high' } : {} }, deals: { term_budget: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' } }, picks: { 'p2-contractor': [contractors[c]] } }),
        strike: 'avert',
        setup: g => { const st = g.startTurn.bind(g); g.startTurn = () => { const r = st(); const f = g.state.flags; if (f.project1_awarded && awardAt < 0) awardAt = g.state.turnIndex; if (f.project1_operating && openAt < 0) openAt = g.state.turnIndex; return r; }; },
      });
      return openAt - awardAt;
    };
    const consortium = opening('consortium', false), mixed = opening('mixed', false), tender = opening('tender', false);
    expect(consortium).toBeLessThan(mixed);
    expect(mixed).toBeLessThan(tender);
    expect(opening('consortium', true)).toBeLessThan(consortium);
  });

  it('operating projects cost upkeep every turn', () => {
    let turns = 0;
    const { game } = runRoute({ ...investmentRoute('rail', 'sign', 'none', 'sign'), strike: 'avert',
      setup: g => { const st = g.startTurn.bind(g); g.startTurn = () => { const r = st(); if (g.state.flags.project1_operating && !g.state.flags.term_ending) turns++; return r; }; } });
    expect(game.state.flags.project1_operating).toBe(4);
    expect(game.state.flags['projects.upkeep_total']).toBe(2 * turns); // the railway costs 2 FC a turn
  });
});
