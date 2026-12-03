// What cutting the security ministries does (author's ruling, 2 December 2026; docs/story/arcs/_REVISION.md section 11).
// "Cut" is the bottom budget level, below the one every ministry starts at; a budget left alone triggers none of this.
//   Intelligence cut: +1 on the barracks meter, and with low order in the capital's state an ordinary person reaches the President;
//   Intelligence at its full level: -1 on the barracks meter;
//   Justice cut: the government's corruption grows and part of it is seen; it moves neither the meter nor the palace chain.
import { describe, expect, it } from 'vitest';
import { content } from './harness';
import { Game } from '../../src/game/game';
import { crisisPressure } from '../../src/core/crisis';
import { test as holds } from '../../src/core/query';
import { survivalCounter } from '../../src/game/security';
import { exposureSources } from '../../src/game/election';
import { graft, integrityTurn } from '../../src/game/integrity';
import { TUNING } from '../../src/core/tuning';

const crisis = (id: string) => content.crises.find(c => c.id === id)!;
function gameAt(chapter: number, turn: number, flags: Record<string, string | number | boolean> = {}): Game {
  const game = Game.newGame(content);
  game.state.chapter = chapter;
  game.state.turn = turn;
  game.state.turnIndex = (chapter - 1) * 3 + (turn - 1);
  Object.assign(game.state.flags, flags);
  return game;
}
const weak = (game: Game) => { for (const region of Object.values(game.state.regions)) region.approval = 30; return game; };
const order = (game: Game, value: number) => { game.state.regions.mognagna!.stability = value; return game; };

describe('Cutting the security ministries', () => {
  it('Intelligence moves the barracks meter by one either way; Justice does not move it', () => {
    const meter = (flags: Record<string, string>) => crisisPressure(gameAt(6, 1, flags).state, crisis('civilian_authority'));
    const low = meter({ 'budget.intelligence': 'low' });
    expect(meter({ 'budget.intelligence': 'cut' })).toBeCloseTo(low + 1);
    expect(meter({ 'budget.intelligence': 'regular' })).toBeCloseTo(low - 1);
    expect(meter({ 'budget.intelligence': 'low', 'budget.justice': 'cut' })).toBeCloseTo(low);
  });

  it('an ordinary person reaches a weak president only with Intelligence cut and order low in the capital\'s state', () => {
    const first = crisis('palace_incident'), second = crisis('palace_incident_return'), last = crisis('palace_incident_last');
    const cut = { 'budget.intelligence': 'cut' };
    expect(holds(order(weak(gameAt(5, 2, cut)), 55).state, first.when)).toBe(true);
    // the budget left where it starts, order as it starts, or an ordinary government: nothing
    expect(holds(order(weak(gameAt(5, 2, { 'budget.intelligence': 'low' })), 55).state, first.when)).toBe(false);
    expect(holds(weak(gameAt(5, 2, cut)).state, first.when)).toBe(false);
    const steady = order(gameAt(5, 2, cut), 55);
    for (const region of Object.values(steady.state.regions)) region.approval = 60;
    steady.state.actors.pm!.loyalty = 2;
    expect(holds(steady.state, first.when)).toBe(false);
    // the second comes from chapter 7, after the final allocation of 6.2, and restoring the service closes the door
    const after = (chapter: number, flags: Record<string, string>) => {
      const game = order(weak(gameAt(chapter, 1, flags)), 55);
      game.state.completedScenes.push('term-palace-incident');
      return game;
    };
    expect(holds(after(6, cut).state, second.when)).toBe(false);
    expect(holds(after(7, cut).state, second.when)).toBe(true);
    expect(holds(after(7, { 'budget.intelligence': 'regular' }).state, second.when)).toBe(false);
    // the last link is the cartels' alone
    const third = after(7, cut);
    third.state.completedScenes.push('term-palace-return');
    third.state.actors.cartels!.capacity = 80;
    expect(holds(third.state, last.when)).toBe(false);
  });

  it('the monitoring unit is a safeguard of the palace chain while the service is funded', () => {
    const base = survivalCounter(gameAt(5, 1).state);
    expect(survivalCounter(gameAt(5, 1, { 'initiative.domestic_monitoring': true }).state)).toBe(base + 1);
    expect(survivalCounter(gameAt(5, 1, { 'initiative.domestic_monitoring': true, 'budget.intelligence': 'cut' }).state)).toBe(base - 1);
  });

  it('a cut Justice lets graft grow while the cut lasts, part of it is seen, and restoring the ministry lets it fall', () => {
    const I = TUNING.integrity;
    const game = gameAt(3, 1, { 'budget.justice': 'cut', first_budget_signed: true });
    integrityTurn(game.state);
    // it drifts: a quarter of a point a turn toward where a Justice total cut to nothing leaves it
    expect(graft(game.state)).toBeCloseTo(I.drift);
    expect(exposureSources(game.state).talk).toBe(0);
    for (let i = 0; i < 40; i++) integrityTurn(game.state);
    expect(graft(game.state)).toBeCloseTo(I.justice.cut!);
    // no deed was recorded: the scenes' own count is untouched
    expect(game.state.flags.corruption ?? 0).toBe(0);
    // one tolerated deed on top of it and it is in plain sight without any case
    game.state.flags.corruption = 1;
    expect(graft(game.state)).toBeGreaterThanOrEqual(I.talkFrom);
    expect(exposureSources(game.state).talk).toBe(I.talk);
    // restored: it falls back to the deed
    game.state.flags['budget.justice'] = 'regular';
    for (let i = 0; i < 40; i++) integrityTurn(game.state);
    expect(graft(game.state)).toBeCloseTo(1);
    // a budget never touched does nothing before the first signature
    const untouched = gameAt(3, 1);
    for (let i = 0; i < 12; i++) integrityTurn(untouched.state);
    expect(graft(untouched.state)).toBe(0);
  });
});
