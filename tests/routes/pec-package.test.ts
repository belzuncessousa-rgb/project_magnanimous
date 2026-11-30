import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { tekokuRoute } from './builders';
import type { GameState } from '../../src/core/types';
import type { Bill } from '../../src/content/schema';
import { Game } from '../../src/game/game';
import {
  admittedDeals, canReturnToDraft, CONSTITUTIONAL, dealsCost, favoursLeft, filedClauses, immovableParties, projectVote, redLines, resolveVote, returnToDraft, whipOptions,
} from '../../src/game/politics';
import { advanceTermRecords, SEAT_SCHEDULES } from '../../src/game/term';
import { exposure } from '../../src/game/election';
import { formulaFC } from '../../src/core/turn';
import { crisisPressure } from '../../src/core/crisis';

// Permanent checks for the constitutional package (docs/story/arcs/mechanics-pec.md, "Review of merged proposal,
// draft 1", as adopted by _MERGED-PROPOSAL.md section A), in the order the rules were built.

export const pec = content.bills.find(b => b.id === 'term_pec')!;

/** A package as the draft flags the scenes write (see the note on `term_pec` in content/bills.json). */
export interface Package {
  seats?: 'equal' | 'output' | 'population';
  count?: boolean;
  authority?: 'shared' | 'state';
  finance?: 'retention' | 'equalization';
  veto?: 'line_item' | 'restricted';
  decrees?: 'review' | 'restricted';
  immunity?: 'senate' | 'president' | 'both';
  service?: 'merit';
}

export function withPackage(state: GameState, p: Package): GameState {
  const s: GameState = JSON.parse(JSON.stringify(state));
  for (const key of Object.keys(s.flags)) if (/^pec_/.test(key)) delete s.flags[key];
  s.flags.pec_representation = p.seats ?? 'equal';
  if (p.count) s.flags.pec_electoral_proposed = true;
  if (p.authority) s.flags.pec_authority = p.authority;
  if (p.finance) s.flags.pec_finance = p.finance;
  if (p.veto) s.flags.pec_veto = p.veto;
  if (p.decrees) s.flags.pec_emergency = p.decrees;
  if (p.immunity) s.flags.pec_immunity = p.immunity;
  if (p.service) s.flags.pec_service = p.service;
  s.flags.pec_ready = true;
  return s;
}

const fresh = () => Game.newGame(content).state;

describe('Constitutional package: the clause table', () => {
  it('has the eight areas, each opening with the current rule', () => {
    expect(pec.clauses.map(a => a.id)).toEqual(['seats', 'count', 'authority', 'finance', 'veto', 'decrees', 'immunity', 'service']);
    expect(Object.fromEntries(pec.clauses.map(a => [a.id, a.alternatives.map(x => x.id)]))).toEqual({
      seats: ['equal', 'output', 'population'],
      count: ['current', 'equal_states'],
      authority: ['federal', 'shared', 'state'],
      finance: ['current', 'retention', 'equalization'],
      veto: ['current', 'line_item', 'restricted'],
      decrees: ['current', 'review', 'restricted'],
      immunity: ['current', 'senators', 'president', 'both'],
      service: ['current', 'merit'],
    });
    for (const area of pec.clauses) {
      const current = area.alternatives[0]!;
      expect(Object.keys(current.positions), area.id).toHaveLength(0);
      expect(Object.keys(current.red), area.id).toHaveLength(0);
    }
    // the old flat conditions are gone: every bench moves through the table only
    for (const position of Object.values(pec.positions)) expect(position.ifs).toHaveLength(0);
  });

  it('keeps the draft flag names the scenes and the commencement already use', () => {
    expect(Object.fromEntries(pec.clauses.map(a => [a.id, a.flag]))).toEqual({
      seats: 'pec_representation', count: 'pec_electoral_proposed', authority: 'pec_authority', finance: 'pec_finance',
      veto: 'pec_veto', decrees: 'pec_emergency', immunity: 'pec_immunity', service: 'pec_service',
    });
  });

  it('an empty draft and a draft that keeps every current rule move nobody', () => {
    const state = fresh();
    const none = projectVote(state, pec, {});
    expect(filedClauses(state, pec)).toHaveLength(0);
    expect(filedClauses(state, pec, true)).toHaveLength(8);
    expect(immovableParties(state, pec)).toHaveLength(0);
    const kept = projectVote(withPackage(state, { seats: 'equal' }), pec, {});
    expect(kept.parties.map(p => [p.party, p.position])).toEqual(none.parties.map(p => [p.party, p.position]));
  });

  it('a filed alternative moves each bench by its entry in the table', () => {
    const state = fresh();
    const before = Object.fromEntries(projectVote(state, pec, {}).parties.map(p => [p.party, p.position]));
    const after = Object.fromEntries(projectVote(withPackage(state, { finance: 'retention' }), pec, {}).parties.map(p => [p.party, p.position]));
    const moved = Object.fromEntries(Object.keys(before).map(id => [id, Math.round((after[id]! - before[id]!) * 100) / 100]));
    expect(moved).toEqual({ pm: -0.2, opp: 0, cp: 0.55, nf: 0.4, fff: -0.1, ca: 0.1, cv: -0.4, independents: 0 });
  });
});

