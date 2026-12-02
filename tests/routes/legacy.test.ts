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

  it('contractor and the Planning works office set the pace independently (round 1: three turns from the award)', () => {
    const contractors = { consortium: /the national consortium|direct contracts/i, mixed: /the state company with halvard|the mixed model/i, tender: /the state company with the zharani|open international tender/i };
    // the pace lever is the Planning programme (works office), paid for by an increased Planning total; an expanded
    // total on its own no longer speeds the works. A reduced Defense and Chief of Staff keep the award affordable.
    const opening = (c: keyof typeof contractors, office: boolean, tiers: Record<string, 'cut' | 'regular' | 'high'> = office ? { planning: 'regular', defense: 'cut', chief_of_staff: 'cut' } : {}) => {
      let awardAt = -1, openAt = -1;
      runRoute({
        ...investmentRoute('rail', 'sign', 'none', 'sign', { budget: { first: tiers }, deals: { term_budget: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' } }, picks: { 'p2-contractor': [contractors[c]], 'term-mandate-planning': office ? [/faster schedule/i] : [/keep the current instructions/i] } }),
        strike: 'avert',
        setup: g => { const st = g.startTurn.bind(g); g.startTurn = () => { const r = st(); const f = g.state.flags; if (f.project1_awarded && awardAt < 0) awardAt = g.state.turnIndex; if (f.project1_operating && openAt < 0) openAt = g.state.turnIndex; return r; }; },
      });
      expect(awardAt, `${c} awarded`).toBeGreaterThan(0);
      expect(openAt, `${c} opened`).toBeGreaterThanOrEqual(awardAt);
      return openAt - awardAt;
    };
    const consortium = opening('consortium', false), mixed = opening('mixed', false), tender = opening('tender', false);
    expect(consortium).toBeLessThan(mixed);
    expect(mixed).toBeLessThan(tender);
    expect(opening('consortium', true)).toBeLessThan(consortium);
    expect(opening('mixed', true)).toBe(mixed - 1);
    // an increased Planning total without the works office changes nothing in the schedule
    expect(opening('mixed', false, { planning: 'regular', defense: 'cut', chief_of_staff: 'cut' })).toBe(mixed);
  });

  it('operating projects cost upkeep every turn', () => {
    let turns = 0;
    const { game } = runRoute({ ...investmentRoute('rail', 'sign', 'none', 'sign'), strike: 'avert',
      setup: g => { const st = g.startTurn.bind(g); g.startTurn = () => { const r = st(); if (g.state.flags.project1_operating && !g.state.flags.term_ending) turns++; return r; }; } });
    expect(game.state.flags.project1_operating).toBe(4);
    expect(game.state.flags['projects.upkeep_total']).toBe(2 * turns); // the railway costs 2 FC a turn
  });
});
