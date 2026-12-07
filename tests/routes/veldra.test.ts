import { describe, expect, it } from 'vitest';
import { formatTrace, runRoute, type Route } from './harness';

const watch = [/veldra/];
const relevant = (scene: string) => /veldra|public-record/.test(scene);
const hear = /Veldra|Estuário|registry|address|motion|minutes/i;

/** Plays the route with the council's roll fixed (the outcome is drawn once from the seed and kept in `roll.veldra_council`). */
function trace(name: string, roll: number, route: Route) {
  const setup = route.setup;
  const result = runRoute({ watch, hear, until: 8.1, ...route, setup: game => { setup?.(game); game.state.flags['roll.veldra_council'] = roll; } });
  if (process.env.TRACE) {
    console.log(`\n### ${name}\n\n${formatTrace(result, step => relevant(step.scene) || step.scene === '(end of turn)')}\n`);
    console.log(`missed: ${result.missed.filter(relevant).join(', ') || '—'}; warnings: ${result.warnings.join(' | ') || '—'}`);
  }
  return result;
}

// Fixture: the civic pilot is operating from Chapter 4, which opens the municipal debate.
const fromChapter = (chapter: number): Route['setup'] => game => {
  game.state.chapter = chapter;
  game.state.turn = 1;
  game.state.flags.civic_pilot_operating = true;
};


describe('St. Veldra: the council decides the name', () => {
  it('published support, motion carries, registry date, both address forms', () => {
    const { game, steps } = trace('V1 support published → passed (roll 0.55 + 0.1)', 0.55, {
      setup: fromChapter(4),
      first: ['party-veldra-envelopes', 'party-veldra-record'],
      picks: { 'party-veldra-envelopes': [/support changing the name/i, /you may circulate it/i], 'party-veldra-record': [/both valid address forms/i] },
    });
    expect(game.state.flags.veldra_council_result).toBe('passed');
    expect(game.state.flags.veldra_name_effective).toBe(true);
    expect(steps.filter(s => s.scene === 'term-public-record').flatMap(s => s.heard).join()).toMatch(/uses Estuário/);
  });

  it('takes the debate to the council even when the invitation came through the identity debate alone', () => {
    const { game } = trace('V6 invitation without a civic pilot', 0.55, {
      setup: game => {
        Object.assign(game.state, { chapter: 4, turn: 3 });
        game.state.compass.IDEN = -4;
      },
      first: ['party-veldra-envelopes'],
      picks: { 'party-veldra-envelopes': [/support changing the name/i, /keep this between us/i] },
      until: 5.1,
    });
    expect(game.state.flags.veldra_public_debate).toBe(true);
    expect(game.state.flags.veldra_council_result).toBe('held');
    expect(game.state.printedNews.filter(id => id.startsWith('n51-voice-veldra'))).toEqual(['n51-voice-veldra-held']);
  });

  it('published opposition, motion rejected', () => {
    const { game, steps } = trace('V2 oppose → failed (roll 0.45 − 0.1)', 0.45, {
      setup: fromChapter(4),
      first: ['party-veldra-envelopes', 'party-veldra-record'],
      picks: { 'party-veldra-envelopes': [/i oppose the change/i] },
    });
    expect(game.state.flags.veldra_council_result).toBe('failed');
    expect(steps.find(s => s.scene === 'party-veldra-record')?.heard.join()).toMatch(/rejected motion/i);
  });

  it('support kept private does not move the council', () => {
    const { game } = trace('V3 support kept private → held (roll 0.55)', 0.55, {
      setup: fromChapter(4),
      first: ['party-veldra-envelopes', 'party-veldra-record'],
      picks: { 'party-veldra-envelopes': [/support changing the name/i, /keep this between us/i] },
    });
    expect(game.state.flags.veldra_council_result).toBe('held');
  });

  it('Lara skips the meeting: the council still decides', () => {
    const { game, steps } = trace('V4 envelopes skipped → held (roll 0.5)', 0.5, {
      setup: fromChapter(4),
      skip: ['party-veldra-envelopes'],
      first: ['party-veldra-record'],
    });
    expect(game.state.flags.veldra_council_result).toBe('held');
    expect(steps.some(s => s.scene === 'party-veldra-record')).toBe(true);
  });

  it('reports a result when the debate opens after Chapter 5', () => {
    const { game, steps } = trace('V5 debate opens in Chapter 6 → passed (roll 0.9)', 0.9, { setup: fromChapter(6) });
    expect(game.state.flags.veldra_name_effective).toBe(true);
    expect(steps.some(s => s.scene === 'party-veldra-record')).toBe(true);
    expect(steps.find(s => s.scene === 'term-public-record')?.heard.join()).toMatch(/municipal register uses estuário/i);
  });
});
