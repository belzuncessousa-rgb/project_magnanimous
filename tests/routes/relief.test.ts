import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';

describe('The additional district relief', () => {
  it.each([
    [/fund the additional food/i, 'food'],
    [/food run and the seed/i, 'food_and_seed'],
    [/return these requests/i, undefined],
  ] as const)('confirms only what the depots were funded to deliver (%s)', (decision, delivery) => {
    const { game, steps } = runRoute({
      picks: {
        'fiscal-relief-review': [/funded recommendation/i],
        'fiscal-relief-order': [decision],
      },
    });
    const ordered = steps.findIndex(step => step.scene === 'fiscal-relief-order');
    expect(ordered).toBeGreaterThan(-1);
    expect(steps[ordered]?.changes.some(change => change.startsWith('FC:'))).toBe(Boolean(delivery));
    expect(steps[ordered]?.changes.some(change => change.startsWith('fiscal_relief_delivered:'))).toBe(false);
    expect(game.state.flags.fiscal_relief_delivered).toBe(delivery);
  });
});
