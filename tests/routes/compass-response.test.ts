import { describe, expect, it } from 'vitest';
import { content, runRoute } from './harness';
import { Game } from '../../src/game/game';
import { applyEffects, recordCompassImpulse, type CondEffect } from '../../src/core/effects';
import { AXES, type Axis } from '../../src/core/tuning';
import { ELECTION_TUNING as T, compassResponse, compassTravel, stateResult } from '../../src/game/election';
import type { GameState } from '../../src/core/types';

// The states answer results, per axis (author direction D5, points 3 and 4; _MERGED-PROPOSAL.md).
// When a decision moves Lara on an axis, the states it affects move on the same axis over the next turns: toward her
// direction after a good result (living conditions, output), away from it after a bad one. ECON: + is the state side,
// - the market side.
const REGIONS = ['tekoku', 'ibicui', 'mognagna', 'tapira', 'ibira'];

function fresh(): GameState {
  return Game.newGame(content).state;
}
const compassOf = (state: GameState, region: string) => ({ ...state.regions[region]!.compass! });
const decide = (state: GameState, ...effects: CondEffect['effect'][]) => applyEffects(state, effects.map(effect => ({ effect })));
/** One turn passes: the state's living conditions and output change by the given amounts, then the states answer. */
function turn(state: GameState, results: Record<string, { col?: number; output?: number }> = {}): void {
  state.turnIndex++;
  for (const [id, change] of Object.entries(results)) {
    const region = state.regions[id]!;
    region.col += change.col ?? 0;
    region.output *= 1 + (change.output ?? 0) / 100;
  }
  // output grows by the reference everywhere unless the test says otherwise, so "no change" is a flat result
  for (const id of REGIONS) if (results[id]?.output === undefined) state.regions[id]!.output *= 1 + T.responseOutputReference / 100;
  compassResponse(state);
}

describe('A decision is recorded as an impulse on its axis', () => {
  it('a choice that moves the compass leaves one impulse per axis, for all five states by default', () => {
    const state = fresh();
    decide(state, { type: 'compass', axis: 'ECON', delta: 2 }, { type: 'compass', axis: 'WELF', delta: 1 });
    expect(state.compassImpulses).toHaveLength(2);
    const [econ, welf] = state.compassImpulses!;
    expect(econ).toMatchObject({ axis: 'ECON', delta: 2, turn: state.turnIndex });
    expect(welf).toMatchObject({ axis: 'WELF', delta: 1 });
    expect([...econ!.regions].sort()).toEqual([...REGIONS].sort());
    expect(econ!.start.mognagna).toEqual({ col: state.regions.mognagna!.col, output: state.regions.mognagna!.output });
  });

  it('regional effects in the same choice narrow it to those regions', () => {
    const state = fresh();
    decide(state, { type: 'compass', axis: 'WELF', delta: 1 }, { type: 'region', index: 'approval', delta: 2, regions: ['mognagna', 'ibira'] });
    expect(state.compassImpulses![0]!.regions.sort()).toEqual(['ibira', 'mognagna']);
    // an effect on every region does not narrow anything
    const all = fresh();
    decide(all, { type: 'compass', axis: 'WELF', delta: 1 }, { type: 'region', index: 'approval', delta: 2, regions: 'all' });
    expect(all.compassImpulses![0]!.regions).toHaveLength(5);
    // an explicit list narrows it too
    const listed = fresh();
    recordCompassImpulse(listed, 'IDEN', -1, ['tekoku']);
    expect(listed.compassImpulses![0]!.regions).toEqual(['tekoku']);
  });

  it('a choice with no compass shift, or a shift that cannot move her further, records nothing', () => {
    const state = fresh();
    decide(state, { type: 'region', index: 'approval', delta: 2, regions: ['mognagna'] }, { type: 'flag', name: 'x', op: '=', value: true });
    expect(state.compassImpulses ?? []).toHaveLength(0);
    state.compass.ECON = 10;
    decide(state, { type: 'compass', axis: 'ECON', delta: 2 });
    expect(state.compassImpulses ?? []).toHaveLength(0);
  });

  it('a real choice does it: the progressive tax reform at 4.2 is an ECON and a WELF impulse', () => {
    const { game } = runRoute({ until: 4.2, picks: { 'p3-tax-reform': [/here's what we'll propose/i, /higher taxes on high incomes/i] } });
    const impulses = (game.state.compassImpulses ?? []).filter(impulse => impulse.turn === game.state.turnIndex - 1);
    expect(impulses.find(impulse => impulse.axis === 'ECON')).toMatchObject({ delta: 2 });
    expect(impulses.find(impulse => impulse.axis === 'WELF')).toMatchObject({ delta: 1 });
    expect(impulses.find(impulse => impulse.axis === 'ECON')!.regions).toHaveLength(5);
  });
});