/** Every red line of the adopted table: the package that files it, the bench, and the words on the vote screen. */
const RED_LINES: [string, Package, string, string][] = [
  ['seats by GDP', { seats: 'output' }, 'opp', 'the seat change'],
  ['seats by GDP', { seats: 'output' }, 'cv', 'seats by GDP'],
  ['seats by population', { seats: 'population' }, 'opp', 'the seat change'],
  ['seats by population', { seats: 'population' }, 'nf', 'Tekoku behind Mognagna'],
  ['one vote per state', { count: true }, 'opp', 'the presidential count'],
  ['one vote per state', { count: true }, 'cp', 'one vote per state'],
  ['blanket immunity', { immunity: 'both' }, 'ca', 'blanket immunity'],
];

/** Every deal id the engine knows, offered or not: a red line must hold against all of them. */
const EVERY_DEAL = ['small', 'medium-ipi', 'medium-fc', 'high', 'deal', 'favours', 'appeal', 'swing'];

export function redLineHolds(bill: Bill, state: GameState, party: string, reason: string): void {
  expect(redLines(state, bill)[party]).toBe(reason);
  expect(whipOptions(bill, party, state)).toHaveLength(0);
  const row = (deals: Record<string, string>) => projectVote(state, bill, deals).parties.find(p => p.party === party)!;
  expect(row({})).toMatchObject({ stance: 'against', immovable: true, reason, position: -1 });
  const base = projectVote(state, bill, {}).yes;
  for (const deal of EVERY_DEAL) {
    expect(row({ [party]: deal }), deal).toMatchObject({ stance: 'against', immovable: true });
    expect(projectVote(state, bill, { [party]: deal }).yes, deal).toBe(base);
    expect(dealsCost(bill, { [party]: deal }, state), deal).toEqual({});
    // called with the deal: nothing is paid, nothing is recorded, the bench still votes against
    const called: GameState = JSON.parse(JSON.stringify(state));
    const resources = { ...called.resources };
    const flags = Object.keys(called.flags).filter(key => !key.startsWith('vote.')).sort();
    expect(resolveVote(called, bill, { [party]: deal })?.yes, deal).toBe(base);
    expect(called.resources, deal).toEqual(resources);
    expect(Object.keys(called.flags).filter(key => !key.startsWith('vote.')).sort(), deal).toEqual(flags);
  }
}

describe('Constitutional package: red lines', () => {
  it('the table carries exactly the adopted red lines', () => {
    const inTable = pec.clauses.flatMap(a => a.alternatives.flatMap(x => Object.keys(x.red).map(party => `${a.id}.${x.id}:${party}`))).sort();
    expect(inTable).toEqual([
      'count.equal_states:cp', 'count.equal_states:opp', 'immunity.both:ca',
      'seats.output:cv', 'seats.output:opp', 'seats.population:nf', 'seats.population:opp',
    ]);
  });

  it.each(RED_LINES)('%s: no deal moves the bench (%j, %s: "%s")', (_name, pkg, party, reason) => {
    const state = withPackage(fresh(), pkg);
    // rich enough to pay for anything, and as friendly as a bench can be: the line still holds
    state.resources.IPI = 20; state.resources.PT = 20; state.resources.FC = 500;
    state.actors[party]!.loyalty = 10;
    redLineHolds(pec, state, party, reason);
  });

  it('a red line does not reach the other clauses: without the clause the bench can be moved again', () => {
    const state = withPackage(fresh(), { finance: 'retention' });
    expect(immovableParties(state, pec)).toHaveLength(0);
    for (const party of ['opp', 'cp', 'nf', 'ca', 'cv']) expect(whipOptions(pec, party, state).length, party).toBeGreaterThan(0);
  });

  it('the Front is for the count and for a text by GDP, and fixed only against population', () => {
    const state = fresh();
    const nf = (p: Package) => projectVote(withPackage(state, p), pec, {}).parties.find(x => x.party === 'nf')!;
    const base = nf({}).position;
    expect(nf({ count: true }).position - base).toBeCloseTo(0.3);
    expect(nf({ seats: 'output' }).position - base).toBeCloseTo(0.1);
    expect(nf({ seats: 'output' }).immovable).toBeUndefined();
    expect(nf({ seats: 'population' }).immovable).toBe(true);
    expect(nf({ finance: 'equalization' }).position - base).toBeCloseTo(-0.5);
  });
});

// ------------------------------------------------------------------------------------------------ Lessa's motion

const lessa = content.bills.find(b => b.id === 'term_lessa')!;
const lessaReturn = content.bills.find(b => b.id === 'term_lessa_return')!;

/** The term played to the constitutional sitting (4.1) with ordinary choices and the draft left alone. */
export function at41(extra: Route = {}): GameState {
  const base = tekokuRoute('equal', false, 'stand');
  return runRoute({ ...base, ...extra, picks: { ...base.picks, ...extra.picks }, until: 3.3 }).game.state;
}

