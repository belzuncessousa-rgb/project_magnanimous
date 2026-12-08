import { upkeepTurn } from '../../src/game/upkeep';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { TUNING } from '../../src/core/tuning';
import { refreshResources } from '../../src/core/turn';
import type { GameState } from '../../src/core/types';
import { applyDebtPolicy } from '../../src/game/debt';
import { Game } from '../../src/game/game';
import { GROWTH_TUNING, nationalGrowth } from '../../src/game/growth';
import { benchDebt, budgetCostPerTurn, projectVote, type BudgetChoice } from '../../src/game/politics';
import {
  activateMandates, advanceTermRecords, allocationRefusal, allocationRefusalText, allocationRoom, budgetSettlement, ceilingAmount, chapterStartStaff, commitMinistryTotals,
  inheritedBudget, mandateRoom, ministryCeiling, planningStep, recordCeiling, recordTermDecision, reserveAllocation, senateAuthority, termTurnsLeft, withProgrammeStartCost,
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
    // no deal, national districts, the port refused: the reduced ceiling (43 yes, 17.0), met here by cutting Defense and Intelligence
    const { game, warnings } = runRoute({
      until: 2.3,
      picks: { 'p1-panorama': [/i'm ready to decide/i, /no political appointments/i], 'term-port': [/independent shortlist/i], 'term-budget-bargain': [/keep the money in the national programme/i] },
      budget: { first: { defense: 'cut', intelligence: 'cut' } },
    });
    expect(game.state.flags.budget_outcome).toBe('reduced');
    expect(game.state.flags.budget_ceiling).toBe(-6);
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
    // Justice sits too, for the envelope kept closed "until the budget has passed" (the harness's default at 1.2): it
    // comes back after the first signature whether or not the ministry has room, and starts nothing
    expect(played.filter(id => id.startsWith('term-mandate-')).sort()).toEqual(['term-mandate-intelligence', 'term-mandate-justice']);
    expect(running(game.state.flags)).toEqual(['foreign_shielding']);
    expect(game.state.flags['mandate_open.intelligence']).toBe(false);
  });

  it('a reduced Intelligence total starts nothing', () => {
    const { game, played } = runRoute({ until: 2.3, deals: { term_budget: { opp: 'small' } }, budget: { first: { intelligence: 'cut' } }, picks: structuredClone(everyProgramme) });
    // only the envelope sitting at Justice, which starts nothing
    expect(played.filter(id => id.startsWith('term-mandate-'))).toEqual(['term-mandate-justice']);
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
    // Health: who pays is asked once, then one pick and the sitting ends; Planning: the scene comes back for the second
    expect(steps.find(s => s.scene === 'term-mandate-health')!.choices).toHaveLength(2);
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
  it('cost 12.0 and 9.0 a turn and build health and schooling instead of carrying a growth figure', () => {
    const tier = (id: string) => content.ministries.find(m => m.id === id)!.tiers.high;
    expect(tier('health')?.fc).toBe(12);
    expect(tier('education')?.fc).toBe(9);
    const { state } = Game.newGame(content);
    const base = nationalGrowth(state).rate;
    state.flags['budget.health'] = 'high';
    state.flags['budget.education'] = 'high';
    // no growth term of their own: what they do for output arrives through schooling and health
    expect(nationalGrowth(state).rate).toBeCloseTo(base);
    state.flags.first_budget_signed = true;
    const before = { health: state.regions.mognagna!.health, education: state.regions.mognagna!.base.education };
    upkeepTurn(state);
    expect(state.regions.mognagna!.health - before.health).toBeCloseTo(TUNING.upkeep.build.health!.high!);
    // schooling is a sustained input (FIN-01): the target moves by the build, the value follows at the turn's end
    expect(state.regions.mognagna!.base.education - before.education).toBeCloseTo(TUNING.upkeep.build.education!.high!);
  });

  it('an expanded Health total starts both programmes in one sitting', () => {
    const { game, steps, warnings } = runRoute({
      until: 2.3, deals: { term_budget: large }, budget: { first: { health: 'high', education: 'high' } }, picks: structuredClone(everyProgramme),
    });
    expect(warnings.filter(w => /budget/.test(w))).toEqual([]);
    expect(game.state.flags.budget_signed_total).toBe(37);
    // who pays, then both programmes
    expect(steps.find(s => s.scene === 'term-mandate-health')!.choices).toHaveLength(3);
    expect(running(game.state.flags)).toEqual(['basic_education', 'foreign_shielding', 'higher_ed', 'public_health', 'transfers']);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Step 4 (R5): the windows respect the Senate ceiling; the tax reform writes credit.

describe('The windows respect the Senate ceiling (R5)', () => {
  // an unchanged ceiling: since D4 it needs a president who strikes no deal at all (one small favour is 'growth')
  const quiet: Route = { deals: { term_budget: {} }, picks: { 'term-budget-bargain': [/keep the money in the national programme/i], 'p3-tax-reform': [/here's what we'll propose/i, /no reform this year/i] } };
  const reform = (direction: RegExp, deals: Record<string, string>): Route => ({ ...quiet, deals: { ...quiet.deals, tax_reform: deals }, picks: { ...quiet.picks, 'p3-tax-reform': [/here's what we'll propose/i, direction] } });

  it('with cash to spare the room is the ceiling plus 5.0 at 5.1 and plus 10.0 at 6.2 (the headroom adds up, M26)', () => {
    const cases = atGreenCases(quiet);
    for (const id of ['term-midterm-allocation', 'term-final-allocation']) {
      const state = cases[id]!;
      expect(state.flags.budget_outcome).toBe('flat');
      const { room, signed, limit } = allocationRoom(state, content, true);
      expect(signed).toBe(23);
      expect(room).toBe(id === 'term-midterm-allocation' ? 28 : 33);
      expect(limit).toBe('ceiling');
      expect(signed + state.resources.FC / termTurnsLeft(state, content)).toBeGreaterThan(30);
    }
    // an expanded Planning total is refused at 5.1 on an unchanged ceiling, with the Senate named as the reason;
    // at 6.2 the second step of headroom lets spare cash pay for it (M26)
    const mid = cases['term-midterm-allocation']!;
    const last = cases['term-final-allocation']!;
    const high = { ...inheritedBudget(content), planning: { tier: 'high' as const } };
    expect(allocationRefusal(mid, content, high, true)).toBe('ceiling');
    expect(allocationRefusalText('ceiling', mid, content, true)).toMatch(/Senate/);
    expect(allocationRefusal(last, content, high, true)).toBeNull();
    // a growth ceiling allows it at either window
    const growth = structuredClone(mid);
    growth.flags.budget_outcome = 'growth';
    growth.flags.budget_ceiling = 10;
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
    ['progressive, passed', /higher taxes on high incomes/i, { opp: 'high' }, 1, 8],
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
    expect(amended.flags.tax_credit).toBe(4);
    expect(amended.flags.budget_credit).toBe(6);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Step 5: scene rules (deferral, bench debts, arrears timing, legibility lines, Chief of Staff, the pace lever).

describe('What reaches the district after the first budget', () => {
  it.each([
    [/restore district funds/i, /Ours are the two classrooms/i],
    [/leave the requests with the benches/i, /senator has our estimate/i],
    [/keep the money in the national programme/i, /Education took our application/i],
  ] as const)('answers the head teacher who asked Avros about the classrooms (%s)', (instruction, answer) => {
    const route = runRoute({ until: 3.1, hear: /Visiting head teacher:/,
      picks: { 'term-budget-bargain': [instruction] } });
    const lines = route.steps.find(step => step.scene === 'term-results')!.heard;
    expect(lines).toHaveLength(1);
    expect(lines[0]).toMatch(answer);
  });

  it('puts the transfer expansion in the paper only when Dara received the order', () => {
    for (const expand of [true, false]) {
      const route = runRoute({ until: 3.1, deals: { term_budget: large }, budget: { first: { health: 'regular' } },
        hear: /payment came on the fifth/i, picks: { 'term-mandate-health': [expand ? /expand household/i : /keep the current instructions/i] } });
      expect(route.game.state.printedNews.includes('c2t1-voice-transfers-start')).toBe(expand);
      expect(route.game.state.printedNews.includes('c2t1-voice-budget')).toBe(!expand);
      expect(route.steps.find(step => step.scene === 'term-results')!.heard.length).toBe(Number(expand));
    }
  });
});

describe('Deferring the ceiling vote', () => {
  const defer = (extra: Route = {}): Route => ({
    ...extra,
    picks: { 'term-budget-vote': [/let the existing authority stand/i], ...structuredClone(everyProgramme), ...extra.picks },
  });

  it('blocks every new programme at 2.3, Intelligence included', () => {
    const { game, played, steps } = runRoute(defer({ until: 2.3, hear: /no new programme starts/i }));
    const f = game.state.flags;
    expect(f.budget_deferred).toBe(true);
    expect(f.budget_outcome).toBe('flat');
    expect(f.first_budget_signed).toBe(true);
    // only the envelope sitting at Justice (kept closed "until the budget has passed" by the harness's default), which starts nothing
    expect(played.filter(id => id.startsWith('term-mandate-'))).toEqual(['term-mandate-justice']);
    expect(running(f)).toEqual([]);
    expect(f['mandate_room.intelligence']).toBe(1);
    expect(f['mandate_open.intelligence']).toBe(false);
    expect(steps.find(s => s.scene === 'term-budget-vote')!.heard.join()).toMatch(/no new programme starts until the senate votes/i);
    expect(steps.find(s => s.scene === 'term-first-allocation')!.heard.join()).toMatch(/no new programme starts until the senate has voted/i);
    // a programme cannot be forced in while the vote is owed
    f['mandate.foreign_shielding'] = true;
    activateMandates(game.state, content);
    expect(f['initiative.foreign_shielding']).toBeUndefined();
  });

  it.each([
    [/open it now/i, 1],
    [/keep it sealed for now/i, 2],
  ] as const)('keeps January’s envelope sealed until the actual vote, then honours the answer (%s)', (answer, custody) => {
    const { game, steps } = runRoute(defer({
      until: 3.1, hear: /vote|budget has passed|budget had passed|register/i,
      picks: { 'p1-justice-briefing': [/keep it closed until/i], 'term-results': [answer] },
    }));
    const april = steps.find(step => step.scene === 'term-mandate-justice' && step.at === '2.3')!;
    expect(april.choices).toEqual([]);
    expect(april.heard.join()).not.toMatch(/budget has passed/i);
    const returned = steps.find(step => step.scene === 'term-results')!;
    expect(returned.choices.at(-1)).toMatch(answer);
    expect(game.state.flags.avros_envelope).toBe(custody);
    expect(game.state.flags.envelope_asked).toBe(true);
  });

  it('the vote returns inside term-results at 3.1 and the green case reopens that turn', () => {
    const { game, steps, warnings } = runRoute(defer({
      until: 3.1, deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular' } },
      picks: { 'term-budget-bargain': [/leave the requests with the benches/i] },
    }));
    const f = game.state.flags;
    const results = steps.find(s => s.scene === 'term-results')!;
    expect(results.at).toBe('3.1');
    expect(results.choices.join()).toMatch(/call the senate vote/i);
    expect(f.budget_vote_returned).toBe(true);
    expect(f.budget_outcome).toBe(budgetSettlement(Number(f['vote.term_budget.margin']) + 50));
    expect(f.budget_outcome).toBe('growth');
    // the case is signed twice: under the standing authority, then under the voted ceiling
    expect(steps.filter(s => s.scene === 'term-first-allocation').map(s => s.at)).toEqual(['2.3', '3.1']);
    expect(steps.findIndex(s => s.scene === 'term-first-allocation' && s.at === '3.1')).toBeGreaterThan(steps.indexOf(results));
    expect(warnings.filter(w => /budget not signed/.test(w))).toHaveLength(1); // the 2.3 plan did not fit the standing authority
    expect(f['budget.health']).toBe('regular');
    // the ministers follow that same turn
    expect(steps.find(s => s.scene === 'term-mandate-health')?.at).toBe('3.1');
    expect(steps.find(s => s.scene === 'term-mandate-intelligence')?.at).toBe('3.1');
    expect(running(f)).toEqual(['foreign_shielding', 'public_health']);
  });

  it('is not a free flat ceiling: a vote that would have cut the room still cuts it at 3.1', () => {
    const { game } = runRoute(defer({
      until: 3.1,
      picks: { 'p1-panorama': [/i'm ready to decide/i, /no political appointments/i], 'term-port': [/independent shortlist/i], 'term-budget-bargain': [/keep the money in the national programme/i] },
    }));
    const f = game.state.flags;
    expect(f.budget_outcome).toBe('reduced');
    expect(f.budget_ceiling).toBe(-6);
    expect(f.budget_signed_total).toBeLessThanOrEqual(17);
  });

  it('a route that calls the vote at 2.2 never sees the returning vote or a second case', () => {
    const { game, steps } = runRoute({ until: 3.1, deals: { term_budget: { opp: 'small' } } });
    expect(game.state.flags.budget_deferred).toBeUndefined();
    expect(steps.find(s => s.scene === 'term-results')!.choices.join()).not.toMatch(/senate vote/i);
    expect(steps.filter(s => s.scene === 'term-first-allocation')).toHaveLength(1);
  });
});

describe('What the ceiling was bought with stays owed', () => {
  it('each deal on the spending ceiling writes bench_debt.<party>; a personal appeal promises nothing and is not a debt', () => {
    const { game, steps } = runRoute({
      until: 5.1, hear: /benches that gave us the ceiling/i,
      deals: { term_budget: { opp: 'medium-fc', cp: 'appeal', ca: 'deal', independents: 'swing' }, tax_reform: { fff: 'deal' } },
      picks: { 'p3-tax-reform': [/here's what we'll propose/i, /close the loopholes/i] },
    });
    const f = game.state.flags;
    expect(f['bench_debt.opp']).toBe('money');
    expect(f['bench_debt.cp']).toBeUndefined();
    expect(f['bench_debt_bill.opp']).toBe('term_budget');
    expect(f['bench_debt.ca']).toBe('deal');
    expect(f['bench_debt.independents']).toBeUndefined();
    expect(f['bench_debt.fff']).toBeUndefined(); // a deal on another bill is not a budget debt
    expect(f['bench_debt.any']).toBe(true);
    expect(benchDebt('high')).toBe('ministry');
    expect(benchDebt('favours')).toBe('deal');
    expect(steps.find(s => s.scene === 'term-midterm-allocation')!.heard).toHaveLength(1);
  });

  it('no deal, no debt and no warning at 5.1', () => {
    const { game, steps } = runRoute({ until: 5.1, hear: /benches that gave us the ceiling/i });
    expect(Object.keys(game.state.flags).filter(k => k.startsWith('bench_debt'))).toEqual([]);
    expect(steps.find(s => s.scene === 'term-midterm-allocation')!.heard).toEqual([]);
  });
});

describe('Arrears are heard the turn after the first shortfall (R8)', () => {
  it('the tax cut: Fontes brings the overdue balance one turn after it appears, not at 6.1', () => {
    let firstShortfall = '';
    const order: string[] = [];
    const { steps } = runRoute({
      deals: { term_budget: { opp: 'medium-ipi', ca: 'deal' }, tax_reform: { opp: 'high' } },
      // D4: the smaller cut (-2 points) no longer sinks a government on the inherited totals, so this one also spends
      // its whole increased ceiling (Planning expanded, Health raised) and keeps the state as it is. On the graded
      // ceiling that plan (+14.0) needs two real agreements (65 yes, +15.0), not one small favour
      budget: { first: { planning: 'high', health: 'regular' } },
      picks: { 'term-budget-bargain': [/keep the money in the national programme/i], 'p3-tax-reform': [/here's what we'll propose/i, /lower and simpler taxes/i], 'fiscal-arrears-settlement': [/carry the balance forward/i], 'institution-tax-notice': [/district offices/i, /leave the state as it is/i] },
      until: 6.1,
      setup: g => {
        const end = g.endTurn.bind(g);
        g.endTurn = () => { const at = `${g.state.chapter}.${g.state.turn}`; order.push(at); const r = end(); if (!firstShortfall && Number(g.state.flags.arrears ?? 0) > 0) firstShortfall = at; return r; };
      },
    });
    expect(firstShortfall).not.toBe('');
    const heardAt = steps.find(s => s.scene === 'fiscal-arrears-settlement')?.at;
    expect(heardAt).toBe(order[order.indexOf(firstShortfall) + 1]);
    expect(Number(heardAt)).toBeLessThan(6);
  });

  it('a solvent term never plays it', () => {
    expect(runRoute({ deals: { term_budget: { opp: 'small' } } }).played).not.toContain('fiscal-arrears-settlement');
  });
});

describe('Rooms and balances are said in money', () => {
  it('the working papers name the range of rooms; the final case reads the mid-term reserve and warns before a reserve', () => {
    const { steps, game } = runRoute({ hear: /as much as 22\.0|kept the mid-term balance|nothing new starts|5\.0 a turn above/i, deals: { term_budget: { opp: 'small' } } });
    expect(steps.find(s => s.scene === 'term-budget-draft')!.heard.join()).toMatch(/8\.0 a turn off that, or add as much as 22\.0/);
    expect(game.state.flags.midterm_budget_reserved).toBe(true);
    const last = steps.find(s => s.scene === 'term-final-allocation')!.heard.join(' | ');
    expect(last).toMatch(/kept the mid-term balance/i);
    expect(last).toMatch(/5\.0 a turn above/i);
    expect(last).toMatch(/nothing new starts/i);
    expect(steps.find(s => s.scene === 'term-midterm-allocation')!.heard.join()).toMatch(/5\.0 a turn above/i);
  });

  it('the final case does not mention a mid-term reserve that was not made', () => {
    const { steps } = runRoute({ hear: /kept the mid-term balance/i, deals: { term_budget: { opp: 'small' } }, budget: { mid: { health: 'regular' } } });
    expect(steps.find(s => s.scene === 'term-final-allocation')!.heard).toEqual([]);
  });

  it.each([
    [/higher taxes on high incomes/i, /25\.0 more each turn.*8\.0 a turn of new room/],
    [/lower and simpler taxes/i, /28\.0 a turn.*overdue list.*loses 4\.0/],
    [/close the loopholes/i, /14\.0 more each turn.*3\.0 a turn of new room/],
  ])('the tax notice gives the balance in money (%s)', (direction, line) => {
    const { steps, game } = runRoute({
      until: 4.3, hear: /each turn|a turn/i, deals: { term_budget: { opp: 'small' }, tax_reform: { opp: 'high' } },
      picks: { 'p3-tax-reform': [/here's what we'll propose/i, direction] },
    });
    expect(game.state.flags['vote.tax_reform']).toBe('passed');
    const heard = steps.find(s => s.scene === 'institution-tax-notice')!.heard;
    // one balance line per reform; after the tax cut Fontes also prices the lean-state offer (the gap face) and
    // reads the list of what the state could sell, each price against the income it gives up
    expect(heard).toHaveLength(game.state.flags.tax_reformed === 2 ? 3 : 1);
    expect(heard[0]).toMatch(/^Alexander Fontes/);
  });

  it('the full notice lines match the engine credit', () => {
    const { steps } = runRoute({
      until: 4.3, hear: /new room|loses/i, deals: { term_budget: { opp: 'small' }, tax_reform: { opp: 'high' } },
      picks: { 'p3-tax-reform': [/here's what we'll propose/i, /higher taxes on high incomes/i] },
    });
    // the harness records the first 120 characters of a line: check the credit against the scene text itself
    const text = content.scenes.find(s => s.id === 'institution-tax-notice')!;
    const all = JSON.stringify(text);
    for (const [kind, credit] of Object.entries(TUNING.budget.taxCredit)) {
      expect(all, `reform ${kind} passed`).toContain(`${Math.abs(credit).toFixed(1)} a turn of ${credit > 0 ? 'new room' : 'room'}`);
      expect(all, `reform ${kind} amended`).toContain(`${Math.abs(credit / 2).toFixed(1)} a turn of ${credit > 0 ? 'new room' : 'room'}`);
    }
    expect(steps.some(s => s.scene === 'institution-tax-notice')).toBe(true);
  });
});

describe('First results for every funded programme', () => {
  it('Planning, Education and Intelligence report at 3.1 beside Health', () => {
    const { steps } = runRoute({
      until: 3.1, hear: /./, deals: { term_budget: large },
      budget: { first: { planning: 'regular', education: 'regular', health: 'regular' } },
      picks: { 'p1-education-briefing': [/learn everything you can/i], 'term-mandate-planning': [/municipal works/i], 'term-mandate-education': [/research and higher education/i], 'term-mandate-health': [/additional clinics/i], 'term-mandate-intelligence': [/foreign shielding/i] },
    });
    const heard = steps.find(s => s.scene === 'term-results')!.heard.join('\n');
    // each result is said by a person who lives with it (section F, rule 1): the mayor, the student, the nurse.
    // Intelligence brings nobody, so Kesht still reports for his own people
    expect(heard).toMatch(/Mayor of a river town: .*municipal order/);
    expect(heard).toMatch(/Graduate from Tekoku: .*research grants.*lab partner in Moreya/);
    expect(heard).not.toMatch(/turned down the laboratory in Moreya/);
    expect(heard).toMatch(/Darian Kesht: .*foreign file/);
    expect(heard).toMatch(/Nurse from a Sugar Bay clinic: .*rota/);
    expect(heard).not.toMatch(/behind on payments|works office|monitoring unit|closed two desks/);
  });

  it('reduced totals and overdue payments are reported too', () => {
    const { steps } = runRoute({
      until: 3.1, hear: /./, deals: { term_budget: { opp: 'small' } }, budget: { first: { education: 'cut', intelligence: 'cut' } },
      setup: g => { const st = g.startTurn.bind(g); g.startTurn = () => { const r = st(); if (g.state.chapter === 3) Object.assign(g.state.flags, { arrears: 4, 'arrears.departments': 4, arrears_last_turn: g.state.turnIndex - 1 }); return r; }; },
      picks: { 'fiscal-arrears-settlement': [/carry the balance forward/i] },
    });
    const heard = steps.find(s => s.scene === 'term-results')!.heard.join('\n');
    expect(heard).toMatch(/merged classes/);
    expect(heard).toMatch(/move two of my analysts onto other work/);
    expect(heard).toMatch(/Alexander Fontes: .*behind on payments/);
  });
});

describe('Chief of Staff and the Planning works office', () => {
  it('an increased Chief of Staff total gives one IPI at the start of each chapter, once', () => {
    const { state } = Game.newGame(content);
    state.chapter = 3; state.turn = 1;
    Object.assign(state.flags, { first_budget_signed: true, 'budget.chief_of_staff': 'regular' });
    const ipi = state.resources.IPI;
    chapterStartStaff(state);
    chapterStartStaff(state);
    expect(state.resources.IPI).toBe(ipi + 1);
    state.turn = 2;
    delete state.flags.staff_ipi_chapter;
    chapterStartStaff(state);
    expect(state.resources.IPI).toBe(ipi + 1);
    state.chapter = 4; state.turn = 1;
    state.flags['budget.chief_of_staff'] = 'low';
    chapterStartStaff(state);
    expect(state.resources.IPI).toBe(ipi + 1);
    state.flags['budget.chief_of_staff'] = 'regular';
    chapterStartStaff(state);
    expect(state.resources.IPI).toBe(ipi + 2);
  });

  it('through the calendar: six chapter starts after the 2.3 signature', () => {
    const ipi = (tier: 'low' | 'regular') => {
      const seen: number[] = [];
      runRoute({
        deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { chief_of_staff: tier } }, skip: [/^term-mandate-/],
        setup: g => { const st = g.startTurn.bind(g); g.startTurn = () => { const before = g.state.resources.IPI; const r = st(); if (g.state.turn === 1 && g.state.chapter >= 3) seen.push(g.state.resources.IPI - before); return r; }; },
      });
      return seen;
    };
    expect(ipi('low')).toEqual([0, 0, 0, 0, 0, 0]);
    expect(ipi('regular')).toEqual([1, 1, 1, 1, 1, 1]);
  });

  it('an expanded Planning total no longer speeds the works or adds corruption; the works office is the pace lever', () => {
    const planning = content.ministries.find(m => m.id === 'planning')!;
    expect(JSON.stringify(planning.tiers.high!.effects)).not.toMatch(/corruption|project_progress/);
    expect(JSON.stringify(planning.initiatives.find(i => i.id === 'great_project_works')!.perTurn)).toMatch(/project_irregularities/);
    const { state } = Game.newGame(content);
    Object.assign(state.flags, { project1_awarded: 4, project1_due: state.turnIndex + 1, 'budget.planning': 'high' });
    advanceTermRecords(state);
    expect(state.flags.project1_due).toBe(state.turnIndex + 1);
    expect(state.flags.project1_operating).toBeUndefined();
    state.flags['initiative.great_project_works'] = true;
    advanceTermRecords(state);
    expect(state.flags.project1_accelerated).toBe(true);
    expect(state.flags.project1_operating).toBe(4);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Step 6 (R4): a programme has a one-time start cost.

describe('Programme start cost (R4)', () => {
  const cost = TUNING.budget.programmeStartCost;
  const fcSpent = (step: { changes: string[] } | undefined) => {
    const change = step?.changes.find(c => c.startsWith('FC: '));
    if (!change) return 0;
    const [from, to] = change.slice(4).split(' → ').map(Number);
    return Math.round((from! - to!) * 10) / 10;
  };

  it('is 5.0, and every minister says the same figure before the choice', () => {
    expect(cost).toBe(5);
    const mandates = content.scenes.filter(s => s.id.startsWith('term-mandate-'));
    expect(mandates).toHaveLength(14);
    for (const scene of mandates) {
      const opening = scene.beats[0]!.steps.flatMap(step => step.type === 'prose' ? [step.prose.text] : []);
      expect(opening.some(line => line.includes(cost.toFixed(1)) && /open|start|once|set up|put either team together/i.test(line)), scene.id).toBe(true);
      // the scene files carry no charge of their own: the engine adds it from the tuning constant
      const options = scene.beats.flatMap(b => b.steps).flatMap(s => (s.type === 'choices' ? s.choices : []));
      expect(options.every(o => !o.cost.FC), scene.id).toBe(true);
      const charged = withProgrammeStartCost(scene).beats.flatMap(b => b.steps).flatMap(s => (s.type === 'choices' ? s.choices : []));
      // who pays for the service is a separate choice in the same sitting and starts nothing
      const whoPays = (option: (typeof charged)[number]) => option.effects.some(e => e.effect.type === 'flag' && /^(control|who_pays_asked)/.test(e.effect.name));
      // nor do the side questions a sitting can host (Veldmoor's places, the envelope, the courts' one front): the
      // charge follows the programme instruction (`mandate.<id>`), nothing else
      const starts = (option: (typeof charged)[number]) => option.effects.some(e => e.effect.type === 'flag' && e.effect.name.startsWith('mandate.') && !e.effect.name.startsWith('mandate_left'));
      for (const option of charged) expect(option.cost.FC ?? 0, `${scene.id}: ${option.label}`).toBe(/^"?(keep|leave)/i.test(option.label) || whoPays(option) || !starts(option) ? 0 : cost);
    }
  });

  it('is charged once for each programme started, when the instruction is given', () => {
    const { steps, game } = runRoute({
      until: 2.3, deals: { term_budget: large }, budget: { first: { health: 'regular', planning: 'high', intelligence: 'cut' } },
      picks: { ...structuredClone(everyProgramme), 'term-mandate-defense': [/keep the current instructions/i] },
    });
    expect(fcSpent(steps.find(s => s.scene === 'term-mandate-health'))).toBe(cost);
    expect(fcSpent(steps.find(s => s.scene === 'term-mandate-planning'))).toBe(2 * cost);
    expect(running(game.state.flags)).toEqual(['great_project_works', 'municipal_works', 'public_health']);
  });

  it('keeping the current instructions costs nothing', () => {
    const { steps } = runRoute({ until: 2.3, deals: { term_budget: large }, budget: { first: { health: 'regular' } }, picks: { 'term-mandate-health': [/keep the current instructions/i], 'term-mandate-intelligence': [/keep the current instructions/i] } });
    expect(fcSpent(steps.find(s => s.scene === 'term-mandate-health'))).toBe(0);
  });

  it('a Treasury that cannot pay it cannot start the programme, and the room stays open', () => {
    const { game, steps } = runRoute({
      until: 2.3, deals: { term_budget: large }, budget: { first: { health: 'high' } }, skip: [/^term-mandate-(?!health$)/],
      picks: { 'term-mandate-health': [/additional clinics/i, /household transfers/i] },
      setup: g => { const start = g.startScene.bind(g); g.startScene = (id, o) => { if (id === 'term-mandate-health') g.state.resources.FC = cost + 1; return start(id, o); }; },
    });
    // the first programme is paid for; the second option is then disabled
    expect(steps.find(s => s.scene === 'term-mandate-health')!.choices).toEqual(['"Keep it free. The Treasury pays."', '"Staff additional clinics"', '"Leave the other instructions as they are."']);
    expect(running(game.state.flags)).toEqual(['public_health']);
    expect(game.state.flags['mandate_left.health']).toBe(1);
    expect(game.state.flags['mandate_open.health']).toBe(true);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Author's direction D4: what the Senate vote gives, and which president gets which outcome.

describe('Senate ceiling outcomes (D4)', () => {
  const bill = content.bills.find(b => b.id === 'term_budget')!;
  const port = {
    accept: { 'p1-panorama': [/i'm ready to decide/i, /let the opp nominate/i], 'term-port': [/appoint the qualified opp nominee/i, /confirm the department/i] },
    merit: { 'p1-panorama': [/i'm ready to decide/i, /keep the director independent/i], 'term-port': [/independent shortlist/i, /confirm the department/i] },
    refuse: { 'p1-panorama': [/i'm ready to decide/i, /no political appointments/i], 'term-port': [/keep the acting director/i] },
  };
  const districts = { public: /restore district funds/i, private: /leave the requests with the benches/i, national: /keep the money in the national programme/i };
  /** the Senate as it stands at 2.2, before the vote is called, for one answer at the port and one on the districts */
  const before = (p: keyof typeof port, d: keyof typeof districts): GameState =>
    runRoute({ until: 2.2, picks: { ...structuredClone(port[p]), 'term-budget-bargain': [districts[d]], 'term-budget-vote': [/let the existing authority/i] } }).game.state;
  const outcome = (state: GameState, deals: Record<string, string>) => budgetSettlement(projectVote(state, bill, deals).yes);

  it('the amount follows the vote: the working scale, linear between its rows, rounded to 0.5', () => {
    const scale: [number, number][] = [[35, -8], [40, -8], [43, -6], [46, -3], [47, 0], [50, 0], [52, 0], [54, 4], [57, 7], [60, 10], [63, 13], [66, 16], [70, 19], [75, 22], [90, 22]];
    for (const [yes, amount] of scale) expect(ceilingAmount(yes), `${yes} yes`).toBe(amount);
    // between rows: 53 is the first vote with any room, and no single vote is worth more than 3.0 a turn
    expect(ceilingAmount(53)).toBe(2);
    expect(ceilingAmount(68)).toBe(17.5);
    for (let yes = 30; yes < 100; yes++) {
      expect(ceilingAmount(yes + 1)).toBeGreaterThanOrEqual(ceilingAmount(yes));
      expect(ceilingAmount(yes + 1) - ceilingAmount(yes)).toBeLessThanOrEqual(3);
      expect(Math.abs(ceilingAmount(yes) * 2 % 1)).toBe(0);
    }
    // the names are for the scenes: below 47 reduced, 47 to 52 unchanged, 53 to 68 increased, 69 and more large
    expect(TUNING.budget.ceilingVotes).toEqual({ flat: 47, growth: 53, large: 69 });
    for (let yes = 30; yes < 100; yes++) {
      const name = budgetSettlement(yes), amount = ceilingAmount(yes);
      if (name === 'reduced') expect(amount).toBeLessThan(0);
      if (name === 'flat') expect(amount).toBe(0);
      if (name === 'growth' || name === 'large') expect(amount).toBeGreaterThan(0);
    }
  });

  it('the vote writes the name and the amount; the green case reads the amount', () => {
    const { state } = Game.newGame(content);
    recordCeiling(state, 58);
    expect(state.flags.budget_outcome).toBe('growth');
    expect(state.flags.budget_ceiling).toBe(8);
    expect(ministryCeiling(state, content)).toBe(31);
    // where only the name is known (fixtures, old saves) the typical amount of that name stands in
    delete state.flags.budget_ceiling;
    const room = (o: string) => { state.flags.budget_outcome = o; return ministryCeiling(state, content); };
    expect(['reduced', 'flat', 'growth', 'large'].map(room)).toEqual([17, 23, 33, 43]);
  });

  it('measured at 2.2: a hard line forces two cuts, ordinary bargaining gives +7 to +15, the top needs most benches', () => {
    const amount = (state: GameState, deals: Record<string, string>) => ceilingAmount(projectVote(state, bill, deals).yes);
    // the hard line: the port refused, nothing left with the benches, no deal on the floor. Every inherited total
    // but Planning's and Health's is 2.0 or 3.0, so -6.0 is two departments closed
    for (const d of ['public', 'national'] as const) expect(amount(before('refuse', d), {})).toBeLessThanOrEqual(-6);
    const ordinary: Record<string, string>[] = [{ opp: 'small', ca: 'appeal' }, { opp: 'small', cv: 'appeal', ca: 'appeal' }, { opp: 'medium-ipi', ca: 'deal' }];
    for (const p of ['accept', 'merit'] as const)
      for (const d of ['public', 'private', 'national'] as const) {
        const state = before(p, d);
        expect(amount(state, {}), `${p}/${d} no deal`).toBeLessThanOrEqual(11);
        for (const deals of ordinary) {
          expect(amount(state, deals), `${p}/${d}/${JSON.stringify(deals)}`).toBeGreaterThanOrEqual(7);
          expect(amount(state, deals), `${p}/${d}/${JSON.stringify(deals)}`).toBeLessThanOrEqual(15);
        }
        expect(amount(state, { opp: 'high', cv: 'deal', ca: 'deal', cp: 'appeal', nf: 'appeal', fff: 'appeal', independents: 'swing' })).toBe(22);
      }
  });

  it('no deal at all: unchanged, or reduced when the port was refused too', () => {
    for (const d of ['public', 'private', 'national'] as const) expect(outcome(before('merit', d), {})).toBe('flat');
    // the hard line: no appointment at the port, nothing left with the benches, no deal on the floor
    for (const d of ['public', 'national'] as const) expect(outcome(before('refuse', d), {})).toBe('reduced');
    expect(['flat', 'reduced']).toContain(outcome(before('refuse', 'private'), {}));
  });

  it('the usual concessions land on increased', () => {
    const usual: Record<string, string>[] = [
      { opp: 'small' }, { opp: 'small', ca: 'appeal' }, { opp: 'small', cv: 'appeal', ca: 'appeal' }, { opp: 'medium-ipi' }, { opp: 'medium-ipi', ca: 'deal' },
    ];
    for (const p of ['accept', 'merit'] as const)
      for (const d of ['public', 'private', 'national'] as const) {
        const state = before(p, d);
        for (const deals of usual) expect(`${p}/${d}/${JSON.stringify(deals)}: ${outcome(state, deals)}`).toMatch(/: growth$/);
      }
    // a president who refused the port but deals on the floor still gets room
    expect(outcome(before('refuse', 'public'), { opp: 'small', ca: 'appeal' })).toBe('growth');
  });

  it('buying most of the benches lands on increased substantially', () => {
    const expensive: Record<string, string>[] = [
      { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' },
      { opp: 'medium-fc', cv: 'favours', ca: 'appeal', cp: 'appeal', fff: 'appeal' },
      { opp: 'high', cv: 'deal', ca: 'deal', cp: 'appeal', nf: 'appeal', fff: 'appeal', independents: 'swing' },
    ];
    for (const p of ['accept', 'merit', 'refuse'] as const) {
      const state = before(p, 'public');
      for (const deals of expensive) expect(outcome(state, deals)).toBe('large');
    }
  });

  it('Mertens says before the vote what a hard line costs and what bargaining buys', () => {
    const { steps } = runRoute({ until: 2.2, hear: /ordinary agreements|agree with no one|cut the ceiling|buy most of the benches|each bench you bring over|as much as 8\.0|7\.0 to 13\.0/i });
    const heard = steps.find(s => s.scene === 'term-budget-bargain')!.heard.join(' | ');
    for (const line of [/ordinary agreements/i, /agree with no one/i, /cut the ceiling/i, /buy most of the benches/i, /each bench you bring over is roughly one more department/i]) expect(heard).toMatch(line);
    // Fontes gives the range and the usual result at the working papers (2.1), in money; the figures are the scale's ends
    const papers = steps.find(s => s.scene === 'term-budget-draft')!.heard.join(' | ');
    expect(papers).toMatch(/as much as 8\.0 a turn off that, or add as much as 22\.0/);
    expect(papers).toMatch(/7\.0 to 13\.0 a turn more/);
    const scale = TUNING.budget.ceilingScale;
    expect([scale[0]![1], scale[scale.length - 1]![1]]).toEqual([-8, 22]);
  });
});
