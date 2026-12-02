import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';

describe('The civic agenda', () => {
  it('opens the municipal hearing through the public district settlement', () => {
    const { game, played } = runRoute({
      until: 3.1,
      picks: {
        'p1-inauguration': [/improve the lives/i],
        'term-budget-bargain': [/restore district funds and publish/i],
        'party-civic-agenda': [/pilot a public submission/i, /ask your council to try/i],
      },
    });
    expect(game.state.flags.promised_power).toBeUndefined();
    expect(game.state.flags.term_districts).toBe('public');
    expect(played).toContain('party-civic-agenda');
    expect(game.state.flags.civic_pilot_requested).toBe(true);
  });
});