describe("Lessa's motion is the schedule by GDP", () => {
  const state = at41();
  const yes = (bill: Bill, position: string, deals: Record<string, string> = {}) => {
    const s: GameState = JSON.parse(JSON.stringify(state));
    s.flags.lessa_floor_position = position;
    return projectVote(s, bill, deals).yes;
  };

  it.each([[lessa], [lessaReturn]])('%o: government support passes, a free vote and opposition fail', bill => {
    const counts = { support: yes(bill, 'support'), free: yes(bill, 'free'), oppose: yes(bill, 'oppose') };
    console.log(`${bill.id}: yes votes at the three government positions: support ${counts.support}, free vote ${counts.free}, oppose ${counts.oppose}`);
    expect(counts.support).toBeGreaterThanOrEqual(60);
    expect(counts.free).toBeLessThan(60);
    expect(counts.oppose).toBeLessThan(60);
    expect(counts.oppose).toBeLessThanOrEqual(counts.free);
  });

  it.each([[lessa, 'opp', 'the seat change'], [lessa, 'cv', 'seats by GDP'], [lessaReturn, 'opp', 'the seat change'], [lessaReturn, 'cv', 'seats by GDP']] as const)(
    '%o: the red line of %s holds ("%s")', (bill, party, reason) => {
      const s: GameState = JSON.parse(JSON.stringify(state));
      s.flags.lessa_floor_position = 'support';
      s.resources.IPI = 20; s.resources.PT = 20; s.resources.FC = 500;
      s.actors[party]!.loyalty = 10;
      redLineHolds(bill, s, party, reason);
    });

  it('stands on the GDP row of the package table: the Front mildly for, the Capital Party and the Civic Alliance for', () => {
    const output = pec.clauses.find(a => a.id === 'seats')!.alternatives.find(x => x.id === 'output')!;
    for (const bill of [lessa, lessaReturn]) {
      for (const party of ['pm', 'cp', 'nf', 'fff', 'ca']) {
        expect(bill.positions[party]!.base, `${bill.id} ${party}`).toBeCloseTo(0.1 + output.positions[party]!);
      }
      expect(bill.positions.independents!.base).toBe(0);
      expect(Object.keys(bill.red).sort()).toEqual(Object.keys(output.red).sort());
      // the floor terms: the President's bench follows the government's position, the Capital Party warms to support
      expect(bill.positions.pm!.ifs.map(f => f.delta).sort()).toEqual([-0.5, 0.5]);
      expect(bill.positions.cp!.ifs.map(f => f.delta)).toEqual([0.15]);
    }
  });

  it('a passed motion commences as seats by output, at the first sitting and at the promised one', () => {
    const blocked = tekokuRoute('equal', false, 'lessaOppose');
    const first = runRoute({ ...tekokuRoute('equal', false, 'lessaSupport'), until: 4.2 }).game.state.flags;
    expect(first['vote.term_lessa']).toBe('passed');
    expect(first['constitution.representation']).toBe('output');
    const second = runRoute({
      ...blocked, until: 6.1,
      picks: { ...blocked.picks, 'p3-crisis-impasse': [/give her the new vote/i], 'term-lessa-return': [/keep the promise/i] },
    }).game.state.flags;
    expect(second['vote.term_lessa']).toBe('failed');
    expect(second['vote.term_lessa_return']).toBe('passed');
    expect(second['constitution.representation']).toBe('output');
    expect(second.pec_electoral_effective).not.toBe(true);
  });
});

// ------------------------------------------------------------------------------------------------ vote rules

describe('Constitutional votes: favours on two benches at most', () => {
  const rich = (p: Package = {}) => { const s = withPackage(fresh(), p); s.resources.IPI = 20; s.resources.PT = 20; s.resources.FC = 500; return s; };
  const three = { pm: 'favours', cp: 'favours', fff: 'favours' };

  it('a third bench asked for favours is not moved, not charged and not owed', () => {
    const state = rich();
    expect(admittedDeals(pec, three, state)).toEqual({ pm: 'favours', cp: 'favours' });
    expect(favoursLeft(pec, { pm: 'favours' }, state)).toBe(1);
    expect(favoursLeft(pec, three, state)).toBe(0);
    expect(dealsCost(pec, three, state)).toEqual({ IPI: 2 });
    expect(projectVote(state, pec, three).yes).toBe(projectVote(state, pec, { pm: 'favours', cp: 'favours' }).yes);
    const ipi = state.resources.IPI;
    resolveVote(state, pec, three);
    expect(state.resources.IPI).toBe(ipi - 2);
    expect(state.flags['bench_debt.pm']).toBe('deal');
    expect(state.flags['bench_debt.cp']).toBe('deal');
    expect(state.flags['bench_debt.fff']).toBeUndefined();
  });

  it('appeals are not favours: a third bench can still be asked in person', () => {
    const state = rich();
    const deals = { pm: 'favours', cp: 'favours', fff: 'appeal', nf: 'appeal', independents: 'swing' };
    expect(admittedDeals(pec, deals, state)).toEqual(deals);
    expect(dealsCost(pec, deals, state)).toEqual({ IPI: 2, PT: 3 });
  });

  it('the cap holds on every constitutional bill, and the OPP\'s small favour counts as one', () => {
    const settlement = content.bills.find(b => b.id === 'tekoku_federal_settlement')!;
    const state = rich();
    state.flags.lessa_floor_position = 'support';
    expect(admittedDeals(lessa, { pm: 'favours', nf: 'favours', fff: 'favours' }, state)).toEqual({ pm: 'favours', nf: 'favours' });
    expect(admittedDeals(settlement, { opp: 'small', pm: 'favours', fff: 'favours' }, state)).toEqual({ opp: 'small', pm: 'favours' });
  });

  it('an ordinary bill has no cap', () => {
    const tax = content.bills.find(b => b.id === 'tax_reform')!;
    const state = rich();
    expect(favoursLeft(tax, three, state)).toBe(Infinity);
    expect(admittedDeals(tax, three, state)).toEqual(three);
  });

  it('the harness reports a favour beyond the cap and votes without it', () => {
    const { game, warnings } = runRoute({
      ...tekokuRoute('equal', false, 'call'), until: 4.1,
      deals: { term_pec: { pm: 'favours', fff: 'favours', ca: 'favours' } },
    });
    expect(warnings.join('\n')).toMatch(/favours on term_pec are capped at two benches; voting without ca:favours/);
    expect(game.state.flags['bench_debt.ca']).toBeUndefined();
    expect(game.state.flags['vote.term_pec']).toMatch(/passed|failed/);
  });
});

