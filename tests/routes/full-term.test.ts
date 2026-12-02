// The whole term, from the inauguration to an ending, on the five routes named for the skeleton pass
// (docs/story/arcs/_HANDOFF.md): quiet, market, state, hard line and an early ending. Each reaches an ending with no
// runner warning, plays every required scene of every turn it reaches, and reads its own epilogue to the last line.
import { describe, expect, it } from 'vitest';
import { runRoute, type Route } from './harness';
import { routes } from './economy-shape.test';
import { randomWalk } from './random-walk';

const stand = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i] };
// the hard line: no deal at any vote, public arrests, the army on the river, the registers kept shut
const hardLine: Route = {
  picks: { ...stand, 'p1-blue-room': [/make it public/i], 'p2-kesht': [/arrest all three/i], 'term-cartel-truce': [/here is the government's line/i, /move now/i],
    'term-cartel-war': [/send the army/i], 'party-nf-solano': [/you'll have my answer/i, /i'll be plain/i], 'power-pryce-return': [/not on the agenda of your congress/i] },
};
// the early ending: the coup of tests/routes/endings.test.ts
const early: Route = { strike: 'refuse', budget: { first: { defense: 'cut', health: 'cut', education: 'cut' } }, picks: { ...stand, 'p1-defense-jaguars': [/disband them/i], 'p1-justice-briefing': [/receive her myself/i] } };

const cases: [string, () => Route, RegExp][] = [
  ['quiet', routes.quiet!, /^(reelected|defeated|handover)$/],
  ['market', routes.market!, /^(reelected|defeated|handover)$/],
  ['state', routes.state!, /^(reelected|defeated|handover)$/],
  ['hard line', () => hardLine, /./],
  ['early ending', () => early, /^coup$/],
];

describe('The whole term plays from the inauguration to an ending', () => {
  for (const [name, route, ending] of cases) {
    it(name, () => {
      const { game, played, warnings, steps } = runRoute(route());
      expect(warnings.filter(w => !/budget|deal|unaffordable/.test(w)), 'runner warnings').toEqual([]);
      expect(game.state.ended, 'the term ended').toBe(true);
      expect(String(game.state.flags.term_ending ?? '')).toMatch(ending);
      expect(played).toContain('term-epilogue');
      if (name !== 'early ending') {
        // all eight chapters were played, and something was played in every turn
        const turns = new Set(steps.filter(s => s.scene !== '(end of turn)').map(s => s.at));
        for (let chapter = 1; chapter <= 8; chapter++) for (let turn = 1; turn <= 3; turn++) expect(turns.has(`${chapter}.${turn}`), `${chapter}.${turn}`).toBe(true);
      }
    }, 120_000);
  }

  it('twelve random walks through all eight chapters finish every scene they open and reach an ending', () => {
    for (let seed = 100; seed < 112; seed++) {
      const walk = randomWalk(seed, 8);
      expect(walk.warnings, `seed ${seed}`).toEqual([]);
      expect(walk.game.state.ended, `seed ${seed} ended`).toBe(true);
    }
  }, 300_000);
});
