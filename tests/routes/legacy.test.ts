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

  it('a faster contractor and a high Planning tier never open a project two turns early', () => {
    const { game } = runRoute({ ...investmentRoute('rail', 'sign', 'none', 'sign', { budget: { first: { planning: 'high' } }, deals: { term_budget: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' } }, picks: { 'p2-contractor': [/the national consortium|direct contracts/i] } }) });
    const f = game.state.flags;
    expect(f.project1_operating).toBe(4);
    expect(f.project1_accelerated).toBe(true);
  });
});
