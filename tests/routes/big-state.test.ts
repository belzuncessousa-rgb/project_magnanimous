/// <reference types="node" />
// A big state (author, 2 December 2026). "A state-led economy should have a lot of both expenditure and receipt within
// the state ... that makes the free money not that larger, but it will make a lot of money come into the state and go
// out of the state at the same time. And obviously, crises that target workers or the well-being of the people of
// Kunasai should probably be lessened."
//   1. The money: what the state owns and provides passes through the Treasury in both directions
//      (core/control.ts publicTurnover), so the state line receives and spends far more than the others each turn and
//      keeps exactly what it kept before. The turn ledger's slip shows it (core/turn.ts treasuryFlows).
//   2. The crises: `state_provision` (core/control.ts stateProvision) is how much the state really provides; the port
//      strike and the vigil read it (content/crises.json), so a welfare state that misses a meeting meets its crisis
//      turns later or not at all, and a market government is where it was.
import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { fixture, play } from './play';
import { routes } from './economy-shape.test';
import { privateShare, projectIncome, publicTurnover, stateProvision } from '../../src/core/control';
import { crisisPressure } from '../../src/core/crisis';
import { TUNING } from '../../src/core/tuning';
import { debtInterestDue, formulaFC, stateCost, stateIncome, taxRevenue, treasuryFlows } from '../../src/core/turn';
import type { GameState } from '../../src/core/types';

const provisionTerms = () => content.crises.flatMap(c => c.terms.filter(t => t.expr === 'flag.state_provision'));

/** Play a line and keep, at every turn end, what the Treasury received, spent and kept, and which crises fired when. */
function follow(route: Route) {
  const turns: Record<string, { income: number; cost: number; kept: number; turnover: number; provision: number }> = {};
  const fired: Record<string, string> = {};
  const { game } = runRoute({ ...route, setup: g => {
    const end = g.endTurn.bind(g);
    g.endTurn = () => {
      const s = g.state, at = `${s.chapter}.${s.turn}`;
      turns[at] = { income: stateIncome(s), cost: stateCost(s), kept: formulaFC(s), turnover: publicTurnover(s), provision: Number(s.flags.state_provision ?? 0) };
      const before = Object.keys(s.crisis).filter(id => s.crisis[id]!.fired);
      const result = end();
      for (const id of Object.keys(s.crisis)) if (s.crisis[id]!.fired && !before.includes(id)) fired[id] = at;
      return result;
    };
  } });
  return { state: game.state, turns, fired };
}
const order = (at: string | undefined) => (at ? Number(at) : 99);

