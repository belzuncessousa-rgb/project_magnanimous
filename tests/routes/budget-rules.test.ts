import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { refreshResources } from '../../src/core/turn';
import type { GameState } from '../../src/core/types';
import { applyDebtPolicy } from '../../src/game/debt';
import { Game } from '../../src/game/game';
import { budgetCostPerTurn, type BudgetChoice } from '../../src/game/politics';
import {
  allocationRefusal, allocationRefusalText, allocationRoom, commitMinistryTotals, inheritedBudget, planningStep, reserveAllocation, termTurnsLeft,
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
