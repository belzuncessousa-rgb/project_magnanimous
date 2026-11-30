import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { refreshResources } from '../../src/core/turn';
import type { GameState } from '../../src/core/types';
import { applyDebtPolicy } from '../../src/game/debt';
import { Game } from '../../src/game/game';
import { GROWTH_TUNING, nationalGrowth } from '../../src/game/growth';
import { budgetCostPerTurn, type BudgetChoice } from '../../src/game/politics';
import {
  allocationRefusal, allocationRefusalText, allocationRoom, commitMinistryTotals, inheritedBudget, mandateRoom, planningStep, recordTermDecision, reserveAllocation, senateAuthority, termTurnsLeft,
} from '../../src/game/term';

// Permanent checks for the budget rules of docs/story/arcs/mechanics-budget.md (section 7 and the draft 1 review),
// in the order they were built. Each block names the rule it holds.

describe('Harness honesty at the vote and the first signature', () => {
  it('deals the Treasury cannot pay are reported and the vote is still resolved', () => {
    const { game, warnings } = runRoute({
      until: 4.2,
      deals: { tax_reform: { opp: 'medium-ipi', cv: 'deal', cp: 'deal', fff: 'deal' } },
      picks: { 'p3-tax-reform': [/here's what we'll propose/i, /higher taxes on high incomes/i] },
    });
    expect(warnings.join('\n')).toMatch(/p3-tax-reform: deals on tax_reform unaffordable/);
    expect(game.state.flags['vote.tax_reform']).toMatch(/passed|watered|failed/);
    // without the deals the reform does not pass whole, so the full rate change is not applied for free
    expect(game.state.flags['vote.tax_reform']).not.toBe('passed');
  });

  it('a deal the bench does not offer on that bill is reported and left out', () => {
    const { game, warnings } = runRoute({ until: 2.2, deals: { term_budget: { nf: 'deal' } } });
    expect(warnings.join('\n')).toMatch(/no deal 'deal' for nf on term_budget/);
    expect(typeof game.state.flags['vote.term_budget.margin']).toBe('number');
  });

  it('a missing vote result reads as a failure in the tax reform scene', () => {
    const { game } = runRoute({
      until: 4.2,
      picks: { 'p3-tax-reform': [/here's what we'll propose/i, /higher taxes on high incomes/i] },
      setup: g => {
        // remove the result the moment it is written, as the old harness did when the deals were unaffordable
        const start = g.startScene.bind(g);
        g.startScene = (id, o) => {
          const runner = start(id, o);
          if (id !== 'p3-tax-reform') return runner;
          const next = runner.next.bind(runner);
          runner.next = () => { delete g.state.flags['vote.tax_reform']; return next(); };
          return runner;
        };
      },
    });
    expect(game.state.flags.tax_failed).toBe(true);
    expect(game.state.flags.tax_reformed).toBeUndefined();
  });

  it('a route with its own first allocation is not overlaid with the Planning cut', () => {
    // no deal, national districts, merit port: the reduced ceiling (20.0), met here by cutting Defense
    const { game, warnings } = runRoute({
      until: 2.3,
      picks: { 'p1-panorama': [/i'm ready to decide/i, /no political appointments/i], 'term-port': [/independent shortlist/i], 'term-budget-bargain': [/keep the money in the national programme/i] },
      budget: { first: { defense: 'cut' } },
    });
    expect(game.state.flags.budget_outcome).toBe('reduced');
    expect(warnings.filter(w => /budget/.test(w))).toEqual([]);
    expect(game.state.flags['budget.defense']).toBe('cut');
    expect(game.state.flags['budget.planning']).toBe('low');
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Step 1 (D4, D5, R6): one room for the screen and the engine; borrowing credit and paydown debit in the engine.

const TIERS = ['cut', 'low', 'regular', 'high'] as const;
type Choices = Record<string, BudgetChoice>;

/** Every combination of tiers the pages can show. */
function allChoices(): Choices[] {
  let out: Choices[] = [{}];
  for (const m of content.ministries) out = out.flatMap(c => TIERS.filter(t => m.tiers[t]).map(t => ({ ...c, [m.id]: { tier: t } })));
  return out;
}

/** State snapshots taken as each green case opens (2.3, 5.1, 6.2). */
function atGreenCases(route: Route): Record<string, GameState> {
  const seen: Record<string, GameState> = {};
  runRoute({
    ...route,
    picks: { 'term-midterm-allocation': [/open the allocation/i], 'term-final-allocation': [/open the final allocation/i], ...route.picks },
    setup: g => {
      route.setup?.(g);
      const start = g.startScene.bind(g);
      g.startScene = (id, o) => { if (/^term-(first|midterm|final)-allocation$/.test(id)) seen[id] = structuredClone(g.state); return start(id, o); };
    },
  });
  return seen;
}

describe('One room for the green case screen and the engine', () => {
  const cases = atGreenCases({ deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular' } } });

  it.each([
    ['term-first-allocation', false, '2.3'],
    ['term-midterm-allocation', true, '5.1'],
    ['term-final-allocation', true, '6.2'],
  ] as const)('%s: the room shown is exactly what a signature is accepted for (%s at %s)', (id, final, at) => {
    const state = cases[id]!;
    expect(`${state.chapter}.${state.turn}`).toBe(at);
    const { room, signed } = allocationRoom(state, content, final);
    expect(room).toBeGreaterThanOrEqual(final ? signed : 0);
    let accepted = 0, refused = 0;
    for (const choices of allChoices()) {
      const total = budgetCostPerTurn(content.ministries, choices);
      const lowered = final && content.ministries.some(m => m.tiers[choices[m.id]!.tier]!.fc < m.tiers[state.flags['budget.' + m.id] as 'low']!.fc);
      const reason = allocationRefusal(state, content, choices, final);
      // the screen prints `room - total` as remaining, or the reason: both come from the same two calls
      expect(reason === null, `${at} total ${total} room ${room}`).toBe(!lowered && total <= room + 1e-9);
      const signedOk = commitMinistryTotals(structuredClone(state), content, choices, final);
      expect(signedOk).toBe(reason === null);
      if (reason) { refused++; expect(allocationRefusalText(reason, state, content, final).length).toBeGreaterThan(10); } else accepted++;
    }
    expect(accepted).toBeGreaterThan(0);
    expect(refused).toBeGreaterThan(0);
  });

  it('the screen has no room rule of its own', () => {
    const source = readFileSync(resolve(__dirname, '../../src/ui/term-budget.ts'), 'utf8');
    expect(source).toMatch(/allocationRoom\(state, content, final\)/);
    expect(source).toMatch(/allocationRefusal\(state, content, choices, final\)/);
    expect(source).not.toMatch(/resources\.FC|ministryCeiling|availableFC/);
  });

  it('a window counts overdue payments against the cash and still accepts what is already signed', () => {
    const state = structuredClone(cases['term-midterm-allocation']!);
    state.flags.budget_outcome = 'large'; // so the cash, not the Senate's authority, sets the room
    const before = allocationRoom(state, content, true).room;
    state.flags.arrears = 30;
    const after = allocationRoom(state, content, true);
    expect(after.room).toBeCloseTo(before - 30 / termTurnsLeft(state, content));
    state.flags.arrears = state.resources.FC + 50;
    expect(allocationRoom(state, content, true).room).toBe(after.signed);
    const inForce = Object.fromEntries(content.ministries.map(m => [m.id, { tier: state.flags['budget.' + m.id] as 'low' }]));
    expect(allocationRefusal(state, content, inForce, true)).toBeNull();
    expect(allocationRefusal(state, content, { ...inForce, defense: { tier: 'high' } }, true)).toBe('cash');
    expect(allocationRefusalText('cash', state, content, true)).toMatch(/overdue/);
  });

  it('"Keep in reserve" writes the mid-term flag at 5.1 and the final flag at 6.2', () => {
    const mid = structuredClone(cases['term-midterm-allocation']!);
    reserveAllocation(mid);
    expect(mid.flags.midterm_budget_reserved).toBe(true);
    expect(mid.flags.second_budget_reserved).toBeUndefined();
    const last = structuredClone(cases['term-final-allocation']!);
    delete last.flags.second_budget_reserved;
    reserveAllocation(last);
    expect(last.flags.second_budget_reserved).toBe(true);
  });

  it('a signature at 5.1 and one at 6.2 are recorded separately', () => {
    const { game } = runRoute({ picks: { 'term-final-allocation': [/open the final allocation/i] }, budget: { mid: { health: 'regular' } } });
    expect(game.state.flags.midterm_budget_signed).toBe(true);
    expect(game.state.flags.second_budget_signed).toBe(true);
    const reserved = runRoute({ budget: { mid: { health: 'regular' } }, until: 5.3 }).game.state.flags;
    expect(reserved.midterm_budget_signed).toBe(true);
    expect(reserved.second_budget_signed).toBeUndefined();
  });
});

describe('Borrowing credit and paydown debit', () => {
  const borrow: Route = { first: ['p2-fund-mission'], picks: { 'term-debt': [/draw on the fund offer/i] }, debt: { policy: 2, amount: 1000 }, deals: { term_budget: { opp: 'small' } } };

  it('a loan at 2.3 adds loan / turns left to the room of the first green case, in the harness as in the game', () => {
    const state = atGreenCases({ ...borrow, until: 2.3 })['term-first-allocation']!;
    const loan = Number(state.flags.debt_borrowed_amount);
    expect(loan).toBeGreaterThan(100);
    expect(termTurnsLeft(state, content)).toBe(19);
    expect(state.flags.budget_credit).toBeCloseTo(loan / 19);
    const withCredit = allocationRoom(state, content, false).room;
    const bare = structuredClone(state);
    delete bare.flags.budget_credit;
    const without = allocationRoom(bare, content, false).room;
    expect(withCredit).toBeCloseTo(without + loan / 19);
    // the credit is real room: totals above the Senate's ceiling and inside the credit are signed
    const choices = allChoices().find(c => { const t = budgetCostPerTurn(content.ministries, c); return t > without + 3 && t <= withCredit; })!;
    expect(commitMinistryTotals(structuredClone(state), content, choices)).toBe(true);
    expect(allocationRefusal(bare, content, choices, false)).toBe('ceiling');
  });

  it('credits add up and are priced by the turns left when each loan is taken', () => {
    const { state } = Game.newGame(content);
    applyDebtPolicy(state, 2, 38, 19);
    applyDebtPolicy(state, 2, 24, 12);
    expect(state.flags.budget_credit).toBeCloseTo(38 / 19 + 24 / 12);
    expect(state.flags.debt_borrowed_amount).toBe(62);
    // paying principal later leaves the credit alone
    applyDebtPolicy(state, 1, 5, 12);
    expect(state.flags.budget_credit).toBeCloseTo(4);
    // outside the full term no turns are given and no credit is written
    const plain = Game.newGame(content).state;
    applyDebtPolicy(plain, 2, 30);
    expect(plain.flags.budget_credit).toBeUndefined();
  });

  it('paying principal does not touch the first signature', () => {
    const { state } = Game.newGame(content);
    const before = allocationRoom(state, content, false).room;
    applyDebtPolicy(state, 1, 8, 19);
    expect(state.nation.amortization).toBe(8);
    expect(allocationRoom(state, content, false).room).toBe(before);
  });

  it('at the windows it takes half the per-turn principal off the room, never below the signed total plus one Planning step', () => {
    const state = structuredClone(atGreenCases({ deals: { term_budget: { opp: 'small' } }, until: 5.1 })['term-midterm-allocation']!);
    const step = planningStep(content);
    expect(step).toBe(5);
    state.flags.budget_outcome = 'large'; // so the cash, not the Senate's authority, sets the room
    const free = allocationRoom(state, content, true);
    expect(free.paydownDebit).toBe(0);
    expect(free.room - free.signed).toBeGreaterThan(step + 2);
    state.flags.debt_policy = 1;
    state.nation.amortization = 4;
    expect(allocationRoom(state, content, true).room).toBeCloseTo(free.room - 2);
    expect(allocationRoom(state, content, true).paydownDebit).toBeCloseTo(2);
    state.nation.amortization = 400;
    expect(allocationRoom(state, content, true).room).toBeCloseTo(free.signed + step);
    // a thin balance is not pushed further down by the debit
    state.resources.FC = 2 * termTurnsLeft(state, content);
    expect(allocationRoom(state, content, true).room).toBeCloseTo(free.signed + 2);
    expect(allocationRefusalText('cash', state, content, true)).toMatch(/balance cannot pay/);
  });

  it('principal is skipped on a turn whose cash cannot cover it, so paying down never creates arrears', () => {
    const { state } = Game.newGame(content);
    state.flags['growth.paused'] = true;
    state.flags.debt_policy = 1;
    state.nation.amortization = 20;
    state.flags.budget_signed_total = 23;
    const debt = state.nation.debt ?? 0;
    state.resources.FC = 0;
    refreshResources(state);
    // one turn of income covers interest and the departments but not the principal on top
    expect(state.nation.debtPaid?.principal).toBe(0);
    expect(state.nation.debt).toBe(debt);
    expect(state.flags.arrears).toBeUndefined();
    state.resources.FC = 200;
    refreshResources(state);
    expect(state.nation.debtPaid?.principal).toBe(20);
    expect(state.nation.debt).toBe(debt - 20);
    // and never while payments are overdue
    state.flags.arrears = 500;
    refreshResources(state);
    expect(state.nation.debtPaid?.principal).toBe(0);
  });

  it('a whole term of maximum paydown on the inherited totals ends with no arrears', () => {
    const { game } = runRoute({ picks: { 'term-debt': [/direct some of the balance to principal/i] }, debt: { policy: 1, amount: 1000 }, deals: { term_budget: { opp: 'small' } } });
    expect(Number(game.state.flags.arrears_incurred_total ?? 0)).toBe(0);
    expect(game.state.nation.debt!).toBeLessThan(1100);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Step 2 (R1 + R3, D1, D6): programmes need money; a sitting with a minister loops while the signed total pays for more.

const everyProgramme: Record<string, RegExp[]> = {
  'term-mandate-defense': [/ballistics institute/i, /border staff/i],
  'term-mandate-justice': [/judicial capacity/i, /anti-corruption/i, /compact negotiations/i],
  'term-mandate-intelligence': [/foreign shielding/i, /domestic monitoring/i],
  'term-mandate-planning': [/municipal works/i, /great project office|faster/i],
  'term-mandate-health': [/additional clinics/i, /household transfers/i],
  'term-mandate-education': [/basic education/i, /research and higher education/i],
  'term-mandate-chief_of_staff': [/coalition office/i, /cultural fund/i],
};
const late = (picks: Record<string, RegExp[]>) => Object.fromEntries(Object.entries(picks).map(([id, list]) => [id + '-late', list]));
const running = (flags: Record<string, unknown>) => content.ministries.flatMap(m => m.initiatives.filter(i => flags['initiative.' + i.id]).map(i => i.id)).sort();
const large = { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' };

describe('Programmes need an increased department total (R1)', () => {
  it('mandateRoom: reduced none, inherited none except Intelligence, increased one, expanded all', () => {
    for (const m of content.ministries) {
      expect(mandateRoom(m, 'cut')).toBe(0);
      expect(mandateRoom(m, 'low')).toBe(m.id === 'intelligence' ? 1 : 0);
      expect(mandateRoom(m, 'regular')).toBe(1);
      expect(mandateRoom(m, 'high')).toBe(m.initiatives.length);
    }
  });

  it('the inherited totals start no programme, except one at Intelligence', () => {
    const { game, played } = runRoute({ until: 2.3, deals: { term_budget: { opp: 'small' } }, picks: structuredClone(everyProgramme) });
    expect(played.filter(id => id.startsWith('term-mandate-'))).toEqual(['term-mandate-intelligence']);
    expect(running(game.state.flags)).toEqual(['foreign_shielding']);
    expect(game.state.flags['mandate_open.intelligence']).toBe(false);
  });

  it('a reduced Intelligence total starts nothing', () => {
    const { game, played } = runRoute({ until: 2.3, deals: { term_budget: { opp: 'small' } }, budget: { first: { intelligence: 'cut' } }, picks: structuredClone(everyProgramme) });
    expect(played.filter(id => id.startsWith('term-mandate-'))).toEqual([]);
    expect(running(game.state.flags)).toEqual([]);
  });

  it('an increased total starts one programme and an expanded total all of them, in one sitting', () => {
    const { game, steps } = runRoute({
      until: 2.3, deals: { term_budget: large },
      budget: { first: { health: 'regular', planning: 'high', intelligence: 'cut' } },
      picks: structuredClone(everyProgramme),
    });
    expect(game.state.flags.budget_outcome).toBe('large');
    expect(running(game.state.flags)).toEqual(['great_project_works', 'municipal_works', 'public_health']);
    // Health: one pick and the sitting ends; Planning: the scene comes back for the second
    expect(steps.find(s => s.scene === 'term-mandate-health')!.choices).toHaveLength(1);
    expect(steps.find(s => s.scene === 'term-mandate-planning')!.choices).toHaveLength(2);
    expect(steps.filter(s => s.scene === 'term-mandate-planning')).toHaveLength(1);
    expect(game.state.flags['mandate_left.health']).toBe(0);
    expect(game.state.flags['mandate_left.planning']).toBe(0);
  });

  it('a sitting can stop with room left, and the room is kept', () => {
    const { game } = runRoute({
      until: 2.3, deals: { term_budget: large }, budget: { first: { planning: 'high' } },
      picks: { 'term-mandate-planning': [/municipal works/i, /leave the other instructions/i], 'term-mandate-intelligence': [/keep the current instructions/i] },
    });
    expect(running(game.state.flags)).toEqual(['municipal_works']);
    expect(game.state.flags['mandate_left.planning']).toBe(1);
    expect(game.state.flags['mandate_open.planning']).toBe(true);
  });
});

describe('Late instructions follow the room, not the 6.2 signature (D6)', () => {
  const base: Route = { deals: { term_budget: { opp: 'small' } }, skip: [/^term-mandate-intelligence/] };

  it('a raise at 5.1 brings the minister that turn', () => {
    const { game, steps } = runRoute({ ...base, until: 5.1, budget: { mid: { health: 'regular' } }, picks: late(structuredClone(everyProgramme)) });
    expect(game.state.flags.midterm_budget_signed).toBe(true);
    expect(steps.find(s => s.scene === 'term-mandate-health-late')?.at).toBe('5.1');
    expect(running(game.state.flags)).toEqual(['public_health']);
  });

  it('keeping the 6.2 balance in reserve does not forfeit room already paid for', () => {
    const { game, steps } = runRoute({
      ...base, deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular' } },
      skip: [/^term-mandate-intelligence/, 'term-mandate-health'],
      picks: { 'term-final-allocation': [/keep the balance in reserve/i], ...late(structuredClone(everyProgramme)) },
    });
    expect(game.state.flags.second_budget_reserved).toBe(true);
    expect(game.state.flags.second_budget_signed).toBeUndefined();
    expect(steps.find(s => s.scene === 'term-mandate-health-late')?.at).toBe('6.2');
    expect(game.state.flags['initiative.public_health']).toBe(true);
  });

  it('a second raise at 6.2 brings the same minister back', () => {
    const { game, steps } = runRoute({
      ...base, budget: { mid: { planning: 'regular' }, final: { planning: 'high' } },
      picks: { 'term-final-allocation': [/open the final allocation/i], ...late(structuredClone(everyProgramme)) },
    });
    expect(steps.filter(s => s.scene === 'term-mandate-planning-late').map(s => s.at)).toEqual(['5.1', '6.2']);
    expect(running(game.state.flags)).toEqual(['great_project_works', 'municipal_works']);
  });

  it('nothing is offered late while no total pays for a programme', () => {
    const { played } = runRoute({ ...base, picks: { 'term-final-allocation': [/open the final allocation/i] } });
    expect(played.filter(id => /^term-mandate-.*-late$/.test(id))).toEqual([]);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Step 3 (R2): expanded Health and Education totals, the state-led line's sink.

describe('Expanded Health and Education totals (R2)', () => {
  it('cost 12.0 and 9.0 a turn and carry their own growth terms', () => {
    const tier = (id: string) => content.ministries.find(m => m.id === id)!.tiers.high;
    expect(tier('health')?.fc).toBe(12);
    expect(tier('education')?.fc).toBe(9);
    expect(GROWTH_TUNING.health.high).toBe(0.15);
    expect(GROWTH_TUNING.education.high).toBe(0.2);
    const { state } = Game.newGame(content);
    const base = nationalGrowth(state).rate;
    state.flags['budget.health'] = 'high';
    state.flags['budget.education'] = 'high';
    expect(nationalGrowth(state).rate).toBeCloseTo(base + 0.35);
  });

  it('an expanded Health total starts both programmes in one sitting', () => {
    const { game, steps, warnings } = runRoute({
      until: 2.3, deals: { term_budget: large }, budget: { first: { health: 'high', education: 'high' } }, picks: structuredClone(everyProgramme),
    });
    expect(warnings.filter(w => /budget/.test(w))).toEqual([]);
    expect(game.state.flags.budget_signed_total).toBe(37);
    expect(steps.find(s => s.scene === 'term-mandate-health')!.choices).toHaveLength(2);
    expect(running(game.state.flags)).toEqual(['basic_education', 'foreign_shielding', 'higher_ed', 'public_health', 'transfers']);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Step 4 (R5): the windows respect the Senate ceiling; the tax reform writes credit.

describe('The windows respect the Senate ceiling (R5)', () => {
  const quiet: Route = { deals: { term_budget: { opp: 'small' } }, picks: { 'term-budget-bargain': [/keep the money in the national programme/i], 'p3-tax-reform': [/here's what we'll propose/i, /no reform this year/i] } };
  const reform = (direction: RegExp, deals: Record<string, string>): Route => ({ ...quiet, deals: { ...quiet.deals, tax_reform: deals }, picks: { ...quiet.picks, 'p3-tax-reform': [/here's what we'll propose/i, direction] } });

  it('with cash to spare the room is the ceiling plus 5.0, at 5.1 and at 6.2 alike', () => {
    const cases = atGreenCases(quiet);
    for (const id of ['term-midterm-allocation', 'term-final-allocation']) {
      const state = cases[id]!;
      expect(state.flags.budget_outcome).toBe('flat');
      const { room, signed, limit } = allocationRoom(state, content, true);
      expect(signed).toBe(23);
      expect(room).toBe(28);
      expect(limit).toBe('ceiling');
      expect(signed + state.resources.FC / termTurnsLeft(state, content)).toBeGreaterThan(30);
    }
    // an expanded Planning total at 6.2 is refused on an unchanged ceiling, with the Senate named as the reason
    const last = cases['term-final-allocation']!;
    const high = { ...inheritedBudget(content), planning: { tier: 'high' as const } };
    expect(allocationRefusal(last, content, high, true)).toBe('ceiling');
    expect(allocationRefusalText('ceiling', last, content, true)).toMatch(/Senate/);
    // a growth ceiling allows it
    const growth = structuredClone(last);
    growth.flags.budget_outcome = 'growth';
    expect(allocationRefusal(growth, content, high, true)).toBeNull();
  });

  it('a thin balance still binds below the ceiling', () => {
    const state = structuredClone(atGreenCases({ ...quiet, until: 5.1 })['term-midterm-allocation']!);
    state.resources.FC = 2 * termTurnsLeft(state, content);
    const { room, limit } = allocationRoom(state, content, true);
    expect(room).toBeCloseTo(25);
    expect(limit).toBe('cash');
  });

  it.each([
    ['progressive, passed', /higher taxes on high incomes/i, { opp: 'high' }, 1, 6],
    ['loopholes, passed', /close the loopholes/i, { opp: 'high' }, 3, 3],
    ['lower and simpler, passed', /lower and simpler taxes/i, { opp: 'high' }, 2, -4],
  ] as const)('the tax reform writes credit: %s', (_name, direction, deals, kind, credit) => {
    const state = atGreenCases({ ...reform(direction, deals), until: 5.1 })['term-midterm-allocation']!;
    expect(state.flags.tax_reformed).toBe(kind);
    const whole = state.flags['vote.tax_reform'] === 'passed';
    expect(state.flags.tax_credit).toBe(whole ? credit : credit / 2);
    expect(state.flags.budget_credit).toBe(whole ? credit : credit / 2);
    expect(senateAuthority(state, content, true)).toBe(28 + (whole ? credit : credit / 2));
    const { room, signed } = allocationRoom(state, content, true);
    // the tax cut leaves less authority than the review's headroom, and may leave no cash at all
    expect(room).toBeLessThanOrEqual(Math.max(signed, 28 + (whole ? credit : credit / 2)));
    if (kind === 1 && whole) {
      // with the reform, Health and Education can both be expanded at 5.1 (+11.0 a turn); without it they cannot
      const services = { ...inheritedBudget(content), health: { tier: 'high' as const }, education: { tier: 'regular' as const } };
      expect(allocationRefusal(state, content, services, true)).toBeNull();
      const bare = structuredClone(state);
      delete bare.flags.budget_credit;
      expect(allocationRefusal(bare, content, services, true)).toBe('ceiling');
    }
  });

  it('a failed reform writes no credit, an amended one half, and the credit is written once', () => {
    const { state } = Game.newGame(content);
    state.flags.tax_failed = true;
    state.flags['vote.tax_reform'] = 'failed';
    recordTermDecision(state, 'p3-tax-reform');
    expect(state.flags.budget_credit).toBeUndefined();
    const amended = Game.newGame(content).state;
    Object.assign(amended.flags, { tax_reformed: 1, 'vote.tax_reform': 'watered', budget_credit: 2 });
    recordTermDecision(amended, 'p3-tax-reform');
    recordTermDecision(amended, 'p3-tax-reform');
    expect(amended.flags.tax_credit).toBe(3);
    expect(amended.flags.budget_credit).toBe(5);
  });
});
