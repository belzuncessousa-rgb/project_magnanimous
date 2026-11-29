import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';

describe('Campaign windows', () => {
  it('limits the candidate to three regional stops and reads the withdrawn proposal accurately', () => {
    const { game, steps } = runRoute({
      hear: /left the rules in force/i,
      picks: {
        'term-pec-vote': [/let the current rules stand/i],
        'term-nomination': [/seek the popular movement/i, /file the popular movement/i],
        'term-campaign': [/continue with the public appearances/i],
        'term-final-address': [/speak about the government's record/i, /talk about the constitutional package/i, /close the address/i],
      },
    });
    expect(steps.filter(step => step.scene.startsWith('term-campaign-'))).toHaveLength(3);
    expect(game.state.flags.campaign_count).toBe(3);
    expect(steps.find(step => step.scene === 'term-final-address')?.heard.join()).toMatch(/left the rules in force/i);
  });
});
