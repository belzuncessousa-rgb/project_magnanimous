import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';

describe('First project access review', () => {
  it('publishes the real operating boundary without authorizing another phase', () => {
    const { game, steps } = runRoute({
      hear: /exact area served/i,
      picks: {
        'p1-great-project': [/finish the housing and sanitation/i],
        'term-award-1-6': [/sign the work order for the lower blocks/i],
        'term-delivery': [/check who still needs access/i],
        'term-project-access-reply': [/give applicants the review contact/i],
        'term-project-second': [/leave the capital uncommitted/i],
      },
    });
    expect(game.state.flags.project1_operating).toBe(6);
    expect(game.state.flags.project1_access_reply).toBe('public');
    expect(game.state.flags.project2_awarded).toBeUndefined();
    expect(steps.find(step => step.scene === 'term-public-record')?.heard.join()).toMatch(/exact area served/i);
  });
});
