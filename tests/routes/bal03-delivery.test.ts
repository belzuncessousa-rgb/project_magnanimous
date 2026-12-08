// BAL-03 area 2 (docs/collab/BAL-03.md): the hub delivers teaching and research with its inputs (src/game/hub.ts).
// State-level checks of the rule; the played comparisons are in tests/routes/bal03.test.ts (BAL03=delivery).
import { describe, expect, it } from 'vitest';
import { content } from './harness';
import { Game } from '../../src/game/game';
import { TUNING } from '../../src/core/tuning';
import { hubPayoffTurn, openProject } from '../../src/game/term';
import { hubDelivery, hubInputs, hubLocalEducation, hubReadiness, hubStaff } from '../../src/game/hub';

/** a fresh game with a hub operating in the extra slot of round 2, opened today with whatever inputs `flags` give */
function hubToday(flags: Record<string, unknown>, localGain = 0) {
  const game = Game.newGame(content);
  const s = game.state;
  // schooling in Tekoku `localGain` points above inauguration day (FIN-01: the intake's readiness)
  Object.assign(s.flags, { 'control.project4': 'state', project4_awarded: 2, 'baseline.education.tekoku': s.regions.tekoku!.education - localGain }, flags);
  const before = { tekoku: s.regions.tekoku!.education, ibicui: s.regions.ibicui!.education, tech: s.nation.technology ?? 0 };
  s.flags.project4_operating = 2;
  openProject(s, 4, 2, 'tekoku');
  const gain = () => ({ tekoku: s.regions.tekoku!.education - before.tekoku, ibicui: s.regions.ibicui!.education - before.ibicui, tech: (s.nation.technology ?? 0) - before.tech });
  return { s, gain };
}
const close = (x: number) => Math.round(x * 1000) / 1000;

describe('BAL-03 area 2: the technology hub needs training and a partner', () => {
  it('prepared: the whole teaching payoff on opening, as before', () => {
    const { s, gain } = hubToday({ 'initiative.higher_ed': true, 'budget.education': 'regular', veldmoor_exchange: 'accepted' }, TUNING.projectInputs.hub.prepared);
    expect(hubDelivery(s)).toBe(1);
    expect(gain()).toEqual({ tekoku: 3, ibicui: 1, tech: 1 });
  });

  it('premature (the cash-paid extra order with nothing in place): a quarter now, the rest waits', () => {
    const { s, gain } = hubToday({});
    expect(hubInputs(s)).toEqual({ training: false, partner: false });
    expect(gain()).toEqual({ tekoku: 0.75, ibicui: 0.25, tech: 0.25 });
  });

  it('repaired: the rest is delivered when the inputs arrive, from then on and never twice', () => {
    const { s, gain } = hubToday({ 'initiative.higher_ed': true, 'budget.education': 'regular' });
    expect(close(gain().tekoku)).toBe(1.5);               // staff without a partner or a prepared intake: 0.5 of 3
    s.flags.tech_partner = 'federation';                    // a partner signs later
    hubPayoffTurn(s);
    expect(close(gain().tekoku)).toBe(2.625);             // 0.875: the intake is not prepared yet
    s.flags['baseline.education.tekoku'] = Number(s.flags['baseline.education.tekoku']) - TUNING.projectInputs.hub.prepared;
    hubPayoffTurn(s);                                       // schooling in Tekoku has risen: the rest arrives
    expect(gain()).toEqual({ tekoku: 3, ibicui: 1, tech: 1 });
    hubPayoffTurn(s);                                       // a second turn adds nothing
    expect(gain()).toEqual({ tekoku: 3, ibicui: 1, tech: 1 });
    // an input lost afterwards does not take back what was taught; it lowers what the hub delivers from then on
    s.flags['budget.education'] = 'cut';
    hubPayoffTurn(s);
    expect(gain()).toEqual({ tekoku: 3, ibicui: 1, tech: 1 });
    expect(hubDelivery(s)).toBe(0.75);                     // base, readiness and partner; no staff
  });

  it('FIN-01: readiness is continuous, leaves out what the hub itself gave, and staff are paid as far as the bills are', () => {
    const H = TUNING.projectInputs.hub;
    const { s } = hubToday({ 'initiative.higher_ed': true, 'budget.education': 'regular', tech_partner: 'federation' }, H.prepared / 2);
    // opened with half the readiness; what its own opening gave Tekoku does not count as preparation
    expect(close(hubDelivery(s))).toBe(close(H.base + H.training + H.education / 2 + H.partner));
    expect(close(hubReadiness(s))).toBe(0.5);
    expect(close(hubLocalEducation(s))).toBe(H.prepared / 2);
    // bills overdue: the staff are paid their share, and the delivery follows continuously
    s.flags.arrears = 1000;
    expect(hubStaff(s)).toBeLessThan(1);
    expect(close(hubDelivery(s))).toBe(close(H.base + H.training * hubStaff(s) + H.education / 2 + H.partner));
  });

  it('the public university counts as the partner only with the training in place; off, the rule is the old one', () => {
    const { s } = hubToday({ hub_partner: 'university' });
    expect(hubInputs(s).partner).toBe(false);
    s.flags['initiative.higher_ed'] = true;
    expect(hubInputs(s)).toEqual({ training: true, partner: true });
    const T = TUNING.projectInputs as { enabled: boolean };
    T.enabled = false;
    try {
      const { gain } = hubToday({});
      expect(gain()).toEqual({ tekoku: 3, ibicui: 1, tech: 1 });
    } finally { T.enabled = true; }
  });
});
