// Engineered crisis 1 (docs/story/arcs/_ENGINEERED-CRISES.md; author, 2 December 2026): a president who opens the
// economy to the market, lets it fail on her own desk and, in the emergency, does by temporary order what no Senate
// would have passed. The door is one hidden answer in the creditor's visit of 7.1 (`term-treasury-late`, beat `fund`);
// behind it are `term-emergency-orders` (7.1) and `term-orders-ninety` (7.3).
// Measured here: it is reachable on purpose, end to end, to the Vanguard's ending; each condition of the door is
// needed; the retreat gives the advantage back; and no ordinary route of the existing suites opens it.
import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { routes } from './economy-shape.test';
import { governments } from './election-governments';
import { randomWalk } from './random-walk';
import { test as holds } from '../../src/core/query';
import { gameAt, play } from './round2-labour-projects.test';
import { retakenAssets, stateProvision } from '../../src/core/control';
import { interestRate } from '../../src/core/turn';
import { TUNING } from '../../src/core/tuning';
import type { Game } from '../../src/game/game';
import type { Expr } from '../../src/core/expr';

/** The door, read from the scene itself: the `show if` of the hidden answer in the creditor's visit. */
function door(): Expr {
  const scene = content.scenes.find(sc => sc.id === 'term-treasury-late')!;
  const option = scene.beats.flatMap(beat => beat.steps).flatMap(step => (step.type === 'choices' ? step.choices : [])).find(choice => /ask him to wait/i.test(choice.label))!;
  return option.show!;
}

/**
 * The deliberate route. It is the market line of the economy suite (concessions on both projects, the lower tax,
 * users pay for services) played against its own grain:
 *   2.3  the Fund's loan is drawn with its conditions (no easier terms were asked at 2.1);
 *   4.1  temporary orders are left in the constitution as they are;
 *   4.2  no bargain with Pryce about the Fund's board;
 *   4.3  the tax cut is not matched by a smaller state ("we carry the gap"), and the port authority is sold;
 *   5.1  the Fund's loan is renewed with its sale list, and the development bank is sold;
 *   6.3  the cash runs out and the first bills go unpaid (economy pass, December 2026: one turn before the visit);
 *   6.3  she signs the Vanguard's sheet in Marco's kitchen;
 *   7.1  the Fund's man comes for the next company. The hidden answer is there.
 */
