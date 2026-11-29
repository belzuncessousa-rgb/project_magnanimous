import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';

describe('Communion meal services', () => {
  it.each([
    [/approve the eligible/i, 'two_kitchens'],
    [/return the proposal/i, 'market_kitchen'],
  ] as const)('records the authorized scope and its later opening (%s)', (choice, scope) => {
    const { game, steps } = runRoute({
      picks: {
        'term-mandate-health': [/expand household transfers/i],
        'party-fff-centre': [/consider the communion/i, choice, /leave the centre/i],
        'party-fff-service-reply': [/approve the revised agreement/i, /keep the grant and the bill separate/i],
      },
    });
    expect(game.state.flags.communion_service_operating).toBe(scope);
    expect(steps.some(step => step.scene === 'party-fff-service-reply')).toBe(scope === 'market_kitchen');
    const opened = steps.find(step => step.changes.some(change => change.startsWith('communion_service_operating:')));
    expect(opened?.scene).toBe('(end of turn)');
  });
});
