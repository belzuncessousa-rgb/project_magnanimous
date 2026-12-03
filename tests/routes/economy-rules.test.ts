import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { chargeObligation } from '../../src/core/arrears';
import { TUNING } from '../../src/core/tuning';
import { costFactor } from '../../src/core/control';
import { debtInterestDue, debtService, formulaFC, interestRate, simulateTurn, stateCost, taxRevenue } from '../../src/core/turn';
import { applyEffect } from '../../src/core/effects';
import type { GameState } from '../../src/core/types';
import { budgetTurn } from '../../src/game/politics';
import { Game } from '../../src/game/game';
import { GROWTH_TUNING, nationalGrowth } from '../../src/game/growth';
import { chapterStartStaff, recordTermDecision } from '../../src/game/term';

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

  it('growth has a confidence part: business opinion against its value at the start of the term, beyond a tolerance, capped', () => {
    const { state } = Game.newGame(content);
    const business = state.actors.business!, G = GROWTH_TUNING;
    expect(nationalGrowth(state).parts.confidence).toBe(0);
    const base = nationalGrowth(state).rate;
    // a small change of mood costs nothing
    business.loyalty -= G.confidenceTolerance;
    expect(nationalGrowth(state).parts.confidence).toBeCloseTo(0);
    business.loyalty -= 2;
    expect(nationalGrowth(state).parts.confidence).toBeCloseTo(-2 * G.confidence);
    expect(nationalGrowth(state).rate).toBeCloseTo(base - 2 * G.confidence);
    business.loyalty += 2 * G.confidenceTolerance + 4;
    expect(nationalGrowth(state).parts.confidence).toBeCloseTo(2 * G.confidence);
    business.loyalty = 10;
    expect(nationalGrowth(state).parts.confidence).toBeCloseTo(GROWTH_TUNING.confidenceCap);
    // fear runs further than hope: the floor is lower than the cap is high
    business.loyalty = -10;
    expect(nationalGrowth(state).parts.confidence).toBeCloseTo(-GROWTH_TUNING.confidenceFloor);
    expect(GROWTH_TUNING.confidenceFloor).toBeLessThan(GROWTH_TUNING.confidenceCap + 0.2);
  });
});