describe('Constitutional package: the price of the Order and Progress Party', () => {
  it('is a real concession or a ministry later, never money', () => {
    const state = withPackage(fresh(), {});
    const menu = whipOptions(pec, 'opp', state);
    expect(menu.map(d => [d.id, d.label, d.cost])).toEqual([
      ['medium-ipi', 'A real concession', { IPI: 2 }],
      ['high', 'A ministry, later', {}],
    ]);
    for (const deal of menu) {
      expect(deal.cost.FC).toBeUndefined();
      expect(deal.increments ?? []).not.toContain('corruption');
    }
  });

  it('"a ministry, later" costs nothing now and is owed as a ministry', () => {
    const state = withPackage(fresh(), {});
    const before = { ...state.resources };
    const corruption = state.flags.corruption;
    resolveVote(state, pec, { opp: 'high' });
    expect(state.resources).toEqual(before);
    expect(state.flags['bench_debt.opp']).toBe('ministry');
    expect(state.flags['bench_debt.any']).toBe(true);
    expect(state.flags.corruption).toBe(corruption);
  });

  it('a lighter deal on the package does not erase a heavier debt from the ceiling vote', () => {
    const state = withPackage(fresh(), {});
    state.flags['bench_debt.cp'] = 'deal';
    state.flags['bench_debt.opp'] = 'ministry';
    state.resources.IPI = 5; state.resources.PT = 5;
    expect(resolveVote(state, pec, { cp: 'appeal', opp: 'medium-ipi', nf: 'favours' })).not.toBeNull();
    expect(state.flags['bench_debt.cp']).toBe('deal');
    expect(state.flags['bench_debt.opp']).toBe('ministry');
    expect(state.flags['bench_debt.nf']).toBe('deal');
  });

  it('on other bills the OPP keeps its four prices', () => {
    const tax = content.bills.find(b => b.id === 'tax_reform')!;
    expect(whipOptions(tax, 'opp', fresh()).map(d => d.id)).toEqual(['small', 'medium-ipi', 'medium-fc', 'high']);
  });
});

describe('Constitutional votes: each bench\'s opinion of Lara reaches its stance', () => {
  const position = (bill: Bill, party: string, opinion: number) => {
    const state = withPackage(fresh(), {});
    state.flags.lessa_floor_position = 'free';
    state.actors[party]!.loyalty = opinion;
    return projectVote(state, bill, {}).parties.find(p => p.party === party)!.position;
  };

  it.each(['pm', 'cp', 'nf', 'fff', 'ca', 'cv', 'opp'])('%s: 0.03 a point, capped at 0.15 either way', party => {
    const neutral = position(pec, party, 0);
    expect(position(pec, party, 2) - neutral).toBeCloseTo(0.06);
    expect(position(pec, party, -3) - neutral).toBeCloseTo(-0.09);
    expect(position(pec, party, 5) - neutral).toBeCloseTo(CONSTITUTIONAL.opinionCap);
    expect(position(pec, party, 10) - neutral).toBeCloseTo(CONSTITUTIONAL.opinionCap);
    expect(position(pec, party, -10) - neutral).toBeCloseTo(-CONSTITUTIONAL.opinionCap);
  });

  it('reaches the motion too, and no ordinary bill', () => {
    expect(position(lessa, 'nf', 4) - position(lessa, 'nf', 0)).toBeCloseTo(0.12);
    const tax = content.bills.find(b => b.id === 'tax_reform')!;
    expect(position(tax, 'nf', 10)).toBeCloseTo(position(tax, 'nf', 0));
  });
});

// ------------------------------------------------------------------------------------------------ commencement

