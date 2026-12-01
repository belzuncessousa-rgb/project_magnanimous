import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { chargeObligation } from '../../src/core/arrears';
import { TUNING } from '../../src/core/tuning';
import { debtInterestDue, debtService, formulaFC, interestRate, simulateTurn, stateCost, taxRevenue } from '../../src/core/turn';
import { applyEffect } from '../../src/core/effects';
import { Game } from '../../src/game/game';
import { GROWTH_TUNING, nationalGrowth } from '../../src/game/growth';
import { recordTermDecision } from '../../src/game/term';

// Permanent checks for the economy rules of the author's direction D4 (docs/story/arcs/_MERGED-PROPOSAL.md) and of
// economy-state.md / economy-market.md, in the order they were built. The shape they produce over a whole term is
// measured in economy-shape.test.ts.

describe('Business confidence is structure (economy-state T1)', () => {
  const settle = (game: Game, turns = 12) => { for (let i = 0; i < turns; i++) simulateTurn(game.state); };

  it('the business sector and the unions have compasses, on opposite sides of the economic axis', () => {
    const { actors } = Game.newGame(content).state;
    expect(actors.business!.compass!.ECON).toBeLessThan(0);
    expect(actors.unions!.compass!.ECON).toBeGreaterThan(0);
    expect(actors.business!.relevance!.ECON).toBe(1);
  });

  it('their opinion rests where Lara\'s economic line puts it instead of decaying back', () => {
    const still = Game.newGame(content), statist = Game.newGame(content), market = Game.newGame(content);
    const start = still.state.actors.business!.loyalty;
    for (const [game, delta] of [[statist, 3], [market, -3]] as const) {
      applyEffect(game.state, { type: 'compass', axis: 'ECON', delta });
      // a one-time change of opinion, as a scene writes it
      applyEffect(game.state, { type: 'actor', actor: 'business', stat: 'loyalty', delta: delta > 0 ? -2 : 2 });
    }
    for (const game of [still, statist, market]) settle(game);
    expect(still.state.actors.business!.loyalty).toBeCloseTo(start);
    expect(statist.state.actors.business!.loyalty).toBeLessThan(start - 0.5);
    expect(market.state.actors.business!.loyalty).toBeGreaterThan(start + 0.5);
    // the unions move the other way
    expect(statist.state.actors.unions!.loyalty).toBeGreaterThan(market.state.actors.unions!.loyalty);
  });

  it('growth has a confidence part: business opinion against its value at the start of the term, capped', () => {
    const { state } = Game.newGame(content);
    const business = state.actors.business!;
    expect(nationalGrowth(state).parts.confidence).toBe(0);
    const base = nationalGrowth(state).rate;
    business.loyalty -= 3;
    expect(nationalGrowth(state).parts.confidence).toBeCloseTo(-3 * GROWTH_TUNING.confidence);
    expect(nationalGrowth(state).rate).toBeCloseTo(base - 3 * GROWTH_TUNING.confidence);
    business.loyalty += 5;
    expect(nationalGrowth(state).parts.confidence).toBeCloseTo(2 * GROWTH_TUNING.confidence);
    business.loyalty = 10;
    expect(nationalGrowth(state).parts.confidence).toBeCloseTo(GROWTH_TUNING.confidenceCap);
    business.loyalty = -10;
    expect(nationalGrowth(state).parts.confidence).toBeCloseTo(-GROWTH_TUNING.confidenceCap);
  });
});

