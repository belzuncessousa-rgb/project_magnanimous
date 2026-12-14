import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { fixture, play as playScene } from './play';
import { tekokuRoute } from './builders';
import {
  cheapest, draftPicks, measure, OUTCOMES, packagesOf, pec, stateAt, withPackage, type Outcome, type OutcomeSummary, type Package,
} from './pec-space';
import type { GameState } from '../../src/core/types';
import type { Bill } from '../../src/content/schema';
import { Game } from '../../src/game/game';
import {
  admittedDeals, canReturnToDraft, CONSTITUTIONAL, dealsCost, favoursLeft, filedClauses, immovableParties, projectVote, redLines, resolveVote, returnToDraft, whipOptions,
} from '../../src/game/politics';
import { advanceTermRecords, SEAT_SCHEDULES, STANDING_SHARE } from '../../src/game/term';
import { exposure } from '../../src/game/election';
import { formulaFC, simulateTurn } from '../../src/core/turn';
import { federalCol } from '../../src/core/fiscal';
import { crisisPressure } from '../../src/core/crisis';

// Permanent checks for the constitutional package (docs/story/arcs/mechanics-pec.md, "Review of merged proposal,
// draft 1", as adopted by _MERGED-PROPOSAL.md section A), in the order the rules were built.

const fresh = () => Game.newGame(content).state;