/** Plays one scene on a prepared state, taking the first offered option that matches. */
function play(game: Game, id: string, prefer: RegExp): string[] {
  const runner = game.startScene(id);
  const offered: string[] = [];
  for (let step = 0; step < 2000; step++) {
    const item = runner.next();
    if (item.type === 'end') { expect(runner.warnings, id).toEqual([]); game.completeScene(id, item.nextScene); return offered; }
    if (item.type === 'choices') {
      const options = item.options.filter(option => option.affordable && !option.locked);
      offered.push(...options.map(option => option.choice.label));
      const chosen = options.find(option => prefer.test(option.choice.label)) ?? options[0]!;
      runner.choose(chosen.index);
    }
    if (item.type === 'ui' && item.action === 'vote') resolveVote(game.state, content.bills.find(b => b.id === item.arg)!, {});
  }
  throw new Error(`${id} did not finish`);
}

const seatsOf = (state: GameState) => Object.fromEntries(Object.values(state.actors).filter(a => a.kind === 'party').map(a => [a.id, a.seats ?? 0]));
const totalSeats = (state: GameState) => Object.values(seatsOf(state)).reduce((sum, seats) => sum + seats, 0);
const approvals = (state: GameState) => Object.fromEntries(Object.values(state.regions).map(r => [r.id, r.approval]));
const START_SEATS = { pm: 24, opp: 20, cp: 17, nf: 12, fff: 9, ca: 8, cv: 6, independents: 4 };
const GDP_SEATS = { pm: 21, opp: 21, cp: 19, nf: 12, fff: 7, ca: 11, cv: 4, independents: 5 };
const POPULATION_SEATS = { pm: 27, opp: 20, cp: 14, nf: 12, fff: 8, ca: 8, cv: 6, independents: 5 };

/** A package that has passed, one turn before it takes effect; `commence` moves to that turn. */
function passed(p: Package): GameState {
  const state = withPackage(fresh(), p);
  state.flags.pec_passed = true;
  state.flags.pec_due = state.turnIndex + 1;
  for (const region of Object.values(state.regions)) { region.approval = 50; region.stability = 50; }
  return state;
}
function commence(state: GameState): GameState {
  state.turnIndex++;
  advanceTermRecords(state);
  return state;
}
const moved = (after: Record<string, number>, before: Record<string, number>) =>
  Object.fromEntries(Object.keys(after).map(k => [k, Math.round((after[k]! - before[k]!) * 100) / 100] as const).filter(([, d]) => d !== 0));

describe('Commencement: the enacted seat schedule changes the Senate', () => {
  it('each schedule gives one hundred seats and each row of party changes sums to zero', () => {
    for (const [name, schedule] of Object.entries(SEAT_SCHEDULES)) {
      expect(Object.values(schedule.states).reduce((a, b) => a + b, 0), name).toBe(100);
      expect(Object.values(schedule.parties).reduce((a, b) => a + b, 0), name).toBe(0);
    }
    expect(SEAT_SCHEDULES.output.states).toEqual({ ibicui: 48, tapira: 20, tekoku: 19, mognagna: 9, ibira: 4 });
    expect(SEAT_SCHEDULES.population.states).toEqual({ ibicui: 35, mognagna: 25, tekoku: 18, tapira: 11, ibira: 11 });
    expect(seatsOf(fresh())).toEqual(START_SEATS);
  });

  it.each([
    ['output', GDP_SEATS],
    ['population', POPULATION_SEATS],
    ['equal', START_SEATS],
  ] as const)('a package by %s writes the value and moves the benches; the Senate stays at 100', (seats, expected) => {
    const state = commence(passed({ seats }));
    expect(state.flags['constitution.representation']).toBe(seats);
    expect(seatsOf(state)).toEqual(expected);
    expect(totalSeats(state)).toBe(100);
    // commencement happens once: later turns do not move the benches again
    state.turnIndex++; advanceTermRecords(state);
    expect(seatsOf(state)).toEqual(expected);
  });

  it('the motion writes output and the GDP seat changes', () => {
    const state = fresh();
    state.flags.lessa_motion_due = state.turnIndex + 1;
    commence(state);
    expect(state.flags['constitution.representation']).toBe('output');
    expect(seatsOf(state)).toEqual(GDP_SEATS);
    expect(totalSeats(state)).toBe(100);
  });

  it('a later package replaces the schedule in force instead of adding to it', () => {
    const state = fresh();
    state.flags.lessa_motion_due = state.turnIndex + 1;
    commence(state);
    Object.assign(state.flags, withPackage(state, { seats: 'population' }).flags, { pec_due: state.turnIndex + 1 });
    commence(state);
    expect(state.flags['constitution.representation']).toBe('population');
    expect(seatsOf(state)).toEqual(POPULATION_SEATS);
    expect(totalSeats(state)).toBe(100);
  });

  it('a package that files no seat clause leaves the schedule alone', () => {
    const state = passed({ finance: 'retention' });
    state.flags.pec_representation = 'independent';
    commence(state);
    expect(state.flags['constitution.representation']).toBeUndefined();
    expect(seatsOf(state)).toEqual(START_SEATS);
    expect(state.flags['constitution.finance']).toBe('retention');
  });

  it('the enacted Senate is the one later constitutional votes count', () => {
    const state = commence(passed({ seats: 'output' }));
    state.flags.lessa_floor_position = 'support';
    const rows = Object.fromEntries(projectVote(state, lessaReturn, {}).parties.map(p => [p.party, p.seats]));
    expect(rows).toEqual(GDP_SEATS);
  });
});