describe('The tax reform has a sign (D4)', () => {
  const enact = (kind: 1 | 2 | 3, result: 'passed' | 'watered' = 'passed') => {
    const { state } = Game.newGame(content);
    Object.assign(state.flags, { tax_reformed: kind, 'vote.tax_reform': result });
    recordTermDecision(state, 'p3-tax-reform');
    return state;
  };

  it('lower and simpler: the investment response builds turn by turn from enactment, to a cap', () => {
    const state = enact(2);
    expect(state.flags.tax_reform_turn).toBe(state.turnIndex);
    expect(nationalGrowth(state).parts.reform).toBe(0);
    state.turnIndex += 1;
    expect(nationalGrowth(state).parts.reform).toBeCloseTo(GROWTH_TUNING.reformStep);
    state.turnIndex += 2;
    expect(nationalGrowth(state).parts.reform).toBeCloseTo(3 * GROWTH_TUNING.reformStep);
    state.turnIndex += 40;
    expect(nationalGrowth(state).parts.reform).toBeCloseTo(GROWTH_TUNING.reformCap);
    // it is growth that does not reach households evenly
    expect(nationalGrowth(state).extractive).toBeGreaterThanOrEqual(GROWTH_TUNING.reformCap);
  });

  it('an amended reform builds half the response; the other reforms build none', () => {
    const amended = enact(2, 'watered');
    amended.turnIndex += 40;
    expect(nationalGrowth(amended).parts.reform).toBeCloseTo(GROWTH_TUNING.reformCap / 2);
    for (const kind of [1, 3] as const) {
      const state = enact(kind);
      state.turnIndex += 40;
      expect(nationalGrowth(state).parts.reform).toBe(0);
    }
  });

  // the same quiet government with each reform, whipped through whole with the OPP's ministry deal
  const reform = (direction: RegExp): Route => ({
    deals: { term_budget: { opp: 'small' }, tax_reform: { opp: 'high' } },
    picks: { 'p3-tax-reform': [/here's what we'll propose/i, direction], 'p1-great-project': [/national railway/i], 'term-award-1-4': [/existing yard/i] },
  });
  const revenues = (route: Route) => {
    const rows: Record<string, number> = {};
    const { game } = runRoute({ ...route, setup: g => { const end = g.endTurn.bind(g); g.endTurn = () => { rows[`${g.state.chapter}.${g.state.turn}`] = taxRevenue(g.state); return end(); }; } });
    return { rows, flags: game.state.flags, state: game.state };
  };

  it('lower and simpler loses revenue at first and recovers through the larger economy', () => {
    const none = revenues(reform(/no reform this year/i)), cut = revenues(reform(/lower and simpler taxes/i));
    expect(cut.flags['vote.tax_reform']).toBe('passed');
    expect(cut.state.taxes.domestic).toBeCloseTo(0.28);
    expect(cut.state.taxes.trade).toBeCloseTo(none.state.taxes.trade - 0.01);
    // the turn it is enacted, the Treasury collects clearly less
    expect(cut.rows['4.2']!).toBeLessThan(none.rows['4.2']! - 20);
    // every turn after, the gap closes; by the last turn the lower rates collect about what the old ones would have
    expect(none.rows['6.1']! - cut.rows['6.1']!).toBeLessThan(none.rows['4.2']! - cut.rows['4.2']!);
    expect(cut.rows['6.1']! / none.rows['6.1']!).toBeGreaterThan(0.95);
    expect(cut.rows['8.2']! / none.rows['8.2']!).toBeGreaterThan(0.98);
  });

  it('progressive raises revenue at once and costs confidence and some growth', () => {
    const none = revenues(reform(/no reform this year/i)), raised = revenues(reform(/higher taxes on high incomes/i));
    expect(raised.flags['vote.tax_reform']).toBe('passed');
    expect(raised.state.taxes.domestic).toBeCloseTo(0.32);
    expect(raised.rows['4.2']!).toBeGreaterThan(none.rows['4.2']! + 20);
    expect(raised.state.actors.business!.loyalty).toBeLessThan(none.state.actors.business!.loyalty - 0.5);
    const growth = nationalGrowth(raised.state).parts;
    expect(growth.taxes).toBeLessThan(0);
    expect(growth.confidence!).toBeLessThan(nationalGrowth(none.state).parts.confidence!);
  });
});

