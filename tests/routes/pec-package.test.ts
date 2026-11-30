import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { tekokuRoute } from './builders';
import type { GameState } from '../../src/core/types';
import type { Bill } from '../../src/content/schema';
import { Game } from '../../src/game/game';
import { dealsCost, filedClauses, immovableParties, projectVote, redLines, resolveVote, whipOptions } from '../../src/game/politics';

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