describe('Commencement: the regions answer', () => {
  const answer = (p: Package) => { const state = passed(p); const before = approvals(state); commence(state); return { state, approval: moved(approvals(state), before) }; };

  it('by population: Ibicuí and Mognagna gain, Tekoku, Tapira and Ibira lose', () => {
    expect(answer({ seats: 'population' }).approval).toEqual({ ibicui: 4, mognagna: 2, tekoku: -2, tapira: -4, ibira: -4 });
  });

  it('by GDP: Ibicuí gains, Mognagna loses, Ibira loses most and its stability with it', () => {
    const { state, approval } = answer({ seats: 'output' });
    expect(approval).toEqual({ ibicui: 4, mognagna: -4, ibira: -6 });
    expect(state.regions.ibira!.stability).toBe(48);
    expect(state.regions.tapira!.stability).toBe(50);
  });

  it('the current schedule confirmed: Tapira and Ibira a little up, Ibicuí a little down', () => {
    expect(answer({ seats: 'equal' }).approval).toEqual({ tapira: 2, ibira: 2, ibicui: -2 });
  });

  it('one vote per state: Tapira and Ibira a little up, Ibicuí down, in place of the confirmation', () => {
    const { state, approval } = answer({ seats: 'equal', count: true });
    expect(state.flags.pec_electoral_effective).toBe(true);
    expect(approval).toEqual({ tapira: 2, ibira: 2, ibicui: -4 });
  });

  it('state finance: retention pleases the states that pay, equalization costs Tekoku', () => {
    expect(answer({ seats: 'equal', finance: 'retention' }).approval).toEqual({ tapira: 3, ibira: 2, ibicui: -1, tekoku: 1 });
    expect(answer({ seats: 'equal', finance: 'equalization' }).approval).toEqual({ tapira: 2, ibira: 2, ibicui: -2, tekoku: -1 });
  });
});

describe('Enacted clauses: money follows the rules', () => {
  /** Conditions of Living change over the two chapters after commencement (three turns a chapter). */
  const drift = (p: Package, safeguard = false) => {
    const state = commence(passed(p));
    if (safeguard) state.flags.transfer_safeguard = true;
    const before = Object.fromEntries(Object.values(state.regions).map(r => [r.id, r.col]));
    const from = state.chapter;
    for (let chapter = from + 1; chapter <= from + 2; chapter++) {
      for (const turn of [1, 2, 3]) {
        state.chapter = chapter; state.turn = turn; state.turnIndex++;
        advanceTermRecords(state);
      }
    }
    return moved(Object.fromEntries(Object.values(state.regions).map(r => [r.id, r.col])), before);
  };

  it('a seat schedule without a safeguard: the states that lose weight lose a little every chapter', () => {
    expect(drift({ seats: 'output' })).toEqual({ mognagna: -1, ibira: -1 });
    expect(drift({ seats: 'population' })).toEqual({ tapira: -1, ibira: -1 });
    expect(drift({ seats: 'equal' })).toEqual({});
  });

  it('a transfer safeguard or equalization stops it', () => {
    expect(drift({ seats: 'output' }, true)).toEqual({});
    expect(drift({ seats: 'population' }, true)).toEqual({});
    // equalization: no drift, and the transfer states gain
    expect(drift({ seats: 'output', finance: 'equalization' })).toEqual({ mognagna: 1, ibira: 1 });
  });

  it('retention takes from the transfer states every chapter, on top of a schedule', () => {
    expect(drift({ seats: 'equal', finance: 'retention' })).toEqual({ mognagna: -1, ibira: -1 });
    expect(drift({ seats: 'output', finance: 'retention' })).toEqual({ mognagna: -2, ibira: -2 });
  });

  it('retention costs the Treasury 2.0 a turn and equalization 1.0', () => {
    const base = formulaFC(commence(passed({ seats: 'equal' })));
    expect(formulaFC(commence(passed({ seats: 'equal', finance: 'retention' }))) - base).toBeCloseTo(-2);
    expect(formulaFC(commence(passed({ seats: 'equal', finance: 'equalization' }))) - base).toBeCloseTo(-1);
  });
});