describe('Constitutional package: the clause table', () => {
  it('has the nine areas, each opening with the current rule', () => {
    expect(pec.clauses.map(a => a.id)).toEqual(['seats', 'count', 'authority', 'finance', 'veto', 'decrees', 'immunity', 'religion', 'service']);
    expect(Object.fromEntries(pec.clauses.map(a => [a.id, a.alternatives.map(x => x.id)]))).toEqual({
      seats: ['equal', 'output', 'population'],
      count: ['current', 'equal_states'],
      authority: ['federal', 'shared', 'state'],
      finance: ['current', 'retention', 'equalization'],
      veto: ['current', 'line_item', 'restricted'],
      decrees: ['current', 'review', 'restricted'],
      immunity: ['current', 'senators', 'president', 'both'],
      religion: ['current', 'communion', 'tabernacle', 'secular'],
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
      veto: 'pec_veto', decrees: 'pec_emergency', immunity: 'pec_immunity', religion: 'pec_religion', service: 'pec_service',
    });
  });

  it('an empty draft and a draft that keeps every current rule move nobody', () => {
    const state = fresh();
    const none = projectVote(state, pec, {});
    expect(filedClauses(state, pec)).toHaveLength(0);
    expect(filedClauses(state, pec, true)).toHaveLength(9);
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
  ['state Communion', { religion: 'communion' }, 'ca', 'an official church'],
  ['state Communion', { religion: 'communion' }, 'fff', 'privilege for the Communion'],
  ['state Tabernacle', { religion: 'tabernacle' }, 'ca', 'an official church'],
  ['secular guarantee', { religion: 'secular' }, 'fff', 'excluding church lessons from the school day'],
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
      'religion.communion:ca', 'religion.communion:fff', 'religion.secular:fff', 'religion.tabernacle:ca',
      'seats.output:cv', 'seats.output:opp', 'seats.population:nf', 'seats.population:opp',
    ]);
  });

  it.each(RED_LINES)('%s: no deal moves the bench (%j, %s: "%s")', (_name, pkg, party, reason) => {
    const state = withPackage(fresh(), pkg);
    // rich enough to pay for anything: the line still holds at the opinion the bench starts with. (Until 3 December
    // 2026 this also set the bench's opinion to +10. A red line is a price since then, and a bench that thinks that
    // well of her pays it: tests/routes/benches-rooms.test.ts.)
    state.resources.IPI = 20; state.resources.PT = 20; state.resources.FC = 500;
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
      // at the opinion the route gave the bench: money and favours do not buy the line (opinion can, since the
      // agreeability rules of 3 December 2026)
      s.resources.IPI = 20; s.resources.PT = 20; s.resources.FC = 500;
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
  // The day a clause takes effect the states answer (`approval`, a shock that fades). A clause that changes
  // something also stands: half of the same figures is held on the approval rest value for as long as it is in force
  // (`rest`). The equal schedule confirmed changes nothing that stands.
  const rests = (state: GameState) => Object.fromEntries(Object.values(state.regions).map(r => [r.id, r.base.approval]));
  const half = (figures: Record<string, number>) => Object.fromEntries(Object.entries(figures).map(([k, v]) => [k, v * STANDING_SHARE]));
  const answer = (p: Package) => {
    const state = passed(p); const before = approvals(state), restBefore = rests(state), order = state.regions.ibira!.base.stability;
    commence(state);
    return { state, approval: moved(approvals(state), before), rest: moved(rests(state), restBefore), order: state.regions.ibira!.base.stability - order };
  };

  it('by population: Ibicuí and Mognagna gain, Tekoku, Tapira and Ibira lose', () => {
    const { approval, rest } = answer({ seats: 'population' });
    expect(approval).toEqual({ ibicui: 4, mognagna: 2, tekoku: -2, tapira: -4, ibira: -4 });
    expect(rest).toEqual(half({ ibicui: 4, mognagna: 2, tekoku: -2, tapira: -4, ibira: -4 }));
  });

  it('by GDP: Ibicuí gains, Mognagna loses, Ibira loses most and its stability with it', () => {
    const { state, approval, rest, order } = answer({ seats: 'output' });
    expect(approval).toEqual({ ibicui: 4, mognagna: -4, ibira: -6 });
    expect(rest).toEqual(half({ ibicui: 4, mognagna: -4, ibira: -6 }));
    expect(state.regions.ibira!.stability).toBe(48);
    expect(state.regions.tapira!.stability).toBe(50);
    // and Ibira's order rests lower while the schedule stands
    expect(order).toBe(-2 * STANDING_SHARE);
  });

  it('the current schedule confirmed: Tapira and Ibira a little up, Ibicuí a little down, on the day only', () => {
    const { approval, rest } = answer({ seats: 'equal' });
    expect(approval).toEqual({ tapira: 2, ibira: 2, ibicui: -2 });
    expect(rest).toEqual({});
  });

  it('one vote per state: Tapira and Ibira a little up, Ibicuí down, in place of the confirmation', () => {
    const { state, approval, rest } = answer({ seats: 'equal', count: true });
    expect(state.flags.pec_electoral_effective).toBe(true);
    expect(approval).toEqual({ tapira: 2, ibira: 2, ibicui: -4 });
    expect(rest).toEqual(half({ tapira: 2, ibira: 2, ibicui: -4 }));
  });

  it('state finance: retention pleases the states that pay, equalization costs Tekoku', () => {
    const retention = answer({ seats: 'equal', finance: 'retention' }), equalization = answer({ seats: 'equal', finance: 'equalization' });
    expect(retention.approval).toEqual({ tapira: 3, ibira: 2, ibicui: -1, tekoku: 1 });
    expect(equalization.approval).toEqual({ tapira: 2, ibira: 2, ibicui: -2, tekoku: -1 });
    expect(retention.rest).toEqual(half({ tapira: 1, ibicui: 1, tekoku: 1 }));
    expect(equalization.rest).toEqual(half({ tekoku: -1 }));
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
    // equalization: no drift from the schedule. What the transfer states gain is no longer an amount per chapter: it
    // is the protected payments themselves, shared by how far each state stands below the national output per person
    // (economy pass, December 2026; core/fiscal.ts federalCol, read by the living-conditions formula every turn)
    expect(drift({ seats: 'output', finance: 'equalization' })).toEqual({});
    const state = commence(passed({ seats: 'output', finance: 'equalization' }));
    expect(federalCol(state, state.regions.mognagna!)).toBeGreaterThan(1.5);
    expect(federalCol(state, state.regions.ibira!)).toBeGreaterThan(1.5);
    for (const rich of ['tapira', 'ibicui', 'tekoku']) expect(federalCol(state, state.regions[rich]!)).toBe(0);
  });

  it('retention moves public money from the poorer states to the richer ones, beside a schedule', () => {
    // economy pass, December 2026: no amount per chapter. Each state keeps a share of the tax it yields and loses its
    // per-head part of what the Union no longer shares out (core/fiscal.ts federalCol); the schedule's own drift stays
    expect(drift({ seats: 'equal', finance: 'retention' })).toEqual({});
    expect(drift({ seats: 'output', finance: 'retention' })).toEqual({ mognagna: -1, ibira: -1 });
    const state = commence(passed({ seats: 'equal', finance: 'retention' }));
    const col = (id: string) => federalCol(state, state.regions[id]!);
    expect(col('tapira')).toBeGreaterThan(1);
    expect(col('ibicui')).toBeGreaterThan(0.3);
    expect(col('mognagna')).toBeLessThan(-0.6);
    expect(col('ibira')).toBeLessThan(-0.6);
    // nothing is created: weighted by population the gains and the losses cancel
    const net = Object.values(state.regions).reduce((sum, r) => sum + federalCol(state, r) * r.population, 0);
    expect(net).toBeCloseTo(0, 6);
    // and the living-conditions formula reads it at the next turn end: against the same package without the clause
    const plain = commence(passed({ seats: 'equal' }));
    const loss = col('ibira');
    simulateTurn(state); simulateTurn(plain);
    // (retention also pleases the states that pay at commencement, so the two runs differ by a little more than the money)
    expect(state.regions.ibira!.col - plain.regions.ibira!.col).toBeLessThan(-0.6);
    expect(state.regions.ibira!.col - plain.regions.ibira!.col).toBeGreaterThan(loss - 0.3);
  });

  it('retention costs the Treasury about 2.0 a turn and equalization about 1.0, as shares of the domestic tax', () => {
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

// ------------------------------------------------------------------------------------------------ the negotiation, played

const call = tekokuRoute('equal', false, 'call');
/** The state the vote screen reads at the 4.1 sitting, with the Alliance's clause promised at 3.3 or not. */
const sitting = {
  plain: stateAt('term-pec-vote', { ...call, until: 4.1, picks: { ...call.picks, ...draftPicks({}) } }),
  merit: stateAt('term-pec-vote', { ...call, until: 4.1, picks: { ...call.picks, ...draftPicks({ service: 'merit' }) } }),
};
const sittingFor = (pkg: Package) => (pkg.service ? sitting.merit : sitting.plain);
const space = Object.fromEntries(OUTCOMES.map(outcome => [outcome, measure(sitting.plain, outcome, sittingFor)])) as Record<Outcome, OutcomeSummary>;

/** Plays a package through the real scenes to the end of the 4.1 turn. */
function sit(pkg: Package, deals: Record<string, string>) {
  return runRoute({ ...call, until: 4.1, picks: { ...call.picks, ...draftPicks(pkg) }, deals: { term_pec: deals } });
}

describe('The package space, measured on an ordinary route at the 4.1 sitting', () => {
  it('prints the summary table; every outcome is reachable, equal seats is the cheapest, no seat change is free', () => {
    const name = { equal: 'equal seats', output: 'seats by GDP', population: 'seats by population', count: 'one vote per state' };
    const lines = ['| Outcome | packages | pass with no deal | passable with what Lara holds | cheapest | ceiling |', '|---|---|---|---|---|---|'];
    for (const outcome of OUTCOMES) {
      const m = space[outcome];
      const c = m.cheapest;
      const filed = c ? Object.entries(c.pkg).filter(([key, value]) => value && key !== 'seats' && key !== 'count').map(([key, value]) => `${key} ${value}`).join(', ') || 'no other clause' : '';
      const price = c ? (c.carried.cost === 0 ? 'free' : `${c.carried.price.IPI ?? 0} IPI, ${c.carried.price.PT ?? 0} PT (${Object.entries(c.carried.deals).map(([party, deal]) => `${party} ${deal}`).join(', ')})`) : '';
      lines.push(`| ${name[outcome]} | ${m.packages} | ${m.free} | ${m.passable} | ${c ? `${price}: ${filed}` : 'none'} | ${m.ceiling} |`);
    }
    console.log(`resources at the sitting: IPI ${sitting.plain.resources.IPI}, PT ${sitting.plain.resources.PT}\n` + lines.join('\n'));
    for (const outcome of OUTCOMES) {
      expect(space[outcome].packages, outcome).toBe(2592);
      expect(space[outcome].passable, outcome).toBeGreaterThan(0);
      expect(space[outcome].passable, outcome).toBeLessThanOrEqual(2592);
      expect(space[outcome].ceiling, outcome).toBeGreaterThanOrEqual(60);
    }
    // no outcome is free for a seat change, nor for the count
    for (const outcome of ['output', 'population', 'count'] as const) {
      expect(space[outcome].free, outcome).toBe(0);
      expect(space[outcome].cheapest!.carried.cost, outcome).toBeGreaterThan(0);
      // and none is so easy that every text passes
      expect(space[outcome].passable, outcome).toBeLessThan(space.equal.passable);
    }
    // equal seats is the cheapest outcome
    expect(space.equal.free).toBeGreaterThan(0);
    for (const outcome of ['output', 'population', 'count'] as const) {
      expect(space.equal.cheapest!.carried.cost).toBeLessThan(space[outcome].cheapest!.carried.cost);
    }
    // but equal seats is not automatic either: some equal-seats texts need a deal
    expect(space.equal.free).toBeLessThan(space.equal.packages);
  });

  it.each(['equal', 'output', 'population'] as const)('%s: the cheapest text passes through the real scenes with its deals', outcome => {
    const { pkg, carried } = space[outcome].cheapest!;
    const { game, warnings } = sit(pkg, carried.deals);
    expect(warnings.filter(w => /term-pec/.test(w))).toEqual([]);
    const flags = game.state.flags;
    expect(flags.pec_representation).toBe(pkg.seats);
    expect(flags['vote.term_pec']).toBe('passed');
    expect(Number(flags['vote.term_pec.margin']) + 50).toBe(carried.yes);
    // commencement at the start of the next turn
    expect(flags['constitution.representation']).toBe(pkg.seats);
    expect(totalSeats(game.state)).toBe(100);
    for (const party of Object.keys(carried.deals)) expect(flags['bench_debt.' + party], party).toBeDefined();
  });

  it.each(['output', 'population'] as const)('%s: the same text fails by another route (no deals, or the wrong bench)', outcome => {
    const { pkg, carried } = space[outcome].cheapest!;
    const bare = sit(pkg, {}).game.state.flags;
    expect(bare['vote.term_pec']).toBe('failed');
    expect(bare['constitution.representation']).toBeUndefined();
    expect(bare.pec_passed).toBeUndefined();
    // asking the benches the text's own red lines fix in place buys nothing
    const fixed = Object.fromEntries(immovableParties(withPackage(sitting.plain, pkg), pec).map(party => [party, 'favours']));
    const wasted = sit(pkg, fixed);
    expect(wasted.game.state.flags['vote.term_pec']).toBe('failed');
    expect(wasted.warnings.join('\n')).toMatch(/no deal 'favours' for opp on term_pec/);
    expect(Object.keys(carried.deals).length).toBeGreaterThan(0);
  });

  it('equal seats: an easy text passes with no deal, and a loaded one fails without them', () => {
    const easy = packagesOf('equal').find(pkg => cheapest(withPackage(sittingFor(pkg), pkg))?.cost === 0)!;
    expect(sit(easy, {}).game.state.flags['vote.term_pec']).toBe('passed');
    const loaded = packagesOf('equal').find(pkg => (cheapest(withPackage(sittingFor(pkg), pkg))?.cost ?? 0) > 0)!;
    const carried = cheapest(withPackage(sittingFor(loaded), loaded))!;
    expect(sit(loaded, {}).game.state.flags['vote.term_pec']).toBe('failed');
    expect(sit(loaded, carried.deals).game.state.flags['vote.term_pec']).toBe('passed');
  });

  it('one vote per state is not on the drafting table at 4.1', () => {
    const game = Game.newGame(content);
    game.state.flags.crisis_impasse = true;
    game.state.flags.ca_terms = 'merit';
    const { offered } = listen(game, 'term-pec-draft', /keep the current distribution|file this draft/i);
    expect(offered.join('\n')).not.toMatch(/presidential vote|vote for each state|equal state votes/i);
    expect(game.state.flags.pec_electoral_proposed).toBeUndefined();
    expect(offered.join('\n')).toMatch(/selection rule/i);
  });

  it('every area of the drafting table can be set back to the current rule', () => {
    const game = Game.newGame(content);
    Object.assign(game.state.flags, withPackage(game.state, { authority: 'state', finance: 'retention', veto: 'line_item', decrees: 'review', immunity: 'senate', service: 'merit' }).flags, { ca_terms: 'merit' });
    expect(filedClauses(game.state, pec)).toHaveLength(6);
    const runner = game.startScene('term-pec-draft');
    const areas = [/take up local powers/i, /take up state finance/i, /take up the veto/i, /take up temporary orders/i, /take up immunity/i, /take up the alliance's selection rule/i];
    let hubs = 0;
    for (let step = 0; step < 500; step++) {
      const item = runner.next();
      if (item.type === 'end') break;
      if (item.type !== 'choices') continue;
      const labels = item.options.map(option => option.choice.label);
      // locked options are hidden, never greyed
      expect(item.options.every(option => !option.locked), labels.join(' | ')).toBe(true);
      const pick = (re: RegExp) => runner.choose(item.options.find(option => re.test(option.choice.label))!.index);
      if (labels.some(label => /keep the current distribution/i.test(label))) pick(/keep the current distribution/i);
      else if (labels.some(label => /keep the current rule/i.test(label))) { hubs++; pick(/keep the current rule/i); }
      else if (areas.length) pick(areas.shift()!);
      else pick(/file this draft/i);
    }
    expect(hubs).toBe(6);
    expect(filedClauses(game.state, pec)).toHaveLength(0);
    expect(game.state.flags.pec_ready).toBe(true);
  });
});

// ------------------------------------------------------------------------------------------------ the second reading

/** A status-quo text defeated at 4.1 on a route that refused the port terms: the impasse fires and is waited out. */
const afterImpasse: Route = (() => {
  const base = tekokuRoute('equal', false, 'call', { deal: 'refuse' });
  return { ...base, picks: { ...base.picks, 'party-ca-terms': [/selection rule goes in/i], 'p3-crisis-impasse': [/hear the situation/i, /wait them out/i] } };
})();
const COUNT_TEXT = [/open the government's text/i, /consider one presidential vote/i, /include one presidential vote/i,
  /take up the alliance's selection rule/i, /include the selection rule/i, /take up local powers/i, /let states administer/i, /call the vote on this text/i];

describe('The second reading (5.2, hosted in term-lessa-return)', () => {
  it('one vote per state after the impasse: passes by an affordable route, fails by another, and changes the count', () => {
    const picks = { ...afterImpasse.picks, 'term-lessa-return': COUNT_TEXT };
    const open = stateAt('term-lessa-return', { ...afterImpasse, until: 5.2, picks: { ...afterImpasse.picks } });
    expect(open.flags.crisis_impasse).toBe(true);
    expect(open.chapter + open.turn / 10).toBe(5.2);
    const filed = withPackage(open, { seats: 'equal', count: true, authority: 'state', service: 'merit' });
    for (const key of ['pec_veto', 'pec_emergency', 'pec_immunity', 'pec_finance']) if (open.flags[key] !== undefined) filed.flags[key] = open.flags[key]!;
    const carried = cheapest(filed);
    expect(carried, 'no affordable route to one vote per state at 5.2').not.toBeNull();
    expect(carried!.cost).toBeGreaterThan(0);
    console.log(`one vote per state at the second reading: ${carried!.yes} yes with ${JSON.stringify(carried!.deals)} (IPI ${carried!.price.IPI}, PT ${carried!.price.PT}); Lara holds IPI ${open.resources.IPI}, PT ${open.resources.PT}`);

    // the deals are struck at the second reading only: a bench bought at the failed sitting of 4.1 would be owed
    // here and ask more (Livia's rule), and the cheapest set was measured on a state that owes nothing from 4.1
    const won = runRoute({ ...afterImpasse, until: 5.3, picks: { ...picks, 'term-lessa-return': [...COUNT_TEXT] }, deals: { term_pec: carried!.deals }, dealsFrom: 5.2, hear: /Lucas Belzens|Vando Trembolo|Livia Harvan: (Tekoku is Solano|One vote for each state)/ });
    const flags = won.game.state.flags;
    expect(flags['vote.term_pec']).toBe('passed');
    expect(Number(flags['vote.term_pec.margin']) + 50).toBe(carried!.yes);
    expect(flags.pec_passed).toBe(true);
    expect(flags.pec_electoral_effective).toBe(true);
    expect(flags['constitution.representation']).toBe('equal');
    expect(flags['constitution.service']).toBe('merit');
    expect(flags.lessa_second_sitting_closed).toBe('voted');
    // Livia's read comes first, then the Capital Party in person, Lucas with his red line
    const heard = won.steps.find(step => step.scene === 'term-lessa-return')!.heard.join('\n');
    expect(heard).toMatch(/Livia Harvan: One vote for each state/);
    expect(heard).toMatch(/Livia Harvan: Tekoku is Solano/);
    expect(heard).toMatch(/Lucas Belzens: .*can’t get my party to agree to one vote per state/);
    expect(heard).toMatch(/Vando Trembolo/);

    const lost = runRoute({ ...afterImpasse, until: 5.3, picks: { ...picks, 'term-lessa-return': [...COUNT_TEXT] } }).game.state.flags;
    expect(lost['vote.term_pec']).toBe('failed');
    expect(lost.pec_passed).toBeUndefined();
    expect(lost.pec_electoral_effective).not.toBe(true);
  });

  it('the red lines on the count hold at the second reading', () => {
    const open = stateAt('term-lessa-return', { ...afterImpasse, until: 5.2 });
    const filed = withPackage(open, { seats: 'equal', count: true, service: 'merit' });
    filed.resources.IPI = 20; filed.resources.PT = 20;
    redLineHolds(pec, filed, 'opp', 'the presidential count');
    redLineHolds(pec, filed, 'cp', 'one vote per state');
    // the Civic Alliance objects strongly but is not fixed: it can be asked
    expect(whipOptions(pec, 'ca', filed).length).toBeGreaterThan(0);
  });

  it('deferral leads to the second reading, where the held text can pass and take effect', () => {
    const base = tekokuRoute('equal', true, 'call');
    const held: Route = { ...base, picks: { ...base.picks, 'term-pec-vote': [/hold the package/i] } };
    const open = stateAt('term-lessa-return', { ...held, until: 5.2 });
    expect(open.flags.pec_deferred).toBe(true);
    expect(open.flags['vote.term_pec']).toBeUndefined();
    const carried = cheapest(withPackage(open, { seats: 'equal', authority: 'state' }));
    expect(carried).not.toBeNull();

    const { game, played, steps } = runRoute({ ...held, until: 5.3, picks: { ...held.picks, 'term-lessa-return': [/open the government's text/i, /call the vote on this text/i] }, deals: { term_pec: carried!.deals } });
    expect(played).toContain('term-lessa-return');
    expect(steps.find(step => step.scene === 'term-lessa-return')!.at).toBe('5.2');
    const flags = game.state.flags;
    expect(flags['vote.term_pec']).toBe('passed');
    expect(flags.pec_passed).toBe(true);
    expect(flags['constitution.authority']).toBe('state');
    expect(flags['constitution.representation']).toBe('equal');
    // without the crisis, one vote per state is not on the paper
    expect(open.flags.crisis_impasse).toBeUndefined();
    const table = Game.fromState(content, JSON.parse(JSON.stringify(open))).startScene('term-lessa-return');
    const labels: string[][] = [];
    for (let step = 0; step < 50 && labels.length < 2; step++) {
      const item = table.next();
      if (item.type !== 'choices') continue;
      labels.push(item.options.map(option => option.choice.label));
      if (labels.length === 1) table.choose(item.options.find(option => /open the government's text/i.test(option.choice.label))!.index);
    }
    expect(labels[1]!.join('\n')).toMatch(/call the vote on this text/i);
    expect(labels[1]!.join('\n')).not.toMatch(/presidential vote/i);
  });

  it('is not offered once a package has passed, and a route that never reopened the question does not see it', () => {
    const passedAt41 = runRoute({ ...tekokuRoute('equal', true, 'call'), until: 5.3 });
    expect(passedAt41.game.state.flags.pec_passed).toBe(true);
    expect(passedAt41.played).not.toContain('term-lessa-return');
    expect(passedAt41.missed).not.toContain('term-lessa-return');
  });

  it('the file can be left closed: the sitting lapses and nothing takes effect', () => {
    const { game, played } = runRoute({ ...afterImpasse, until: 5.3, picks: { ...afterImpasse.picks, 'term-lessa-return': [/leave the file closed/i] } });
    expect(played).toContain('term-lessa-return');
    expect(game.state.flags.pec_second_lapsed).toBe(true);
    expect(game.state.flags.lessa_second_sitting_closed).toBe('lapsed');
    expect(game.state.flags.pec_passed).toBeUndefined();
  });

  it('"Back to the draft" at the second reading replays the sitting once', () => {
    // the one return of the term is still unused when no package went to the floor at 4.1 (the text was held)
    const base = tekokuRoute('equal', true, 'call');
    const { game, steps } = runRoute({ ...base, until: 5.2, redraft: true, picks: { ...base.picks, 'term-pec-vote': [/hold the package/i], 'term-lessa-return': [/open the government's text/i, /call the vote on this text/i, /open the government's text/i, /call the vote on this text/i] } });
    expect(steps.filter(step => step.scene === 'term-lessa-return')).toHaveLength(2);
    expect(game.state.flags.pec_draft_returned).toBe(true);
    expect(game.state.flags.lessa_second_sitting_closed).toBe('voted');
  });
});

// ------------------------------------------------------------------------------------------------ scenes and calendar

describe('Scenes of the constitutional package', () => {
  const slot = (id: string) => content.chapters.flatMap(c => c.turns.filter(t => t.scenes.includes(id)).map(t => `${c.id}.${t.turn}`));

  it('the new scenes are in the calendar at their slots, and nothing in the content warns', () => {
    expect(slot('party-ca-terms')).toEqual(['3.3']);
    // commencement is no longer a stop of its own: it closes the sitting that passed the text (review round 2)
    expect(content.scenes.some(s => s.id === 'term-constitution-commencement')).toBe(false);
    expect(slot('term-lessa-return')).toEqual(['5.2']);
    expect(content.warnings).toEqual([]);
  });

  it("party-ca-terms plays once on every route while the Alliance holds seats, and writes the Alliance's price", () => {
    const { game, played, steps } = runRoute({ until: 3.3, hear: /donations to churches/ });
    expect(played.filter(id => id === 'party-ca-terms')).toHaveLength(1);
    expect(game.state.flags.ca_terms).toBe('none');
    expect(steps.find(step => step.scene === 'party-ca-terms')!.heard.join('\n')).toMatch(/proposal to the Senate on large donations to churches.*sitting of its own/);
    const required = Game.newGame(content);
    expect(required.isRequired(required.scene('party-ca-terms')!)).toBe(true);
    // without Alliance senators the scene has nobody to send
    const none = runRoute({ until: 3.3, setup: g => { g.state.actors.ca!.seats = 0; } });
    expect(none.played).not.toContain('party-ca-terms');
    expect(none.missed).not.toContain('party-ca-terms');
  });

  it.each([
    [/selection rule goes in/i, 'merit'], [/education commitment/i, 'education'], [/makes no promise today/i, 'none'],
  ] as const)('the three answers to the Alliance (%s)', (pick, value) => {
    const game = Game.newGame(content);
    game.state.resources.IPI = 2;
    listen(game, 'party-ca-terms', pick);
    expect(game.state.flags.ca_terms).toBe(value);
  });

  it('the bench round: the Capital Party sits in person and Lara\'s answer to Lucas becomes his charge', () => {
    for (const [pick, charge, popularity] of [[/retention goes in/i, 'none', -1], [/cannot give up those receipts/i, 'taxes', 1], [/won't redraw the senate/i, 'seats', 1], [/presidential count may have to change/i, 'count', 1]] as const) {
      const game = Game.newGame(content);
      game.state.flags.reform_stance = 1;
      const runner = game.startScene('p2-reform-push');
      const heard: string[] = [];
      for (let step = 0; step < 500; step++) {
        const item = runner.next();
        if (item.type === 'prose') heard.push(`${item.prose.speaker ?? ''}: ${item.prose.text}`);
        if (item.type === 'end') break;
        if (item.type !== 'choices') continue;
        const options = item.options;
        const chosen = options.find(option => pick.test(option.choice.label)) ?? options.find(option => /the government opposes it/i.test(option.choice.label)) ?? options[0]!;
        runner.choose(chosen.index);
      }
      const text = heard.join('\n');
      expect(game.state.flags['rival.lucas.charge']).toBe(charge);
      // the Capital Party's capacity rests four points higher or lower for each point of the old popularity
      expect(game.state.actors.cp!.base.capacity - 50).toBe(4 * (popularity ?? 0));
      // the split of the Capital Party, in their own mouths
      expect(text).toMatch(/Lucas Belzens: .*By population Ibicuí gains fifteen/);
      expect(text).toMatch(/Vando Trembolo: .*By population I do not/);
      expect(text).toMatch(/Lucas Belzens: .*I will not sign that/);
      expect(text).toMatch(/Vando Trembolo: .*states keep more of what they raise/);
      // Mertens carries the Front's red line in its own words; Livia names Trembolo of Tapira
      expect(text).toMatch(/The Front will not sign a text that puts Tekoku behind Mognagna/);
      expect(text).toMatch(/Governor Trembolo of Tapira/);
      // the 1.2 reply stays where it was written, and the 4.1 position reads it
      expect(game.state.flags.reform_stance).toBe(1);
      expect(game.state.flags.reform_position).toBe(3);
      expect(text).toContain('puts it back in her case');
    }
    const scene = Game.newGame(content).scene('p2-reform-push')!;
    expect(scene.meta.portraits).toEqual(expect.arrayContaining(['belzens', 'vando']));
    expect(Game.newGame(content).scene('term-lessa-return')!.meta.portraits).toEqual(expect.arrayContaining(['belzens', 'vando']));
  });

  /** Play a sitting with the vote's result fixed, so the lines after it can be heard. */
  const sitting = (id: string, flags: Record<string, unknown>, result: 'passed' | 'failed', picks: RegExp[]) => {
    const game = Game.newGame(content);
    Object.assign(game.state.flags, flags);
    game.state.resources.IPI = 2;
    const runner = game.startScene(id);
    const heard: string[] = [];
    for (let step = 0; step < 500; step++) {
      const item = runner.next();
      if (item.type === 'prose') heard.push(`${item.prose.speaker ? item.prose.speaker + ': ' : ''}${item.prose.text}`);
      if (item.type === 'end') { expect(runner.warnings, id).toEqual([]); break; }
      if (item.type === 'ui' && item.action === 'vote') game.state.flags['vote.' + item.arg] = result;
      if (item.type !== 'choices') continue;
      const options = item.options.filter(option => option.affordable && !option.locked);
      runner.choose((options.find(option => picks.some(pick => pick.test(option.choice.label))) ?? options[0]!).index);
    }
    return { game, heard: heard.join('\n') };
  };

  it.each([
    ['population', /Arturo Trembolo: /, /Marcia Gaciarez/, /the Movement gains three seats and the Capital Party loses three/],
    ['output', /Marcia Gaciarez: .*four senators/, /Arturo Trembolo/, /the Alliance gains three seats, the Capital Party two/],
  ] as const)('commencement by %s closes the sitting that passed it: the benches are named aloud, the right governor telephones, the safeguard is the one choice', (schedule, on, off, benches) => {
    for (const [pick, safeguard] of [[/write transfer safeguards/i, true], [/apply the schedule as written/i, false]] as const) {
      const { game, heard } = sitting('term-pec-vote', { pec_ready: true, pec_representation: schedule }, 'passed', [/call the vote/i, pick]);
      expect(heard).toMatch(on);
      expect(heard).not.toMatch(off);
      expect(heard).toMatch(benches);
      expect(heard).toMatch(/in force from the first of next month/);
      expect(game.state.flags.transfer_safeguard).toBe(safeguard);
      // the second reading (5.2) closes on the same blocks
      const second = sitting('term-lessa-return', { crisis_impasse: true, pec_representation: schedule }, 'passed', [/open the government's text/i, /call the vote on this text/i, pick, /file the recorded vote/i]);
      expect(second.heard).toMatch(on);
      expect(second.heard).toMatch(benches);
      expect(second.heard).toMatch(/Lucas Belzens: /);
      expect(second.game.state.flags.transfer_safeguard).toBe(safeguard);
    }
  });

  it('commencement lines play only when a text carried; confirmed equal seats bring Lessa\'s note', () => {
    const failed = sitting('term-pec-vote', { pec_ready: true, pec_representation: 'population' }, 'failed', [/call the vote/i]);
    expect(failed.heard).not.toMatch(/Senate clerk|It carried/);
    expect(failed.game.state.flags.transfer_safeguard).toBeUndefined();
    const equal = sitting('term-pec-vote', { pec_ready: true, pec_representation: 'equal' }, 'passed', [/call the vote/i, /no reply/i]);
    expect(equal.heard).toMatch(/Twenty seats for each state, confirmed by the vote/);
    expect(equal.game.state.flags.lessa_unanswered).toBe(true);
  });

  it('late lines read the enacted rules', () => {
    const lines = (id: string, flags: Record<string, unknown>, pick: RegExp) => {
      const game = Game.newGame(content);
      Object.assign(game.state.flags, flags);
      return listen(game, id, pick);
    };
    expect(lines('term-election', { candidate: 'pm', pec_electoral_effective: true }, /wait for the return/i).heard).toMatch(/each state gets one vote this time/);
    expect(lines('term-election', { candidate: 'pm' }, /wait for the return/i).heard).not.toMatch(/counts states/);
    // the Capital Party's invitation reads the enacted veto, not the draft
    const invited = (flags: Record<string, unknown>) => {
      const game = Game.newGame(content);
      game.state.actors.cp!.loyalty = 6;
      Object.assign(game.state.flags, flags);
      return listen(game, 'term-nomination', /seek the popular movement/i).offered.join('\n');
    };
    expect(invited({ pec_veto: 'line_item' })).not.toMatch(/capital party invitation/i);
    expect(invited({ 'constitution.veto': 'line_item' })).toMatch(/capital party invitation/i);
  });
});

describe('Lessa and the January Senate conversation', () => {
  it.each([true, false])('keeps the party briefing separate from permission to speak publicly (%s)', publicly => {
    const game = fixture(1, 2);
    playScene(game, 'p1-lessa-visit', [
      /what do you need from the government/i, /open to changing/i,
      publicly ? /accurately describe/i : /leave my position private/i, /tell him exactly/i,
    ]);
    expect(game.state.flags.lessa_odel_message).toBe('full');
    const avros = playScene(game, 'p1-avros-bench', [/what does the bench think/i]).heard;
    expect(avros.includes("They read that you're 'open'")).toBe(publicly);
    expect(avros.includes('whether Lessa got a yes')).toBe(!publicly);
    const front = playScene(game, 'party-nf-solano').heard;
    expect(front.includes('We heard that here the same week')).toBe(publicly);
    const lessa = playScene(game, 'p2-reform-push', [/your motion, and the alliance/i]).heard;
    expect(lessa.includes('you told me you were open')).toBe(publicly);
    expect(lessa.includes('A slip inside')).toBe(!publicly);
    const odel = playScene(game, 'party-benches-rooms', [/bring them in/i, /receive the order and progress/i]).heard;
    expect(odel).toContain('Livia rang me');
  });
});