describe('The tax reform has a sign (D4)', () => {
  const enact = (kind: 1 | 2 | 3, result: 'passed' | 'watered' = 'passed') => {
    const { state } = Game.newGame(content);
    Object.assign(state.flags, { tax_reformed: kind, 'vote.tax_reform': result });
    recordTermDecision(state, 'p3-tax-reform');
    return state;
  };

  it('lower and simpler: the reform moves where business opinion rests, and investment answers through confidence', () => {
    const state = enact(2);
    expect(state.flags.tax_reform_turn).toBe(state.turnIndex);
    const business = state.actors.business!;
    const mood = TUNING.taxReform.confidence[2]!;
    // a lasting move of the rest value, not a growth figure of its own
    expect(business.base.loyalty - Game.newGame(content).state.actors.business!.base.loyalty).toBeCloseTo(mood);
    expect(nationalGrowth(state).parts.reform).toBeUndefined();
    expect(nationalGrowth(state).parts.confidence).toBeCloseTo(Math.min(GROWTH_TUNING.confidenceCap, (mood - GROWTH_TUNING.confidenceTolerance) * GROWTH_TUNING.confidence));
    // enacted once: the scene played again adds nothing
    recordTermDecision(state, 'p3-tax-reform');
    expect(business.base.loyalty - Game.newGame(content).state.actors.business!.base.loyalty).toBeCloseTo(mood);
  });

  it('an amended reform moves it half as far; the progressive reform and the closed loopholes move it down', () => {
    const fresh = Game.newGame(content).state.actors.business!.base.loyalty;
    expect(enact(2, 'watered').actors.business!.base.loyalty - fresh).toBeCloseTo(TUNING.taxReform.confidence[2]! / 2);
    for (const kind of [1, 3] as const) expect(enact(kind).actors.business!.base.loyalty - fresh).toBeCloseTo(TUNING.taxReform.confidence[kind]!);
    expect(TUNING.taxReform.confidence[1]!).toBeLessThan(0);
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
    // economy pass, December 2026: the cut is paid for with the smaller state Fontes offers after the reform
    // (institution-tax-notice, 4.3). Left unpaid it ends in overdue bills, which shrink the economy and the receipts
    // with it (core/fiscal.ts): then the lower rates never collect what the old ones would have
    const lower = reform(/lower and simpler taxes/i);
    const paid: Route = { ...lower, picks: { ...lower.picks, 'institution-tax-notice': [/district offices/i, /cut procurement and payroll/i, /sell nothing/i] } };
    const none = revenues(reform(/no reform this year/i)), cut = revenues(paid), unpaid = revenues(lower);
    expect(cut.flags.lean_state).toBe(true);
    expect(Number(cut.flags.arrears ?? 0)).toBeLessThan(Number(unpaid.flags.arrears ?? 0));
    expect(unpaid.rows['8.2']!).toBeLessThan(cut.rows['8.2']!);
    if (process.env.TRACE) console.log('tax cut: receipts at 8.2 against no reform, paid', (cut.rows['8.2']! / none.rows['8.2']!).toFixed(3), 'unpaid', (unpaid.rows['8.2']! / none.rows['8.2']!).toFixed(3), 'overdue', cut.flags.arrears, unpaid.flags.arrears);
    expect(cut.flags['vote.tax_reform']).toBe('passed');
    expect(cut.state.taxes.domestic).toBeCloseTo(0.28);
    expect(cut.state.taxes.trade).toBeCloseTo(none.state.taxes.trade - 0.01);
    // the turn it is enacted, the Treasury collects clearly less
    expect(cut.rows['4.2']!).toBeLessThan(none.rows['4.2']! - 20);
    // every turn after, the gap closes; by the last turn the lower rates collect about what the old ones would have
    expect(none.rows['6.1']! - cut.rows['6.1']!).toBeLessThan(none.rows['4.2']! - cut.rows['4.2']!);
    // (measured 0.944 at 6.1 and 0.982 at 8.2; before the economy pass the band at 6.1 was 0.95)
    expect(cut.rows['6.1']! / none.rows['6.1']!).toBeGreaterThan(0.93);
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
    // the lean state is also a step toward a more private economy (control.ts): a smaller state costs a little less
    // again and collects a little less from the same output
    const revenue = taxRevenue(Game.newGame(content).state);
    expect(costFactor(state)).toBeLessThan(1);
    expect(stateCost(state)).toBeCloseTo(cost * (1 - TUNING.resources.leanStateSaving) * costFactor(state));
    expect(formulaFC(state)).toBeCloseTo(income + (cost - stateCost(state)) - (revenue - taxRevenue(state)));
    expect(cost * TUNING.resources.leanStateSaving).toBeGreaterThan(12);
    expect(cost * TUNING.resources.leanStateSaving).toBeLessThan(30);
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

describe('Cutting the quiet ministries costs something a person can name (budget rule R7, provisional)', () => {
  /** twelve turns with one department at a tier and the others on their inherited totals */
  const after = (ministry: string, tier: 'cut' | 'low' | 'regular') => {
    const { state } = Game.newGame(content);
    state.flags['growth.paused'] = true;
    state.flags.first_budget_signed = true;
    for (const m of content.ministries) state.flags['budget.' + m.id] = m.id === ministry ? tier : 'low';
    state.resources.FC = 5000;
    for (let turn = 0; turn < 12; turn++) { simulateTurn(state); budgetTurn(state, content.ministries, true); }
    return state;
  };
  const stability = (state: GameState, ids: string[]) => ids.reduce((sum, id) => sum + state.regions[id]!.stability, 0);

  it('Defense: order in the garrison and border states, and the forces\' opinion', () => {
    const cut = after('defense', 'cut'), low = after('defense', 'low'), regular = after('defense', 'regular');
    expect(stability(cut, ['ibira', 'tekoku'])).toBeLessThan(stability(low, ['ibira', 'tekoku']) - 1);
    expect(stability(regular, ['ibira', 'tekoku'])).toBeGreaterThan(stability(low, ['ibira', 'tekoku']) + 0.3);
    expect(cut.actors.armed_forces!.loyalty).toBeLessThan(low.actors.armed_forces!.loyalty - 1);
    expect(regular.actors.armed_forces!.loyalty).toBeGreaterThan(low.actors.armed_forces!.loyalty + 0.3);
  });

  it('Justice: the cartels\' capacity and order where they operate', () => {
    const cut = after('justice', 'cut'), low = after('justice', 'low'), regular = after('justice', 'regular');
    expect(cut.actors.cartels!.capacity).toBeGreaterThan(low.actors.cartels!.capacity + 2);
    expect(regular.actors.cartels!.capacity).toBeLessThan(low.actors.cartels!.capacity - 1);
    expect(stability(cut, ['ibira', 'ibicui'])).toBeLessThan(stability(low, ['ibira', 'ibicui']) - 0.5);
  });

  it('Intelligence: the cartels unwatched and the service worn down', () => {
    const cut = after('intelligence', 'cut'), low = after('intelligence', 'low'), regular = after('intelligence', 'regular');
    expect(cut.actors.cartels!.capacity).toBeGreaterThan(low.actors.cartels!.capacity + 1);
    expect(regular.actors.cartels!.capacity).toBeLessThan(low.actors.cartels!.capacity - 0.5);
    expect(cut.actors.kesht!.capacity).toBeLessThan(low.actors.kesht!.capacity - 5);
    expect(cut.flags.intelligence_cut).toBe(true);
  });

  it('Chief of Staff: one IPI lost at each chapter start and the coalition benches unmanaged', () => {
    const cut = after('chief_of_staff', 'cut'), low = after('chief_of_staff', 'low');
    expect(cut.actors.pm!.loyalty).toBeLessThan(low.actors.pm!.loyalty - 0.3);
    expect(cut.actors.opp!.loyalty).toBeLessThan(low.actors.opp!.loyalty - 0.3);
    const { state } = Game.newGame(content);
    state.chapter = 3; state.turn = 1;
    Object.assign(state.flags, { first_budget_signed: true, 'budget.chief_of_staff': 'cut' });
    state.resources.IPI = 3;
    chapterStartStaff(state);
    chapterStartStaff(state);
    expect(state.resources.IPI).toBe(3 - TUNING.budget.chiefOfStaffCutIPI);
    // never below the floor of the resource
    state.chapter = 4;
    state.resources.IPI = TUNING.resources.IPI.min;
    chapterStartStaff(state);
    expect(state.resources.IPI).toBe(TUNING.resources.IPI.min);
  });

  it('the inherited totals cost nothing new', () => {
    const { state } = Game.newGame(content);
    const before = { cartels: state.actors.cartels!.capacity, forces: state.actors.armed_forces!.loyalty };
    const low = after('defense', 'low');
    expect(low.actors.cartels!.capacity).toBeCloseTo(before.cartels);
    expect(low.actors.armed_forces!.loyalty).toBeCloseTo(before.forces);
  });
});