describe('The lean state is an engine lever', () => {
  it('takes its share off the cost of the state for the rest of the term', () => {
    const { state } = Game.newGame(content);
    const cost = stateCost(state), income = formulaFC(state);
    state.flags.lean_state = true;
    expect(stateCost(state)).toBeCloseTo(cost * (1 - TUNING.resources.leanStateSaving));
    expect(formulaFC(state)).toBeCloseTo(income + cost * TUNING.resources.leanStateSaving);
    expect(cost * TUNING.resources.leanStateSaving).toBeGreaterThan(8);
    expect(cost * TUNING.resources.leanStateSaving).toBeLessThan(20);
  });

  const taxNotice = (direction: RegExp, choice: RegExp) => runRoute({
    until: 4.3, hear: /procurement and payroll/i, first: ['institution-tax-notice'],
    deals: { term_budget: { opp: 'small' }, tax_reform: { opp: 'high' } },
    picks: { 'p3-tax-reform': [/here's what we'll propose/i, direction], 'institution-tax-notice': [/district offices/i, choice] },
  });

  it('is offered at the first notice after the tax cut, with its price', () => {
    const { game, steps } = taxNotice(/lower and simpler taxes/i, /cut procurement and payroll/i);
    const step = steps.find(s => s.scene === 'institution-tax-notice')!;
    expect(step.heard.join()).toMatch(/procurement and payroll/i);
    expect(game.state.flags.lean_state).toBe(true);
    const kept = taxNotice(/lower and simpler taxes/i, /leave the state as it is/i);
    expect(kept.game.state.flags.lean_state).toBe(false);
    expect(game.state.actors.unions!.loyalty).toBeLessThan(kept.game.state.actors.unions!.loyalty);
    expect(game.state.regions.mognagna!.col).toBeLessThan(kept.game.state.regions.mognagna!.col);
  });

  it('is not offered after the other reforms', () => {
    const { game, steps } = taxNotice(/higher taxes on high incomes/i, /cut procurement and payroll/i);
    expect(steps.find(s => s.scene === 'institution-tax-notice')!.heard).toEqual([]);
    expect(game.state.flags.lean_state).toBeUndefined();
  });
});

describe('A clean ledger earns a lower rate', () => {
  const paying = () => {
    const { state } = Game.newGame(content);
    state.flags.debt_policy = 1;
    state.nation.amortization = 5;
    state.resources.FC = 500;
    return state;
  };

  it('after principal is paid on enough turns with nothing overdue', () => {
    const state = paying();
    for (let turn = 1; turn < TUNING.debt.cleanLedgerTurns; turn++) {
      debtService(state);
      expect(state.flags.clean_ledger_rate).toBeUndefined();
    }
    expect(interestRate(state)).toBe(TUNING.debt.interestRatePerTurn);
    debtService(state);
    expect(state.flags.clean_ledger_rate).toBe(true);
    expect(interestRate(state)).toBeCloseTo(TUNING.debt.interestRatePerTurn - TUNING.debt.cleanLedgerDiscount);
    expect(debtInterestDue(state)).toBeCloseTo(state.nation.debt! * (TUNING.debt.interestRatePerTurn - TUNING.debt.cleanLedgerDiscount));
  });

  it('never without principal, and an overdue payment loses it', () => {
    const idle = paying();
    idle.flags.debt_policy = 3;
    for (let turn = 0; turn < 12; turn++) debtService(idle);
    expect(idle.flags.clean_ledger_rate).toBeUndefined();
    const state = paying();
    for (let turn = 0; turn < TUNING.debt.cleanLedgerTurns; turn++) debtService(state);
    expect(state.flags.clean_ledger_rate).toBe(true);
    state.resources.FC = 0;
    chargeObligation(state, 10, 'departments');
    debtService(state);
    expect(state.flags.clean_ledger_rate).toBe(false);
    expect(interestRate(state)).toBe(TUNING.debt.interestRatePerTurn);
    expect(state.flags.clean_ledger_turns).toBe(0);
  });
});