export const engineered = (extra: Record<string, RegExp[]> = {}): Route => {
  const base = routes.market!();
  return {
    ...base,
    first: ['p2-fund-mission', ...(base.first ?? []), 'personal-marco-kitchen', 'term-record-review', 'term-treasury-late'],
    debt: { policy: 2, amount: 1000 },
    // economy pass, December 2026: the failure has to be measured now. With Justice and Defense raised as well (the
    // route as first built) the unpaid bills reach the debt crisis at 6.3 (core/fiscal.ts): the orders are still signed
    // at 7.1, but nothing recovers in the three turns left and she loses with a quarter of the vote. With the services
    // and the works only, the bills are overdue when the Fund's man comes (36.0 at 7.1) and the meter stays under the
    // lenders' limit: that president wins her second round on the Vanguard's ticket
    budget: { first: { health: 'regular', education: 'regular', planning: 'high' }, final: { health: 'regular', education: 'regular', planning: 'high' } },
    picks: {
      ...base.picks,
      'term-debt': [/draw on the fund offer/i],
      'power-pryce-return': [/i've heard the list/i, /kunasai is a partner of the federation/i],
      'institution-tax-notice': [/district offices/i, /leave the state as it is/i, /sell the katanaí port authority/i],
      'term-midterm-allocation': [/what could the state sell/i, /sell the state development bank/i, /keep the balance/i],
      'term-debt-second': [/roll the fund's loan over/i, /renew it, without new money/i],
      // the bills first fall overdue at 7.1 now, so Fontes asks about them after the orders: the collected accounts pay them
      'fiscal-arrears-settlement': [/use cleared cash/i],
      'personal-marco-kitchen': [/let you get on/i, /give me your pen/i],
      'term-treasury-late': [/ask him to wait/i],
      'term-emergency-orders': [/port authority/i, /development bank/i, /that is the order/i],
      'term-orders-ninety': [/sign them again/i],
      'term-record-review': [/leave it open/i, /call ziara keln/i, /raise it now/i],
      'term-nomination': [/accept the communist vanguard/i, /file the communist vanguard/i, /both chairs|all three/i, /intelligence/i],
      ...extra,
    },
  };
};

const share = (game: Game) => {
  const totals = (['lara', 'lucas', 'solano'] as const).map(c => Number(game.state.flags['election.total.' + c] ?? 0));
  return totals[0]! / (totals.reduce((a, b) => a + b, 0) || 1);
};
const choicesOf = (steps: { scene: string; choices: string[] }[], scene: string) => steps.filter(s => s.scene === scene).flatMap(s => s.choices).join(' | ');

describe('Engineered crisis 1: the market that was made to fail, and the orders', () => {
  it('is reachable on purpose, from the inauguration to the Vanguard\'s ending', () => {
    const { game, played, steps, warnings } = runRoute(engineered());
    const f = game.state.flags;
    expect(warnings.filter(w => !/budget|deal|unaffordable/.test(w)), 'runner warnings').toEqual([]);
    // the door and the two scenes behind it
    expect(choicesOf(steps, 'term-treasury-late')).toMatch(/ask him to wait/i);
    expect(played).toEqual(expect.arrayContaining(['term-emergency-orders', 'term-orders-ninety', 'term-katanai-terms', 'term-epilogue']));
    // the orders play inside the Treasury sitting (no stop of their own)
    expect(steps.find(s => s.scene === 'term-emergency-orders')!.after).toBe('term-treasury-late');
    // the evening's order: the record review (Keln's call) first, then the Treasury sitting; the ninetieth day two
    // turns after the signature and one turn before the nomination reads it
    const at = (scene: string) => steps.findIndex(s => s.scene === scene);
    expect(at('term-record-review')).toBeLessThan(at('term-treasury-late'));
    expect(steps[at('term-treasury-late')]!.at).toBe('7.1');
    expect(steps[at('term-emergency-orders')]!.at).toBe('7.1');
    expect(steps[at('term-orders-ninety')]!.at).toBe('7.3');
    expect(at('term-orders-ninety')).toBeLessThan(at('term-nomination'));
    // refusing the Fund is paid for: its money is dearer for the rest of the term
    expect(f.fund_surcharge).toBe(true);
    if (process.env.TRACE) console.log(`debt at the end ${game.state.nation.debt?.toFixed(0)}, surcharge a turn ${((game.state.nation.debt ?? 0) * TUNING.debt.fundSurcharge).toFixed(1)}`);
    // the companies taken back count in what the state provides (only those: the utility was never sold or taken)
    expect(retakenAssets(game.state).map(a => a.id).sort()).toEqual(['development_bank', 'port_authority']);
    // the levers that already exist: the companies are public again, and cannot be sold a second time
    expect(f).toMatchObject({ 'control.port_authority': 'state', 'control.development_bank': 'state', port_authority_sold: true, bank_sold: true,
      emergency_orders: 'signed', orders_status: 'renewed', arrears_settlement: 'pay', creditor_answer: 'refused' });
    // the Vanguard's record by a road it did not expect: the conference does not bargain, and asks two chairs, not three
    expect(f['record.vanguard']).toBe(true);
    expect(f).toMatchObject({ candidate: 'cv', nomination_approved: true, cv_terms: 'ministries', 'record.country': 'vanguard' });
    // what it leaves behind in the record: who owns and who pays were decided in opposite directions
    expect(f['record.incoherent']).toBe(true);
    // measured on 2 December 2026: this route wins on the Vanguard's ticket (after the economy pass: in the second
    // round, with 55%; the debt crisis is not part of it)
    expect(f.term_ending).toBe('reelected');
    expect(f.crisis_debt_crisis).toBeUndefined();
    if (process.env.TRACE) console.log(`engineered, orders renewed, Vanguard ticket: ${f.term_ending}, Lara ${(100 * share(game)).toFixed(0)}%`);
  }, 120_000);

  it('each condition of the door is needed: without one of them the answer is not on the page', () => {
    const closed: [string, Record<string, RegExp[]>][] = [
      ['the Vanguard\'s sheet was left on the counter', { 'personal-marco-kitchen': [/let you get on/i, /leave the sheet with me/i], 'term-record-review': [/leave it open/i, /that's enough/i] }],
      ['the development bank was never sold', { 'term-midterm-allocation': [/keep the balance/i] }],
      ['the Fund\'s board was bargained for with Pryce (no sale list)', { 'power-pryce-return': [/i've heard the list/i, /a trade\./i] }],
    ];
    for (const [name, picks] of closed) {
      const { game, steps } = runRoute(engineered(picks));
      const f = game.state.flags;
      expect(choicesOf(steps, 'term-treasury-late'), name).not.toMatch(/ask him to wait/i);
      expect(f.orders_room, name).toBeUndefined();
      expect(f.emergency_orders, name).toBeUndefined();
    }
  }, 240_000);

  it('the retreat gives it back: orders sent to the chamber fall, the companies return to their buyers, the Vanguard counts the difference', () => {
    const { game, warnings } = runRoute(engineered({ 'term-orders-ninety': [/send them to the chamber/i] }));
    const f = game.state.flags;
    expect(warnings.filter(w => !/budget|deal|unaffordable/.test(w))).toEqual([]);
    expect(f).toMatchObject({ orders_status: 'struck', 'control.port_authority': 'private', 'control.development_bank': 'private' });
    // nothing is public any more, so she did not govern as the Vanguard asks: its conference asks three chairs or refuses
    expect(f['record.vanguard']).toBeUndefined();
    if (f.candidate === 'cv') expect(f.cv_terms).not.toBe('labour');
  }, 120_000);

  it('hearing it said aloud and sending everyone home changes nothing but Keln\'s patience', () => {
    const { game, played } = runRoute({ ...engineered({ 'term-emergency-orders': [/hear it said aloud/i] }), until: 7.3 });
    const f = game.state.flags;
    expect(f).toMatchObject({ emergency_orders: 'withdrawn', 'control.port_authority': 'private', 'control.development_bank': 'private' });
    expect(played).not.toContain('term-orders-ninety');
  }, 120_000);

  // ---------------------------------------------------------------------------- specialists' check, 3 December 2026
  const SOLD = { 'control.port_authority': 'private', 'control.development_bank': 'private', port_authority_sold: true, bank_sold: true,
    fund_privatisation: true, arrears: 30, cv_price: 'signed', first_budget_signed: true };

  it('the Treasury sitting opens only after the record review of the same turn, and only at 7.1', () => {
    const game = gameAt(7, 1, SOLD);
    const open = () => game.availableScenes().map(s => s.id);
    expect(open()).toContain('term-record-review');
    expect(open()).not.toContain('term-treasury-late');
    game.state.completedScenes.push('term-record-review');
    expect(open()).toContain('term-treasury-late');
    // a sitting that was not held does not float through the chapter: the creditor acts on its own terms at 7.2
    for (const turn of [2, 3]) {
      const later = gameAt(7, turn, SOLD);
      later.state.completedScenes.push('term-record-review');
      expect(later.availableScenes().map(s => s.id), `7.${turn}`).not.toContain('term-treasury-late');
    }
    // so the ninetieth day (7.3) is always two turns after the signature
    const scene = content.scenes.find(sc => sc.id === 'term-orders-ninety')!;
    expect([scene.meta.chapter, scene.meta.turn]).toEqual([7, 3]);
  });

  it('a company\'s operating account is collected once: not on renewal, not after the orders fall, and nothing is returned', () => {
    for (const answer of [/sign them again/i, /send them to the chamber/i]) {
      const game = gameAt(7, 1, { ...SOLD, orders_room: 'open' });
      const before = game.state.resources.FC;
      play(game, 'term-emergency-orders', [/port authority/i, /development bank/i, /that is the order/i]);
      game.state.completedScenes.push('term-emergency-orders');
      expect(game.state.resources.FC - before).toBe(32);
      // the room does not open twice in the same sitting, and the hub offered each order once
      expect(game.isAvailable(game.scene('term-emergency-orders')!)).toBe(false);
      game.state.chapter = 7; game.state.turn = 3; game.state.turnIndex += 2;
      const cash = game.state.resources.FC;
      play(game, 'term-orders-ninety', [answer]);
      game.state.completedScenes.push('term-orders-ninety');
      // the ninetieth day pays nothing and returns nothing: not the accounts, not the money of the sales
      expect(game.state.resources.FC, String(answer)).toBe(cash);
      const f = game.state.flags;
      expect(f.port_authority_sold).toBe(true);
      expect(f.bank_sold).toBe(true);
      // after the orders fall the companies are private again, and no scene can take them (and their accounts) again
      if (f.orders_status === 'struck') expect(f['control.port_authority']).toBe('private');
      game.state.completedScenes.splice(game.state.completedScenes.indexOf('term-emergency-orders'), 1);
      expect(game.isAvailable(game.scene('term-emergency-orders')!), 'the gate is closed by the flag, not only by the played list').toBe(false);
      // nor can a company under an order be sold to the Fund a second time (the sale flags stay true)
      const sale = content.scenes.find(sc => sc.id === 'term-treasury-late')!.beats.find(b => b.id === 'fund')!.steps.flatMap(st => (st.type === 'choices' ? st.choices : []));
      for (const option of sale.filter(c => /port authority|development bank/i.test(c.label))) expect(holds(game.state, option.show!), option.label).toBe(false);
    }
  });

  it('refusing the Fund\'s sale list makes its money dearer, through the rate the debt already pays', () => {
    const game = gameAt(7, 1, { fund_privatisation: true, first_budget_signed: true });
    game.state.completedScenes.push('term-record-review');
    const before = interestRate(game.state);
    play(game, 'term-treasury-late', [/not this year\. tell him why/i]);
    expect(game.state.flags.fund_surcharge).toBe(true);
    expect(interestRate(game.state)).toBeCloseTo(before + TUNING.debt.fundSurcharge);
    // suspended payments carry no interest at all, surcharge or not
    game.state.flags.debt_default = true;
    expect(interestRate(game.state)).toBe(0);
  });

  it('a company taken back counts in what the state provides; one never sold, or given back, does not', () => {
    const base = gameAt(7, 2, {}).state;
    expect(stateProvision(base)).toBe(0);
    const taken = gameAt(7, 2, { 'orders.port': true, 'control.port_authority': 'state', 'orders.bank': true, 'control.development_bank': 'state' }).state;
    expect(stateProvision(taken)).toBe(2 * TUNING.control.provision.retaken);
    // the baseline does not move: a state that simply never sold the port is where the country started
    expect(stateProvision(gameAt(7, 2, { 'control.port_authority': 'state' }).state)).toBe(0);
    // struck at the ninetieth day: the company is private again and counts nothing
    expect(stateProvision(gameAt(8, 1, { 'orders.port': true, 'control.port_authority': 'private' }).state)).toBe(0);
  });

  it('the port order names what it breaks, and the minister recalls using the law only where a strike decree existed', () => {
    const room = (flags: Record<string, string | number | boolean>) => play(gameAt(7, 1, { ...SOLD, orders_room: 'open', ...flags }), 'term-emergency-orders', [/port authority/i, /that is the order/i]).lines.join('\n');
    expect(room({ strike_outcome: 2 })).toMatch(/the law we used at the port/i);
    for (const flags of [{}, { strike_outcome: 1 }, { strike_outcome: 3 }] as Record<string, number>[]) {
      expect(room(flags)).not.toMatch(/the law we used at the port/i);
      expect(room(flags)).toMatch(/you haven't used it before/i);
    }
    expect(room({ port_concession_extension: true })).toMatch(/another five years on their concession/i);
    expect(room({})).not.toMatch(/another five years on their concession/i);
    const brandt = (flags: Record<string, string | number | boolean>) => play(gameAt(7, 2, { emergency_orders: 'signed', 'orders.port': true, 'control.port_authority': 'state', ...flags }), 'term-katanai-terms').lines.join('\n');
    expect(brandt({ port_concession_extension: true })).toMatch(/your order cost them those five years/i);
    expect(brandt({})).not.toMatch(/your order cost them those five years/i);
  });

  // The price, printed with TRACE=1 for the design note (no assertion: the election stage owns its bands).
  it.skipIf(!process.env.TRACE)('prints what the same sabotage is worth with and without the door, on each ticket', () => {
    const pm = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i, /take up the capital party/i, /file the capital party/i] };
    const rows: [string, Route][] = [
      ['market line, played straight (economy suite)', routes.market!()],
      ['sabotaged, door not taken, Movement ticket', engineered({ 'term-treasury-late': [/not this year\. tell him why/i], ...pm })],
      ['sabotaged, door not taken, Vanguard ticket', engineered({ 'term-treasury-late': [/not this year\. tell him why/i] })],
      ['orders renewed, Movement ticket', engineered(pm)],
      ['orders renewed, Vanguard ticket', engineered()],
      ['orders struck, Vanguard ticket', engineered({ 'term-orders-ninety': [/send them to the chamber/i] })],
    ];
    for (const [name, route] of rows) {
      const { game } = runRoute(route);
      const s = game.state, f = s.flags;
      console.log(`${name}: ${f.term_ending} (${f.candidate}), Lara ${(100 * share(game)).toFixed(0)}%, record.vanguard ${Boolean(f['record.vanguard'])}, chairs ${f.cv_terms ?? '-'}, arrears ${Number(f.arrears ?? 0).toFixed(0)}, `
        + `cp ${s.actors.cp?.loyalty?.toFixed(1)}, cv ${s.actors.cv?.loyalty?.toFixed(1)}, pm ${s.actors.pm?.loyalty?.toFixed(1)}, army ${s.actors.armed_forces?.loyalty?.toFixed(1)}, business ${s.actors.business?.loyalty?.toFixed(1)}, `
        + `Federation ${s.countries.federation?.relation?.toFixed(1)}, barracks meter ${s.crisis.civilian_authority?.meter?.toFixed(1)}/6, incoherent ${Boolean(f['record.incoherent'])}`);
    }
  }, 300_000);

  // ------------------------------------------------------------------------------------------- hard to reach by accident
  /** true if the route ever stood at the door (the expression held at the end of 7.1) or went through it */
  const opened = (route: Route): boolean => {
    let atDoor = false;
    const expr = door();
    const { game } = runRoute({ ...route, setup: g => {
      route.setup?.(g);
      const end = g.endTurn.bind(g);
      g.endTurn = () => { if (g.state.chapter === 7 && g.state.turn === 1 && g.state.flags.fund_privatisation && holds(g.state, expr)) atDoor = true; return end(); };
    } });
    return atDoor || game.state.flags.orders_room !== undefined || game.state.flags.emergency_orders !== undefined;
  };

  it('no ordinary route opens it: the eight lines of the economy suite, the hard line and the coup', () => {
    const stand = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i] };
    const hardLine: Route = { picks: { ...stand, 'p1-blue-room': [/make it public/i], 'p2-kesht': [/arrest all three/i], 'term-cartel-truce': [/here is the government's line/i, /move now/i],
      'term-cartel-war': [/send the army/i], 'party-nf-solano': [/you'll have my answer/i, /i'll be plain/i], 'power-pryce-return': [/not on the agenda of your congress/i] } };
    const early: Route = { strike: 'refuse', budget: { first: { defense: 'cut', health: 'cut', education: 'cut' } }, picks: { ...stand, 'p1-defense-jaguars': [/disband them/i], 'p1-justice-briefing': [/receive her myself/i] } };
    const named: [string, Route][] = [...Object.entries(routes).map(([name, route]) => [name, route()] as [string, Route]), ['hard line', hardLine], ['early ending', early]];
    for (const [name, route] of named) expect(opened(route), name).toBe(false);
  }, 300_000);

  it('none of the twenty-five governments of the election suite opens it', () => {
    for (const government of governments()) expect(opened(government.route), government.name).toBe(false);
  }, 600_000);

  it('random play does not find it: twenty-four random walks through the whole term', () => {
    // a walk takes every option it is shown at random, so one that stood at the door would go through it one time in five
    let fundList = 0;
    for (let seed = 100; seed < 124; seed++) {
      const f = randomWalk(seed, 8).game.state.flags;
      if (f.fund_privatisation) fundList++;
      expect(f.orders_room, `seed ${seed}`).toBeUndefined();
      expect(f.emergency_orders, `seed ${seed}`).toBeUndefined();
    }
    if (process.env.TRACE) console.log(`random walks that accepted the Fund's sale list: ${fundList} of 24`);
  }, 600_000);
});
