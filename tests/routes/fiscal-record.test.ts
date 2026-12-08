import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';

describe('The capital forecast and public reply', () => {
  it('returns the transfer review without funding an unsigned project', () => {
    const { game, steps } = runRoute({
      hear: /checked the transfer|kept the commitments we.d signed|gives no opening date/i,
      picks: {
        'p1-great-project': [/national railway/i],
        'term-award-1-4': [/keep the railway unsigned/i],
        'fiscal-accounts': [/prepare a public reply/i],
        'fiscal-revised-estimate': [/find a lawful transfer/i],
        'term-project-second': [/leave the capital uncommitted/i],
      },
    });
    expect(steps.find(step => step.scene === 'term-project-second')?.heard.join()).toMatch(/checked the transfer/i);
    expect(steps.find(step => step.scene === 'term-final-forecast')?.heard.join()).toMatch(/kept the commitments we.d signed/i);
    expect(steps.find(step => step.scene === 'term-public-record')?.heard.join()).toMatch(/gives no opening date/i);
    expect(game.state.flags.project1_awarded).toBeUndefined();
    expect(game.state.flags.project2_awarded).toBeUndefined();
  });
});
