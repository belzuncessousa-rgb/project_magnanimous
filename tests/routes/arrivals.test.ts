import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';

describe('The Mognagna arrivals list', () => {
  it('records an arrival only after consent, housing and school approval', () => {
    const { game, steps } = runRoute({
      picks: {
        'region-mognagna-relocation': [/fund a voluntary relocation/i],
        'region-mognagna-arrivals': [/approve the confirmed moves/i],
      },
    });
    expect(game.state.flags.mognagna_arrivals).toBe('approved');
    expect(game.state.flags.mognagna_arrival_result).toBe('confirmed');
    expect(steps.find(step => step.scene === 'region-mognagna-arrivals')?.changes.join()).not.toMatch(/mognagna_arrival_result/);
  });

  it('allows repairs without opening relocation applications', () => {
    const { game } = runRoute({
      picks: {
        'region-mognagna-relocation': [/costed water network/i],
        'region-mognagna-arrivals': [/fund the first water repairs/i],
      },
    });
    expect(game.state.flags.mognagna_repair_result).toBe('operating');
    expect(game.state.flags.mognagna_arrival_result).toBeUndefined();
  });
});
