import { describe, expect, it } from 'vitest';
import { Game } from '../../src/game/game';
import { content, runRoute } from './harness';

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
    expect(Boolean(game.state.flags.fiscal_relief_seed_planted)).toBe(delivery === 'food_and_seed');
  });

  it('applies the delivery and later planting effects once', () => {
    const game = Game.newGame(content);
    const { state } = game;
    const region = state.regions.mognagna!;
    region.stability = 70;
    const { approval, stability, col } = region;
    state.chapter = 5;
    state.flags.fiscal_relief_order = 'food_and_seed';
    state.flags.fiscal_relief_due = state.turnIndex;
    game.startTurn();
    game.startTurn();
    expect(region).toMatchObject({ approval: approval + 1, stability: stability + 1, col });
    state.chapter = 6;
    state.turnIndex++;
    game.startTurn();
    game.startTurn();
    expect(region.col).toBe(col + 1);
  });
});