describe('Enacted clauses: the new alternatives have consumers', () => {
  it('presidential immunity halves what the public can see and costs the opinion of the Civic Alliance', () => {
    for (const immunity of ['president', 'both'] as const) {
      const state = passed({ immunity });
      const ca = state.actors.ca!.loyalty;
      commence(state);
      expect(state.flags['constitution.immunity']).toBe(immunity);
      expect(state.actors.ca!.loyalty).toBe(ca - 1);
      state.flags.avros_notice_public = true;
      expect(exposure(state)).toBe(0.25);
      state.flags.crisis_avros = true; state.flags.hearing_requested = true;
      expect(exposure(state)).toBe(0.5);
    }
    const plain = commence(passed({ immunity: 'senate' }));
    plain.flags.avros_notice_public = true;
    expect(exposure(plain)).toBe(0.5);
  });

  it('restricted veto: the tobacco levy cannot be returned', () => {
    const game = Game.newGame(content);
    game.state.flags['constitution.veto'] = 'restricted';
    game.state.flags.tobacco_draft_action = 'seek_support';
    for (const actor of Object.values(game.state.actors)) if (actor.kind === 'party') actor.seats = actor.id === 'pm' ? 100 : 0;
    const offered = play(game, 'institution-tobacco-vote', /submit the text|return the levy/i);
    expect(offered.join('\n')).not.toMatch(/return the levy/i);
    expect(game.state.flags.tobacco_signature).toBe('approved');
  });

  it('restricted decrees: no temporary water order, only the list for an ordinary allocation', () => {
    const game = Game.newGame(content);
    game.state.flags['constitution.emergency'] = 'restricted';
    game.state.resources.FC = 50;
    const offered = play(game, 'term-regional-water', /authorize the temporary|send the temporary|ordinary allocation/i);
    expect(offered.join('\n')).not.toMatch(/authorize the temporary|send the temporary/i);
    expect(game.state.flags.regional_water).toBe('held');
    expect(game.state.resources.FC).toBe(50);
    expect(game.state.flags['vote.mognagna_water_order']).toBeUndefined();
  });

  it('shared authority: the Mognagna route can be shared at half the state handover', () => {
    const game = Game.newGame(content);
    game.state.flags['constitution.authority'] = 'shared';
    game.state.resources.FC = 50;
    const offered = play(game, 'region-mognagna-route', /shared between the state/i);
    expect(offered.join('\n')).not.toMatch(/under the state water office/i);
    expect(game.state.flags.mognagna_route).toBe('shared');
    expect(game.state.resources.FC).toBe(46);
  });

  it('the merit clause is enacted under its own name', () => {
    expect(commence(passed({ service: 'merit' })).flags['constitution.service']).toBe('merit');
  });
});

// ------------------------------------------------------------------------------------------------ exits

/** Plays one scene and returns what was said (speaker: text) and what was offered. */
function listen(game: Game, id: string, prefer: RegExp): { heard: string; offered: string[] } {
  const runner = game.startScene(id);
  const heard: string[] = [];
  const offered: string[] = [];
  for (let step = 0; step < 2000; step++) {
    const item = runner.next();
    if (item.type === 'prose') heard.push(`${item.prose.speaker ? item.prose.speaker + ': ' : ''}${item.prose.text}`);
    if (item.type === 'end') { expect(runner.warnings, id).toEqual([]); game.completeScene(id, item.nextScene); return { heard: heard.join('\n'), offered }; }
    if (item.type === 'choices') {
      const options = item.options.filter(option => option.affordable && !option.locked);
      offered.push(...options.map(option => option.choice.label));
      runner.choose((options.find(option => prefer.test(option.choice.label)) ?? options[0]!).index);
    }
    if (item.type === 'ui' && item.action === 'vote') resolveVote(game.state, content.bills.find(b => b.id === item.arg)!, {});
  }
  throw new Error(`${id} did not finish`);
}

const impasse = content.crises.find(c => c.id === 'impasse')!;
const pressure = (change: (state: GameState) => void) => {
  const state = fresh();
  const before = crisisPressure(state, impasse);
  change(state);
  return Math.round((crisisPressure(state, impasse) - before) * 100) / 100;
};

describe('Exits: the impasse meter', () => {
  it('a failed status-quo text no longer avoids the crisis', () => {
    expect(pressure(s => { s.flags['vote.term_pec'] = 'failed'; s.flags.pec_representation = 'equal'; })).toBe(4);
    // on an ordinary route where the port terms were refused, a defeated equal-seats package now fires it
    const { game, played } = runRoute({ ...tekokuRoute('equal', false, 'call', { deal: 'refuse' }), until: 4.3 });
    expect(game.state.flags['vote.term_pec']).toBe('failed');
    expect(game.state.flags.crisis_impasse).toBe(true);
    expect(played).toContain('p3-crisis-impasse');
  });

  it('a held package adds less than a refusal, and stops counting once the text is voted', () => {
    expect(pressure(s => { s.flags.pec_deferred = true; })).toBe(2);
    expect(pressure(s => { s.flags.pec_deferred = true; s.flags['vote.term_pec'] = 'passed'; s.flags.pec_representation = 'independent'; })).toBe(0);
    expect(pressure(s => { s.flags['vote.term_lessa'] = 'failed'; })).toBe(5);
  });

  it('reads Ibicuí, not Tekoku or the National Front', () => {
    expect(pressure(s => { s.regions.tekoku!.approval -= 10; })).toBe(0);
    expect(pressure(s => { s.actors.nf!.loyalty -= 5; })).toBe(0);
    expect(pressure(s => { s.regions.ibicui!.approval -= 10; })).toBe(1.5);
    for (const term of impasse.terms) expect(term.expr).not.toMatch(/tekoku|\bnf\b/);
  });

  it('authority relieves it: state by 3, shared by half of that, from the day the package passes', () => {
    expect(pressure(s => { s.flags['constitution.authority'] = 'state'; })).toBe(-3);
    expect(pressure(s => { s.flags['constitution.authority'] = 'shared'; })).toBe(-1.5);
    expect(pressure(s => { s.flags.pec_passed = true; s.flags.pec_authority = 'shared'; })).toBe(-1.5);
  });
});

