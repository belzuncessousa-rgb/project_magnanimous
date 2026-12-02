import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';

describe('Tekoku heritage programmes', () => {
  it.each([
    [/fund the festival grant/i, /cost a second edition/i, 'festival', 'next_edition'],
    [/fund the museum/i, /give the schools the loan dates/i, 'museum', 'schools'],
  ] as const)('verifies delivery before opening the follow-up (%s)', (grant, followUp, programme, record) => {
    const { game, steps } = runRoute({
      picks: {
        'region-tekoku-library': [grant],
        'region-tekoku-library-report': [followUp],
      },
    });
    const authorization = steps.find(step => step.scene === 'region-tekoku-library');
    expect(authorization?.changes.join()).not.toMatch(/tekoku_heritage_delivered/);
    expect(game.state.flags.tekoku_heritage_delivered).toBe(programme);
    expect(game.state.flags.tekoku_heritage_report).toBe(record);
  });
});