describe('The states answer the result on that axis', () => {
  it('a statist move followed by falling living conditions moves the state toward the market, on ECON only', () => {
    const state = fresh();
    const before = Object.fromEntries(REGIONS.map(id => [id, compassOf(state, id)]));
    decide(state, { type: 'compass', axis: 'ECON', delta: 2 });
    for (let i = 0; i < T.responseWindow; i++) turn(state, { ibicui: { col: -0.2 } });
    const after = compassOf(state, 'ibicui');
    expect(after.ECON).toBeLessThan(before.ibicui!.ECON);
    for (const axis of AXES) if (axis !== 'ECON') expect(after[axis]).toBe(before.ibicui![axis]);
    // the states with a flat result did not move at all
    for (const id of REGIONS) if (id !== 'ibicui') expect(compassOf(state, id)).toEqual(before[id]);
    expect(compassTravel(state, 'ibicui', 'ECON')).toBeCloseTo(after.ECON - before.ibicui!.ECON);
  });

  it('the same move followed by a good result moves the state toward her', () => {
    const state = fresh();
    const before = compassOf(state, 'ibicui');
    decide(state, { type: 'compass', axis: 'ECON', delta: 2 });
    for (let i = 0; i < T.responseWindow; i++) turn(state, { ibicui: { col: 0.2 } });
    const after = compassOf(state, 'ibicui');
    expect(after.ECON).toBeGreaterThan(before.ECON);
    expect(Math.abs(state.compass.ECON - after.ECON)).toBeLessThan(Math.abs(state.compass.ECON - before.ECON));
    for (const axis of AXES) if (axis !== 'ECON') expect(after[axis]).toBe(before[axis]);
  });

  it('a market move mirrors it: a good result takes the state toward the market, a bad one toward the state side', () => {
    const good = fresh(), bad = fresh();
    const start = compassOf(good, 'tapira').ECON;
    for (const state of [good, bad]) decide(state, { type: 'compass', axis: 'ECON', delta: -2 });
    for (let i = 0; i < T.responseWindow; i++) { turn(good, { tapira: { col: 0.2 } }); turn(bad, { tapira: { col: -0.2 } }); }
    expect(compassOf(good, 'tapira').ECON).toBeLessThan(start);
    expect(compassOf(bad, 'tapira').ECON).toBeGreaterThan(start);
    expect(start - compassOf(good, 'tapira').ECON).toBeCloseTo(compassOf(bad, 'tapira').ECON - start);
  });

  it('a good result never takes a state past where she stands; a state already beyond her stays', () => {
    // Mognagna is far on the welfare side (+7); she moves one step that way and the result there is good
    const state = fresh();
    const before = compassOf(state, 'mognagna');
    decide(state, { type: 'compass', axis: 'WELF', delta: 1 });
    for (let i = 0; i < T.responseWindow; i++) turn(state, { mognagna: { col: 2 } });
    expect(compassOf(state, 'mognagna')).toEqual(before);
    // a state just behind her comes toward her, and stops where she stands however good the result
    const behind = fresh();
    behind.regions.tapira!.compass = { ...behind.regions.tapira!.compass!, WELF: 0.4 };
    decide(behind, { type: 'compass', axis: 'WELF', delta: 1 });
    for (let i = 0; i < T.responseWindow; i++) turn(behind, { tapira: { col: 5 } });
    expect(compassOf(behind, 'tapira').WELF).toBeCloseTo(behind.compass.WELF);
    // a bad result in the state beyond her still moves it the opposite way
    const sour = fresh();
    decide(sour, { type: 'compass', axis: 'WELF', delta: 1 });
    for (let i = 0; i < T.responseWindow; i++) turn(sour, { mognagna: { col: -2 } });
    expect(compassOf(sour, 'mognagna').WELF).toBeLessThan(before.WELF);
  });

  it('output counts as well as living conditions', () => {
    const state = fresh();
    const before = compassOf(state, 'tekoku').ECON;
    decide(state, { type: 'compass', axis: 'ECON', delta: 2 });
    for (let i = 0; i < T.responseWindow; i++) turn(state, { tekoku: { output: -3 } });
    expect(compassOf(state, 'tekoku').ECON).toBeLessThan(before);
    expect(stateResult(state.regions.tekoku!, state.regions.tekoku!, 4)).toBeCloseTo(-T.responseOutput * T.responseOutputReference * 4);
  });

  it('no decision on an axis means no drift on it, whatever the results', () => {
    const state = fresh();
    const before = Object.fromEntries(REGIONS.map(id => [id, compassOf(state, id)]));
    for (let i = 0; i < 6; i++) turn(state, { ibicui: { col: -3, output: -5 }, mognagna: { col: 4, output: 6 } });
    for (const id of REGIONS) expect(compassOf(state, id)).toEqual(before[id]);
    // and a decision on one axis leaves every other axis where it was, in every state
    decide(state, { type: 'compass', axis: 'FORCE', delta: 1 });
    for (let i = 0; i < T.responseWindow; i++) turn(state, { ibicui: { col: -3 }, ibira: { col: 4 } });
    for (const id of REGIONS) for (const axis of AXES) if (axis !== 'FORCE') expect(compassOf(state, id)[axis]).toBe(before[id]![axis]);
    expect(compassOf(state, 'ibira').FORCE).toBeGreaterThan(before.ibira!.FORCE);
    expect(compassOf(state, 'ibicui').FORCE).toBeLessThan(before.ibicui!.FORCE);
  });

  it('a flat result does nothing', () => {
    const state = fresh();
    const before = compassOf(state, 'tekoku');
    decide(state, { type: 'compass', axis: 'WELF', delta: 2 });
    for (let i = 0; i < T.responseWindow; i++) turn(state, { tekoku: { col: T.responseTolerance / T.responseWindow / 2 } });
    expect(compassOf(state, 'tekoku')).toEqual(before);
  });

  it('the answer is in proportion to the size of her move and of the result', () => {
    const quarter = T.responseResultCap / 4;
    const moved = (delta: number, col: number) => {
      const state = fresh();
      const before = compassOf(state, 'tekoku').WELF;
      decide(state, { type: 'compass', axis: 'WELF', delta });
      turn(state, { tekoku: { col } });
      return compassOf(state, 'tekoku').WELF - before;
    };
    expect(moved(1, quarter)).toBeCloseTo(T.responseRate / 4);
    expect(moved(2, quarter)).toBeCloseTo(2 * moved(1, quarter));
    expect(moved(1, 2 * quarter)).toBeCloseTo(2 * moved(1, quarter));
    expect(moved(1, -quarter)).toBeCloseTo(-moved(1, quarter));
    // a result beyond the cap answers at full strength and no more
    expect(moved(1, 50)).toBeCloseTo(T.responseRate);
  });

  it('the states answer for a short window only, and only the states the decision affects', () => {
    const state = fresh();
    state.compass.IDEN = 2;
    recordCompassImpulse(state, 'IDEN', 2, ['ibicui']);
    const mognagna = compassOf(state, 'mognagna');
    for (let i = 0; i < T.responseWindow; i++) turn(state, { ibicui: { col: 0.2 }, mognagna: { col: 0.2 } });
    const settled = compassOf(state, 'ibicui').IDEN;
    expect(settled).toBeGreaterThan(-7);
    expect(state.compassImpulses).toHaveLength(0);
    expect(compassOf(state, 'mognagna')).toEqual(mognagna);
    for (let i = 0; i < 3; i++) turn(state, { ibicui: { col: 5 } });
    expect(compassOf(state, 'ibicui').IDEN).toBe(settled);
  });

  it('a state that left the country no longer answers', () => {
    const state = fresh();
    const before = compassOf(state, 'tekoku');
    decide(state, { type: 'compass', axis: 'IDEN', delta: 2 });
    state.flags.tekoku_external_jurisdiction = 'independent';
    for (let i = 0; i < T.responseWindow; i++) turn(state, { tekoku: { col: -3 } });
    expect(compassOf(state, 'tekoku')).toEqual(before);
  });
});