describe('a big state: the money passes through the Treasury', () => {
  it('fixtures: turnover is received and spent in the same turn and never changes what is kept', () => {
    const plain = fixture(6, 1).state;
    expect(publicTurnover(plain)).toBe(0);
    // a state company on the mine, and the economy three points more public for it
    const mine = fixture(6, 1, { project1_awarded: 1, project1_operating: 1, 'control.project1': 'state' }).state;
    expect(privateShare(mine)).toBe(TUNING.control.privateBaseline + TUNING.control.share.project.state!);
    const turnover = publicTurnover(mine);
    expect(turnover).toBeGreaterThan(projectIncome(mine) * (TUNING.control.turnover.project - 1));
    // what is kept is what the rules before this day gave: taxes and the company's income, less the cost of the state
    const without = (s: GameState) => taxRevenue(s) + projectIncome(s) - (stateCost(s) - publicTurnover(s));
    expect(stateIncome(mine) - stateCost(mine)).toBeCloseTo(without(mine));
    expect(stateIncome(mine)).toBeCloseTo(taxRevenue(mine) + projectIncome(mine) + turnover);
    // a partnership passes the state's half, a concession nothing (and a more private economy has no public takings)
    const half = fixture(6, 1, { project1_awarded: 1, project1_operating: 1, 'control.project1': 'mixed' }).state;
    const none = fixture(6, 1, { project1_awarded: 1, project1_operating: 1, 'control.project1': 'private' }).state;
    expect(publicTurnover(half)).toBeCloseTo(projectIncome(half) * (TUNING.control.turnover.project - 1));
    expect(publicTurnover(none)).toBe(0);
  });

  it('the ledger slip adds up to the engine\'s own sums, and shows the public lines only where the state owns', () => {
    const mine = fixture(6, 1, { project1_awarded: 1, project1_operating: 1, 'control.project1': 'state', 'control.port_authority': 'private' }).state;
    const flows = treasuryFlows(mine, 23);
    expect(flows.totalIn).toBeCloseTo(stateIncome(mine));
    expect(flows.out.state + flows.out.publicCosts).toBeCloseTo(stateCost(mine));
    expect(flows.out.ministries).toBe(23);
    expect(flows.out.interest).toBeCloseTo(debtInterestDue(mine));
    expect(flows.totalIn - flows.totalOut).toBeCloseTo(formulaFC(mine) - debtInterestDue(mine) - 23);
    expect(flows.in.public).toBeGreaterThan(publicTurnover(mine));
    const market = fixture(6, 1, { tax_reformed: 2, lean_state: true }).state;
    const slip = treasuryFlows(market);
    expect(slip.in.public).toBe(0);
    expect(slip.out.publicCosts).toBe(0);
    expect(slip.totalIn).toBeCloseTo(stateIncome(market));
  });

  it('played: the state line receives and spends far more than the middle and the market, and keeps what it kept', () => {
    const state = follow(routes.state!()), middle = follow(routes.middle!()), market = follow(routes.market!());
    if (process.env.TRACE) for (const [name, run] of Object.entries({ state, middle, market })) {
      console.log(`${name}: ` + ['3.1', '4.3', '6.1', '7.1', '8.1'].map(at => `${at} in ${run.turns[at]!.income.toFixed(0)} out ${run.turns[at]!.cost.toFixed(0)} kept ${run.turns[at]!.kept.toFixed(0)} provision ${run.turns[at]!.provision}`).join(' | '));
    }
    // by 6.1 about a fifth more than the middle through the Treasury, and at 8.1 still clearly more, with an economy
    // that grew far less; against the market line about a quarter more at the end and half as much again at 6.1
    expect(state.turns['6.1']!.income).toBeGreaterThan(1.15 * middle.turns['6.1']!.income);
    // (economy pass, December 2026: 1.12 before; measured 1.116 now, because the middle line's economy pulls further
    // ahead of the state line's once borrowing gives no growth of its own)
    expect(state.turns['8.1']!.income).toBeGreaterThan(1.1 * middle.turns['8.1']!.income);
    expect(state.turns['8.1']!.income).toBeGreaterThan(1.22 * market.turns['8.1']!.income);
    // (1.2 before the economy pass of December 2026; measured 1.16 now, for the same reason as the income above)
    expect(state.turns['8.1']!.cost).toBeGreaterThan(1.14 * middle.turns['8.1']!.cost);
    // a player notices it: at 8.1 more than a hundred a turn comes in and goes out again on the state line
    expect(state.turns['8.1']!.turnover).toBeGreaterThan(100);
    expect(middle.turns['8.1']!.turnover).toBeLessThan(30);
    expect(market.turns['8.1']!.turnover).toBe(0);
    // and the free money is not larger for it: what the turn leaves is within a few of the middle line's
    expect(Math.abs(state.turns['8.1']!.kept - middle.turns['8.1']!.kept)).toBeLessThan(12);
    // the engine writes the sum for the scenes (whole billions): Fontes reads it at the record review of 7.1
    expect(Number(state.state.flags.public_turnover)).toBeGreaterThan(100);
    expect(Number(middle.state.flags.public_turnover)).toBeLessThan(50);
    expect(market.state.flags.public_turnover).toBe(0);
  }, 300000);

  it('Fontes says in plain words why a state through which more money passes has no more to spend, only to that state', () => {
    const SAY = /A state through which more money passes has more people on its payroll\. It does not have more to spend/;
    const review = (turnover: number) => {
      const game = fixture(7, 1);
      game.state.flags.public_turnover = turnover;
      return play(game, 'term-record-review').heard;
    };
    expect(review(120)).toMatch(SAY);
    expect(review(120)).toMatch(/Livia Harvan: One thing the Clarion will ask/);
    expect(review(20)).not.toMatch(SAY);
    expect(review(0)).not.toMatch(SAY);
    // the flag is the engine's own sum, written at every turn start from chapter 3
    const mine = fixture(6, 1, { project1_awarded: 1, project1_operating: 1, 'control.project1': 'state' });
    expect(mine.state.flags.public_turnover).toBe(Math.round(publicTurnover(mine.state)));
    expect(fixture(2, 3).state.flags.public_turnover).toBeUndefined();
  });
});

