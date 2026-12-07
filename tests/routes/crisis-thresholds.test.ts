// The thresholds one writer set and only fixtures tested, on whole terms through the real calendar (balance pass,
// 2 December 2026): the cartels' order (4), the brain drain (6.5), the Tarev border (4.8), the Senate's delegation
// (0.65) and the open war. Each should be avoidable by an attentive government and reachable by a neglectful one.
// Measured, as fractions of each threshold (peak over the term):
//   attentive middle       cartels' order 0.10, brain drain 0.79, Tarev border 0.20, delegation 0.00; no crisis
//   ignore everything      cartels' order 1.67 (fires 5.1), brain drain 1.54 (fires 7.3), Tarev border 1.54 (over from
//                          6.3; it never gets its turn: five late crises come first), delegation 1.0 or more
//   the river never visited, everything else attended to: the Tarev border closes at 6.3, warned at 5.3 and 6.1
//   open war, the army upriver: fires 5.1, won at the start of 7.1 (four war turns on this route), and the
//                          border closes during it (6.2) unless a joint patrol was agreed; with police and courts the
//                          war is won only at 8.3
// The delegation (revision, December 2026): the crises a term has met count toward it (`crises_met`: three or more
// 0.25, five or more another 0.2), so the government that ignores everything reaches the Senate's line late in the
// term; before, its terms were only a reduced budget, an open strike, the impasse and hostile benches, and neglect
// held one of the three it takes (0.31 of the line). A hostile term reaches it sooner (random walk, seed 216 since the
// simulation pass of 3 December 2026 moved consequences into rest values: of the seeds 200 to 239, seven now reach it,
// 200, 215, 216, 228, 234, 235 and 237. Before that it was seed 225 since the
// debt, unpaid-bills and federalism rules were merged with the benches' rooms: of the seeds 200 to 239, six now reach it,
// 200, 225, 234, 235, 237 and 239. Before that it was seed 216; it was
// seed 217 until the benches' rooms of 4.1 added choices and shifted the draws on 3 December 2026 (of the seeds 200 to
// 239, the first four that reach it are now 200, 216, 225 and 234), and
// seed 210 until the household scenes of 2 December 2026 shifted the draws: about one random term in five reaches it,
// 26 of the seeds 200 to 329 with the `state_provision` terms of the strike and the vigil, 25 without them).
import { describe, expect, it } from 'vitest';
import { attentiveMiddle, crisisLog, ignoreEverything, type CrisisLog } from './crisis-log';
import { content } from './harness';
import { randomWalk } from './random-walk';
import { crisisPressure } from '../../src/core/crisis';
import { Game } from '../../src/game/game';

const peak = (log: CrisisLog, id: string) => Math.max(0, ...Object.values(log.meters[id] ?? {}));
const war = (border: RegExp, response = /send the army upriver/i) => {
  const base = attentiveMiddle();
  return { ...base, picks: { ...base.picks, 'p1-blue-room': [/make it public that we are/i], 'p2-kesht': [/arrest all three\. publicly/i],
    'term-cartel-truce': [/move now, in ibira/i], 'term-cartel-war': [response], 'term-dry-river': [border], 'region-ibira-landing': [border] } };
};
const TURN_8_1 = 22;

describe('Crisis thresholds on whole terms', () => {
  it('an attentive government stays well under each; one that ignores everything crosses the cartels, the graduates and the river', () => {
    const attentive = crisisLog(attentiveMiddle()), ignored = crisisLog(ignoreEverything());
    expect(peak(attentive, 'cartel_dominance')).toBeLessThan(0.5);
    expect(peak(attentive, 'tarev_border')).toBeLessThan(0.5);
    expect(peak(attentive, 'brain_drain')).toBeLessThan(0.9);
    expect(peak(attentive, 'legitimacy')).toBe(0);
    for (const id of ['cartel_dominance', 'brain_drain', 'tarev_border']) expect(peak(ignored, id), id).toBeGreaterThanOrEqual(1);
    // (simulation pass, the crises: the Strait and the river now read Mondrath and Tarev themselves and come in turn;
    // the graduates' meter stands over its line and waits behind them, announced at 8.1 as before)
    expect(ignored.met.map(m => m.id)).toEqual(expect.arrayContaining(['cartel_dominance', 'strait_escalation', 'tarev_border']));
    // the delegation: since the revision of December 2026 the crises a term has met count toward it (`crises_met`),
    // so the government that ignores everything reaches the Senate's line late in the term; an attentive one stays at 0
    expect(peak(ignored, 'legitimacy')).toBeGreaterThanOrEqual(1);
    expect(Number(ignored.trace.game.state.flags.crises_met)).toBeGreaterThanOrEqual(5);
  }, 120_000);

  it('the river left to itself closes the Tarev border, warned first, on an otherwise attentive term', () => {
    const log = crisisLog({ ...attentiveMiddle(), skip: ['term-dry-river', 'region-ibira-landing', 'power-pryce-return', 'power-sadrah-port'] });
    const closure = log.met.find(m => m.id === 'tarev_border');
    expect(closure).toBeDefined();
    expect(closure!.warned.length).toBeGreaterThan(0);
    expect(log.met).toHaveLength(1);
  }, 120_000);

  it('the open war with the army is won before 8.1, and the border closes during it unless a joint patrol was agreed', () => {
    for (const border of [/the border stays as it is/i, /follow them across the river/i]) {
      const log = crisisLog(war(border));
      const f = log.trace.game.state.flags;
      expect(f.cartel_war).toBe('won');
      expect(Number(f.cartel_war_won_turn)).toBeLessThan(TURN_8_1);
      const closure = log.met.find(m => m.id === 'tarev_border');
      expect(closure, String(border)).toBeDefined();
      expect(closure!.turnIndex).toBeGreaterThanOrEqual(Number(f.cartel_war_turn) - 1);
      expect(closure!.turnIndex).toBeLessThanOrEqual(Number(f.cartel_war_won_turn));
    }
    const joint = crisisLog(war(/propose a joint river patrol/i));
    expect(joint.trace.game.state.flags.cartel_war).toBe('won');
    expect(joint.met.map(m => m.id)).not.toContain('tarev_border');
    expect(peak(joint, 'tarev_border')).toBeGreaterThan(0.6);
    // police and courts: the war lasts to the end of the term
    const police = crisisLog(war(/propose a joint river patrol/i, /police and courts/i));
    expect(Number(police.trace.game.state.flags.cartel_war_won_turn ?? 99)).toBeGreaterThanOrEqual(TURN_8_1);
  }, 240_000);

  it('the Senate delegation is reached by a hostile term (random walk, seed 202)', () => {
    // After matching concessions to actual partners, 8 of 40 seeds reach the delegation:
    // 202, 208, 219, 228, 231, 235, 236 and 238.
    const walk = randomWalk(202, 8);
    expect(walk.game.state.flags.crisis_legitimacy).toBe(true);
    expect(walk.played.has('term-senate-delegation')).toBe(true);
  }, 120_000);

  it('the inquiry into the dumping claim takes half a point off the brain drain', () => {
    const def = content.crises.find(c => c.id === 'brain_drain')!;
    const game = Game.newGame(content);
    const before = crisisPressure(game.state, def);
    game.state.flags.strawberry_trade_review = true;
    expect(crisisPressure(game.state, def)).toBeCloseTo(before - 0.5, 6);
  });
});