describe('The bound', () => {
  it('a state never travels more than the bound on one axis in a term, so no decision flips a region', () => {
    const state = fresh();
    const before = compassOf(state, 'ibicui');
    // far more and far larger moves than a term holds, each followed by the best possible result
    for (let i = 0; i < 40; i++) {
      state.compass.ECON = 5;
      decide(state, { type: 'compass', axis: 'ECON', delta: 5 });
      turn(state, { ibicui: { col: 10 } });
    }
    const travelled = compassOf(state, 'ibicui').ECON - before.ECON;
    expect(travelled).toBeCloseTo(T.responseBound);
    expect(compassTravel(state, 'ibicui', 'ECON')).toBeCloseTo(T.responseBound);
    expect(T.responseBound).toBeLessThanOrEqual(20 / 3);
    // one decision alone, with the best result for the whole window, moves a state by no more than her own move
    const one = fresh();
    const start = compassOf(one, 'ibicui').ECON;
    decide(one, { type: 'compass', axis: 'ECON', delta: 2 });
    for (let i = 0; i < 10; i++) turn(one, { ibicui: { col: 10 } });
    expect(compassOf(one, 'ibicui').ECON - start).toBeCloseTo(2 * T.responseRate * T.responseWindow);
    expect(T.responseRate * T.responseWindow).toBeLessThanOrEqual(1);
    expect(compassOf(one, 'ibicui').ECON).toBeLessThan(0); // Ibicuí started at -4: still on the market side
  });

  it('the bound holds in both directions and the compass stays on the axis', () => {
    // bad results, again and again, after moves toward less welfare: the states move the other way
    const up = fresh();
    for (let i = 0; i < 40; i++) {
      up.compass.WELF = 0;
      decide(up, { type: 'compass', axis: 'WELF', delta: -5 });
      turn(up, { mognagna: { col: -10 }, tapira: { col: -10 } });
    }
    // Mognagna started at +7: it stops at the end of the axis; Tapira started at -3: it stops at the bound
    expect(compassOf(up, 'mognagna').WELF).toBe(10);
    expect(compassTravel(up, 'mognagna', 'WELF')).toBeCloseTo(3);
    expect(compassTravel(up, 'tapira', 'WELF')).toBeCloseTo(T.responseBound);
    expect(compassOf(up, 'tapira').WELF).toBeCloseTo(-3 + T.responseBound);
    const down = fresh();
    for (let i = 0; i < 40; i++) {
      down.compass.WELF = 0;
      decide(down, { type: 'compass', axis: 'WELF', delta: 5 });
      turn(down, { tapira: { col: -10 } });
    }
    expect(compassTravel(down, 'tapira', 'WELF')).toBeCloseTo(-T.responseBound);
    expect(compassOf(down, 'tapira').WELF).toBeCloseTo(-3 - T.responseBound);
  });
});

describe('Across a whole term', () => {
  it('states move only on axes Lara moved on, and stay inside the bound', () => {
    const origin = fresh();
    const { game } = runRoute({ picks: { 'p3-tax-reform': [/here's what we'll propose/i, /higher taxes on high incomes/i] } });
    const state = game.state;
    let moved = 0;
    for (const id of REGIONS) for (const axis of AXES as readonly Axis[]) {
      const travel = state.regions[id]!.compass![axis] - origin.regions[id]!.compass![axis];
      expect(Math.abs(travel)).toBeLessThanOrEqual(T.responseBound + 1e-9);
      expect(travel).toBeCloseTo(compassTravel(state, id, axis));
      // an axis she never left is an axis no state moved on
      if (state.compass[axis] === origin.compass[axis] && !state.flags['response.' + id + '.' + axis]) expect(travel).toBe(0);
      if (travel) moved++;
    }
    expect(moved).toBeGreaterThan(0);
  });
});
