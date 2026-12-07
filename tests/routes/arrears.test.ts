import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { ceilings, investmentRoute, ledger } from './builders';
import { governments } from './election-governments';
import { Game } from '../../src/game/game';
import { availableFC, chargeObligation, settleArrears } from '../../src/core/arrears';
import { budgetCostPerTurn } from '../../src/game/politics';
import { inheritedBudget } from '../../src/game/term';
import { TUNING } from '../../src/core/tuning';

const large = { health: 'regular', education: 'regular', planning: 'regular', justice: 'regular' } as const;

describe('Arrears ledger', () => {
  it('warns G17 before a missed payment and opens the ledger even as bills keep arriving', () => {
    const route = governments().find(g => g.name.startsWith('G17 '))!.route;
    const { steps, played } = runRoute({ ...route, until: 5.3, hear: /payment dates on the back|one full round of bills|standing order on the account/i });
    const warnings = steps.filter(s => s.heard.length).map(s => s.at + ' ' + s.scene);
    expect(warnings).toContain('4.2 p3-tax-reform');
    expect(warnings).toContain('4.3 institution-tax-notice');
    expect(played.filter(id => id === 'fiscal-arrears-settlement')).toHaveLength(1);
    expect(steps.find(s => s.scene === 'fiscal-arrears-settlement')?.at).toBe('5.2');
  }, 30000);

  it.each([
    [/use cleared cash/i, 'pay', 0],
    [/carry the balance forward/i, 'carry', 12],
  ] as const)('executes the Treasury instruction through the live calendar (%s)', (decision, instruction, balance) => {
    const { game, played } = runRoute({
      setup: game => {
        game.state.chapter = 6;
        game.state.resources.FC = 150;
        Object.assign(game.state.flags, { arrears: 12, 'arrears.departments': 12, arrears_incurred_total: 12 });
      },
      until: 6.1,
      first: ['fiscal-arrears-settlement'],
      picks: { 'fiscal-arrears-settlement': [decision] },
    });
    expect(played).toContain('fiscal-arrears-settlement');
    expect(game.state.flags.arrears_settlement).toBe(instruction);
    // economy pass, December 2026: what is overdue grows by its late fees at the turn end (TUNING.arrears.penaltyRate),
    // before anything is paid: 12.0 becomes 12.48, and that is what is settled or carried
    const due = 12 * (1 + TUNING.arrears.penaltyRate);
    expect(Number(game.state.flags.arrears)).toBeCloseTo(balance ? due : 0);
    expect(Number(game.state.flags.arrears_repaid_total ?? 0)).toBeCloseTo(balance ? 0 : due);
    expect(Number(game.state.flags.arrears_penalty_total)).toBeCloseTo(due - 12);
  });

  it('pays from cash and carries only the shortfall, once', () => {
    const { state } = Game.newGame(content);
    state.resources.FC = 10;
    chargeObligation(state, 25, 'departments');
    expect(state.resources.FC).toBe(0);
    expect(state.flags.arrears).toBe(15);
    expect(state.flags['arrears.departments']).toBe(15);
    expect(availableFC(state)).toBe(-15);
    chargeObligation(state, 5, 'debt');
    expect(state.flags.arrears).toBe(20);
    expect(state.flags.arrears_incurred_total).toBe(20);
  });

  it('repays only when settlement is instructed, and only from cleared cash', () => {
    const { state } = Game.newGame(content);
    Object.assign(state.flags, { arrears: 20, 'arrears.departments': 20 });
    state.resources.FC = 50;
    expect(settleArrears(state)).toBe(0);
    state.flags.arrears_settlement = 'pay';
    state.resources.FC = 12;
    expect(settleArrears(state)).toBe(12);
    expect(state.flags.arrears).toBe(8);
    expect(state.flags.arrears_repaid_total).toBe(12);
    expect(state.flags['arrears.departments']).toBeCloseTo(8);
    state.resources.FC = 0;
    expect(settleArrears(state)).toBe(0);
  });
});

describe('Inherited department charges and deficits in the full term', () => {
  it('the inherited totals are paid from the first turn', () => {
    const { rows } = ledger({ until: 1.3 });
    const inherited = budgetCostPerTurn(content.ministries, inheritedBudget(content));
    expect(inherited).toBe(23);
    // FC after 1.1 = opening balance + one turn of net income less the inherited totals
    const net = rows[1]!.fc - rows[0]!.fc;
    const expected = rows[0]!.revenue - rows[0]!.fixed - rows[0]!.interest - rows[0]!.principal - inherited;
    expect(Math.abs(net - expected)).toBeLessThan(2);
    expect(net).toBeLessThan(rows[0]!.revenue - rows[0]!.fixed - rows[0]!.interest - 15);
  });

  it('an overspending route builds arrears instead of spending for free, and keeps its signed records', () => {
    // the hard-line answer to Marco keeps the 20 FC of palliatives in the treasury for the award
    const route: Route = investmentRoute('rail', 'sign', 'water', 'sign', { deals: { term_budget: ceilings.large! }, budget: { first: { ...large } }, picks: { 'p3-marco': [/here's what i can do now/i, /what's in the budget/i] } });
    const obligations: number[] = [];
    const { game } = runRoute({
      ...route,
      setup: g => {
        // the margin is thin: with the growth engine (src/game/growth.ts) a +17% term funds this budget (next test),
        // so hold the economy still and lower revenue after the award (domestic tax −2 points from 4.1) to make the deficit unambiguous
        g.state.flags['growth.paused'] = true;
        const start = g.startTurn.bind(g);
        g.startTurn = () => { const r = start(); if (g.state.chapter === 4 && g.state.turn === 1) g.state.taxes.domestic -= 0.02; return r; };
        const end = g.endTurn.bind(g);
        g.endTurn = () => { const owedBefore = Number(g.state.flags.arrears ?? 0); const r = end(); obligations.push(Number(g.state.flags.arrears ?? 0) - owedBefore); return r; };
      },
    });
    const f = game.state.flags;
    expect(game.state.resources.FC).toBeGreaterThanOrEqual(0);
    expect(Number(f.arrears ?? 0)).toBeGreaterThan(0);
    expect(f.arrears).toBeCloseTo(Number(f['arrears.departments'] ?? 0) + Number(f['arrears.debt'] ?? 0) + Number(f['arrears.state'] ?? 0) + Number(f['arrears.projects'] ?? 0));
    expect(f.arrears_incurred_total).toBeCloseTo(Number(f.arrears) + Number(f.arrears_repaid_total ?? 0));
    // funding every ministry leaves no room for the railway award (author: a player cannot fund everything)
    expect(f.project1_awarded).toBeUndefined();
    expect(f['budget.health']).toBe('regular');
  });

  it('the same budget stays solvent when the economy grows', () => {
    const route: Route = investmentRoute('rail', 'sign', 'water', 'sign', { deals: { term_budget: ceilings.large! }, budget: { first: { ...large } } });
    const { game } = runRoute(route);
    expect(Number(game.state.flags.arrears ?? 0)).toBe(0);
    expect(Number(game.state.flags['growth.turns'])).toBeGreaterThan(20);
  });
});

describe('State isolation between games', () => {
  it('a finished term does not change the next new game\'s state compasses', async () => {
    const { runRoute: run } = await import('./harness');
    const before = JSON.stringify(Object.values(Game.newGame(content).state.regions).map(r => r.compass));
    run({ picks: { 'term-mandate-health': [/staff additional clinics/i] } });
    const after = JSON.stringify(Object.values(Game.newGame(content).state.regions).map(r => r.compass));
    expect(after).toBe(before);
  });
});
