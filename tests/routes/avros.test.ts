import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';

describe('The Avros case', () => {
  it.each([
    [/ask avros to resign as bench leader/i, true],
    [/takes no position/i, false],
  ] as const)('opens the committee request after the bargain (%s)', (decision, inquiry) => {
    const { game, played } = runRoute({
      // R1: a programme needs an increased department total, and the total needs room under the ceiling
      deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { justice: 'regular' } },
      picks: {
        'p1-justice-briefing': [/open it/i],
        'term-mandate-justice': [/staff the anti-corruption department/i],
        'p3-crisis-avros': [/here is the government's position/i, decision],
        'term-case': [/submit the authorized records/i],
        'term-hearing': [/sign the notice of resignation/i],
      },
    });
    expect(played).toContain('p3-crisis-avros');
    expect(played.includes('term-case')).toBe(inquiry);
    expect(played.includes('term-hearing')).toBe(inquiry);
    expect(game.state.flags.term_ending === 'resigned').toBe(inquiry);
  });
});
