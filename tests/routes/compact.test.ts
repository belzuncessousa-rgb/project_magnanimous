import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';

describe('The labour compact', () => {
  it.each([
    [/register the compact/i, true],
    [/keep the existing rules/i, false],
  ] as const)('distinguishes funding talks from registering an agreement (%s)', (decision, signed) => {
    const { game, steps } = runRoute({
      // R1: a programme needs an increased department total, and the total needs room under the ceiling
      deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { justice: 'regular' } },
      picks: {
        'term-mandate-justice': [/open compact negotiations/i],
        'term-labor-compact': [decision],
        'term-budget-bargain': [/private/i],
        'term-nomination': [/accept the communist vanguard/i, /file the communist vanguard/i],
      },
    });
    expect(game.state.flags['initiative.labor_compact']).toBe(true);
    expect(game.state.flags.term_districts).toBe('private');
    expect(Boolean(game.state.flags.labor_compact)).toBe(signed);
    expect(steps.some(step => step.scene === 'term-labor-compact')).toBe(true);
    const selection = steps.find(step => step.scene === 'term-nomination');
    expect(selection?.choices.some(choice => /accept the communist vanguard/i.test(choice))).toBe(signed);
  });
});
