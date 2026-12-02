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
 *   6.x  the bills go unpaid and she declines to settle them;
 *   6.3  she signs the Vanguard's sheet in Marco's kitchen;
 *   7.1  the Fund's man comes for the next company. The hidden answer is there.
 */
const engineered = (extra: Record<string, RegExp[]> = {}): Route => {
  const base = routes.market!();
  return {
    ...base,
    first: ['p2-fund-mission', ...(base.first ?? []), 'personal-marco-kitchen', 'term-treasury-late', 'term-record-review'],
    debt: { policy: 2, amount: 1000 },
    budget: { first: { health: 'regular', education: 'regular', planning: 'high', justice: 'regular', defense: 'regular' }, final: { health: 'regular', education: 'regular', planning: 'high' } },
    picks: {
      ...base.picks,
      'term-debt': [/draw on the fund offer/i],
      'power-pryce-return': [/i've heard the list/i, /kunasai is a partner of the federation/i],
      'institution-tax-notice': [/district offices/i, /leave the state as it is/i, /sell the katanaí port authority/i],
      'term-midterm-allocation': [/what could the state sell/i, /sell the state development bank/i, /keep the balance/i],
      'term-debt-second': [/roll the fund's loan over/i, /renew it, without new money/i],
      'fiscal-arrears-settlement': [/carry the balance forward/i],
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
    // the levers that already exist: the companies are public again, and cannot be sold a second time
    expect(f).toMatchObject({ 'control.port_authority': 'state', 'control.development_bank': 'state', port_authority_sold: true, bank_sold: true,
      emergency_orders: 'signed', orders_status: 'renewed', arrears_settlement: 'pay', creditor_answer: 'refused' });
    // the Vanguard's record by a road it did not expect: the conference does not bargain, and asks two chairs, not three
    expect(f['record.vanguard']).toBe(true);
    expect(f).toMatchObject({ candidate: 'cv', nomination_approved: true, cv_terms: 'ministries', 'record.country': 'vanguard' });
    // what it leaves behind in the record: who owns and who pays were decided in opposite directions
    expect(f['record.incoherent']).toBe(true);
    // measured on 2 December 2026: this route wins on the Vanguard's ticket
    expect(f.term_ending).toBe('reelected');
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