describe('Exits: the sitting', () => {
  const sitting = (prefer: RegExp) => {
    const game = Game.newGame(content);
    Object.assign(game.state.flags, withPackage(game.state, { finance: 'retention' }).flags);
    const result = listen(game, 'term-pec-vote', prefer);
    return { game, ...result };
  };

  it('"Hold the package for the next sitting" writes pec_deferred and takes no vote', () => {
    const { game, heard } = sitting(/hold the package/i);
    expect(game.state.flags.pec_deferred).toBe(true);
    expect(game.state.flags['vote.term_pec']).toBeUndefined();
    expect(game.state.flags.pec_withdrawn).toBeUndefined();
    expect(game.state.flags.pec_due).toBeUndefined();
    expect(heard).toMatch(/next constitutional sitting/i);
  });

  it('holding needs a text on the table: without one the option is hidden', () => {
    const game = Game.newGame(content);
    game.state.flags.pec_representation = 'independent';
    game.state.flags.lessa_met = true;
    expect(listen(game, 'term-pec-vote', /let the current rules stand/i).offered.join('\n')).not.toMatch(/hold the package/i);
  });
});

describe('Exits: the two faces of the backlash', () => {
  const crisis = (schedule: string) => {
    const game = Game.newGame(content);
    game.state.flags['constitution.representation'] = schedule;
    game.state.crisis.impasse = { meter: 9, fired: true, signalled: true };
    game.state.resources.FC = 50; game.state.resources.IPI = 5;
    return listen(game, 'p3-crisis-impasse', /hear the situation|compensate/i);
  };

  it('by GDP: the Popular Movement senators of Mognagna and Ibira, with the Faith and Family Front', () => {
    const { heard, offered } = crisis('output');
    expect(heard).toMatch(/senators from Mognagna and Ibira/);
    expect(heard).toMatch(/Faith and Family Front/);
    expect(heard).not.toMatch(/Trembolo/);
    expect(offered.join('\n')).toMatch(/talk to avros/i);
  });

  it('by population: the Tapira senators of Vando Trembolo, with the Ibira senators', () => {
    const { heard, offered } = crisis('population');
    expect(heard).toMatch(/Vando Trembolo's Tapira senators/);
    expect(heard).toMatch(/Ibira's senators are with them/);
    expect(heard).not.toMatch(/Porper|Faith and Family/);
    expect(offered.join('\n')).toMatch(/ask trembolo what tapira wants/i);
    expect(offered.join('\n')).not.toMatch(/avros/i);
  });

  it('with no schedule in force the obstruction is the bloc of Ibicuí, and the Front is not in it', () => {
    const game = Game.newGame(content);
    game.state.crisis.impasse = { meter: 9, fired: true, signalled: true };
    const { heard } = listen(game, 'p3-crisis-impasse', /hear the situation|wait them out/i);
    expect(heard).toMatch(/Ibicuí's senators, the Civic Alliance and the Capital Party's urban wing/);
    expect(heard).not.toMatch(/Tekoku deputies/);
  });
});

describe('Exits: the vote screen of the package', () => {
  it('lists the filed clauses, one line each', () => {
    const state = withPackage(fresh(), { seats: 'population', finance: 'equalization', service: 'merit' });
    expect(filedClauses(state, pec).map(c => c.alternative.label)).toEqual([
      'Senate seats by population: Ibicuí 35, Mognagna 25, Tekoku 18, Tapira 11, Ibira 11',
      'State finance: equalization payments protected',
      'Senior offices: filled by competitive selection',
    ]);
    for (const area of pec.clauses) for (const alternative of area.alternatives) expect(alternative.label, `${area.id}.${alternative.id}`).not.toMatch(/\n/);
  });

  it('"Back to the draft" is offered once in the term, on the package only', () => {
    const state = withPackage(fresh(), {});
    expect(canReturnToDraft(state, lessa)).toBe(false);
    expect(returnToDraft(state, lessa)).toBe(false);
    expect(canReturnToDraft(state, pec)).toBe(true);
    const resources = { ...state.resources };
    expect(returnToDraft(state, pec)).toBe(true);
    expect(state.flags['vote.term_pec']).toBeUndefined();
    expect(state.resources).toEqual(resources);
    expect(canReturnToDraft(state, pec)).toBe(false);
    expect(returnToDraft(state, pec)).toBe(false);
  });

  it('going back reopens the drafting table and the sitting in the same turn, and the second call is a vote', () => {
    const base = tekokuRoute('equal', false, 'call');
    const { game, steps } = runRoute({ ...base, until: 4.1, redraft: true });
    const order = steps.filter(step => step.at === '4.1' && /^term-pec-/.test(step.scene)).map(step => step.scene);
    expect(order).toEqual(['term-pec-draft', 'term-pec-vote', 'term-pec-draft', 'term-pec-vote']);
    expect(game.state.flags.pec_draft_returned).toBe(true);
    expect(game.state.flags.pec_redraft).toBeUndefined();
    expect(game.state.flags['vote.term_pec']).toMatch(/passed|failed/);
  });
});
