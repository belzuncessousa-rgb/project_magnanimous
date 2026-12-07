// BAL-03 area 2 (docs/collab/BAL-03.md): the hub delivers teaching and research with its inputs (src/game/hub.ts).
// State-level checks of the rule; the played comparisons are in tests/routes/bal03.test.ts (BAL03=delivery).
import { describe, expect, it } from 'vitest';
import { content } from './harness';
import { Game } from '../../src/game/game';
import { TUNING } from '../../src/core/tuning';
import { hubPayoffTurn, openProject } from '../../src/game/term';
import { hubDelivery, hubInputs } from '../../src/game/hub';

/** a fresh game with a hub operating in the extra slot of round 2, opened today with whatever inputs `flags` give */
function hubToday(flags: Record<string, unknown>) {
  const game = Game.newGame(content);
  const s = game.state;
  Object.assign(s.flags, { 'control.project4': 'state', project4_awarded: 2 }, flags);
  const before = { tekoku: s.regions.tekoku!.education, ibicui: s.regions.ibicui!.education, tech: s.nation.technology ?? 0 };
  s.flags.project4_operating = 2;
  openProject(s, 4, 2, 'tekoku');
  const gain = () => ({ tekoku: s.regions.tekoku!.education - before.tekoku, ibicui: s.regions.ibicui!.education - before.ibicui, tech: (s.nation.technology ?? 0) - before.tech });
  return { s, gain };
}
const close = (x: number) => Math.round(x * 1000) / 1000;

describe('BAL-03 area 2: the technology hub needs training and a partner', () => {
  it('prepared: the whole teaching payoff on opening, as before', () => {
    const { s, gain } = hubToday({ 'initiative.higher_ed': true, 'budget.education': 'regular', veldmoor_exchange: 'accepted' });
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
    expect(close(gain().tekoku)).toBe(1.875);             // training without a partner: 0.625 of 3
    s.flags.tech_partner = 'federation';                    // a partner signs later
    hubPayoffTurn(s);
    expect(gain()).toEqual({ tekoku: 3, ibicui: 1, tech: 1 });
    hubPayoffTurn(s);                                       // a second turn adds nothing
    expect(gain()).toEqual({ tekoku: 3, ibicui: 1, tech: 1 });
    // an input lost afterwards does not take back what was taught; it lowers what the hub delivers from then on
    s.flags['budget.education'] = 'cut';
    hubPayoffTurn(s);
    expect(gain()).toEqual({ tekoku: 3, ibicui: 1, tech: 1 });
    expect(hubDelivery(s)).toBe(0.625);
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

describe('BAL-03 area 2b: a project runs on the paid share of the upkeep the Treasury carries', async () => {
  const { projectRunShare } = await import('../../src/game/growth');
  it('state company all of it, partnership half, concession none; nothing overdue, nothing changes', () => {
    const game = Game.newGame(content);
    const s = game.state;
    Object.assign(s.flags, { project1_awarded: 1, project1_operating: 1, project2_awarded: 6, project2_operating: 6, project3_awarded: 4, project3_operating: 4,
      'control.project1': 'state', 'control.project2': 'mixed', 'control.project3': 'private' });
    expect([1, 2, 3].map(slot => projectRunShare(s, slot))).toEqual([1, 1, 1]);
    s.flags.arrears = 10_000;                     // far beyond a turn's receipts: the felt ratio is at its cap
    const [st, mx, pr] = [1, 2, 3].map(slot => projectRunShare(s, slot));
    expect(pr).toBe(1);
    expect(st).toBeLessThan(mx!);
    expect(close(1 - mx!)).toBe(close((1 - st!) / 2));
  });
});

describe('BAL-03 area 2c: river freight is not ore', async () => {
  const { exportTurn, exportProducers } = await import('../../src/game/exports');
  const fresh = (flags: Record<string, unknown>) => { const s = Game.newGame(content).state; Object.assign(s.flags, flags); return s; };
  const ibira = (s: ReturnType<typeof fresh>) => s.regions.ibira!.output;

  it('a river network with no buyer ships nothing; a signed freight agreement ships at the standard rate', () => {
    const none = fresh({ project2_awarded: 5, project2_operating: 5, 'control.project2': 'mixed' });
    const before = ibira(none); exportTurn(none);
    expect(ibira(none)).toBe(before);
    const signed = fresh({ project2_awarded: 5, project2_operating: 5, 'control.project2': 'mixed', river_freight_agreement: 'standard' });
    const b2 = ibira(signed); exportTurn(signed);
    expect(close(ibira(signed) / b2 - 1)).toBe(0.03);
    expect(signed.flags.river_freight_shipping).toBe(true);
    // no mine, no ore sale, no concession appear
    expect([signed.flags.ore_offtake, signed.flags.export_agreement, signed.flags.project1_operating]).toEqual([undefined, undefined, undefined]);
  });

  it('with ore already shipping from Ibira the freight is the same producer: counted once', () => {
    const ore = { project1_awarded: 1, project1_operating: 1, 'control.project1': 'mixed', export_agreement: 'standard', export_order: 'signed', export_operating: true };
    const a = fresh(ore), b = fresh({ ...ore, project2_awarded: 5, project2_operating: 5, 'control.project2': 'mixed', river_freight_agreement: 'standard' });
    exportTurn(a); exportTurn(b);
    expect(ibira(b)).toBe(ibira(a));
    expect(b.flags.river_freight_shared).toBe(true);
  });

  it('a survey road is not an operating mine: no export capacity in Ibira', () => {
    const road = fresh({ project1_awarded: 1, project1_operating: 1, taua_award_scope: 'road' });
    expect(exportProducers(road)).toEqual([]);
    const mine = fresh({ project1_awarded: 1, project1_operating: 1 });
    expect(exportProducers(mine)).toEqual(['ibira']);
  });
});