describe('a big state: how much the state really provides', () => {
  const welfare = { 'budget.health': 'high', 'budget.education': 'high', project1_awarded: 4, 'control.project1': 'state', project2_awarded: 1, 'control.project2': 'state', labor_compact: true };
  it('counts funded services free at the door, state companies and the labour compact; overdue bills halve it', () => {
    expect(stateProvision(fixture(5, 1).state)).toBe(0);
    expect(stateProvision(fixture(5, 1, welfare).state)).toBe(5);
    // the measured state line from 6.2: both services expanded and free, two state companies, no compact
    expect(stateProvision(fixture(5, 1, { ...welfare, labor_compact: false }).state)).toBe(4);
    // a charge at the door counts half, users paying nothing
    expect(stateProvision(fixture(5, 1, { 'budget.health': 'regular', 'budget.education': 'regular', 'control.health': 'mixed', 'control.education': 'mixed' }).state)).toBe(1);
    expect(stateProvision(fixture(5, 1, { 'budget.health': 'high', 'budget.education': 'high', 'control.health': 'private', 'control.education': 'private' }).state)).toBe(0);
    // an inherited total is not provision, and neither is a concession
    expect(stateProvision(fixture(5, 1, { project1_awarded: 4, 'control.project1': 'private' }).state)).toBe(0);
    // a promise the Treasury is not paying for
    expect(stateProvision(fixture(5, 1, { ...welfare, arrears: 40 }).state)).toBe(2.5);
    // the engine writes it at every turn start from chapter 3
    expect(fixture(5, 1, welfare).state.flags.state_provision).toBe(5);
    expect(fixture(2, 3, welfare).state.flags.state_provision).toBeUndefined();
  });

  it('the port strike and the vigil read it: a welfare state stands a third of the way further from each', () => {
    const strikes = content.crises.find(c => c.id === 'strikes')!, vigil = content.crises.find(c => c.id === 'faith_unrest')!;
    const bare = fixture(5, 1).state, provided = fixture(5, 1).state;
    provided.flags.state_provision = 4;
    expect(crisisPressure(bare, strikes) - crisisPressure(provided, strikes)).toBeCloseTo(2.4);
    expect(crisisPressure(bare, vigil) - crisisPressure(provided, vigil)).toBeCloseTo(2);
    expect(2.4 / strikes.threshold).toBeGreaterThan(0.3);
    expect(2 / vigil.threshold).toBeGreaterThan(0.25);
    // no other meter reads it
    expect(provisionTerms()).toHaveLength(2);
  });

  it('played: the state line that never goes to the port table strikes later; one that ignores the churches meets no vigil', () => {
    const skipPort = (route: Route): Route => ({ ...route, skip: [...(route.skip ?? []), 'region-ibicui-port-gate'] });
    const skipChurches = (route: Route): Route => ({ ...route, skip: [...(route.skip ?? []), 'party-fff-centre', 'party-tabernacle-visit', 'party-fff-donations', 'party-fff-baal', 'party-communion-therecio'] });
    const terms = provisionTerms(), weights = terms.map(t => t.weight);
    const play = () => ({
      statePort: follow(skipPort(routes.state!())).fired.strikes, stateChurches: follow(skipChurches(routes.state!())).fired.faith_unrest,
      middleChurches: follow(skipChurches(routes.middle!())).fired.faith_unrest, marketPort: follow(skipPort(routes.market!())).fired.strikes,
    });
    let before: ReturnType<typeof play>;
    try { terms.forEach(t => { t.weight = 0; }); before = play(); } finally { terms.forEach((t, i) => { t.weight = weights[i]; }); }
    const after = play();
    if (process.env.TRACE) console.log('without the provision terms', before, '\nwith them', after);
    // as the rules stood: the strike at 4.3, the vigil at 7.2, whoever governs
    expect(before).toEqual({ statePort: '4.3', stateChurches: '7.2', middleChurches: '7.2', marketPort: '3.1' });
    // the state line: the port holds through chapter 4; the halls never fill. Economy pass, December 2026: it held to
    // 6.1 while the Fund's loan gave growth by itself. The loan that pays for the railway now weighs on approval in
    // Ibicui for its first year (the debt meter, core/fiscal.ts) and the meter passes its threshold at 5.1, by 0.2
    expect(order(after.statePort)).toBeGreaterThanOrEqual(5.1);
    expect(order(after.statePort)).toBeGreaterThan(order(before.statePort));
    expect(after.stateChurches).toBeUndefined();
    // the middle line provides half as much and gains less: the vigil comes later, not never
    expect(order(after.middleChurches)).toBeGreaterThan(order(before.middleChurches));
    expect(after.middleChurches).toBeDefined();
    // a market government is where it was
    expect(after.marketPort).toBe(before.marketPort);
  }, 600000);
});
