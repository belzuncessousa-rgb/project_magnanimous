import { describe, expect, it } from 'vitest';
import { content } from './harness';
import { Game } from '../../src/game/game';
import { storyRoll } from '../../src/core/rng';
import type { GameState } from '../../src/core/types';

/** A game at the start of Chapter 5 with the Veldra debate open and the council not yet decided. */
function beforeCouncil(position?: 'support' | 'oppose'): Game {
  const game = Game.newGame(content);
  const { state } = game;
  Object.assign(state.flags, { veldra_public_debate: true });
  if (position) Object.assign(state.flags, { veldra_name_position: position, veldra_statement_published: true });
  state.chapter = 4;
  state.turn = 3;
  return game;
}

/** Advance into Chapter 5, where the council decides. */
function council(game: Game): unknown {
  game.state.chapter = 5;
  game.state.turn = 1;
  game.state.turnIndex++;
  game.startTurn();
  return game.state.flags.veldra_council_result;
}

const save = (state: GameState) => JSON.parse(JSON.stringify(state)) as GameState;

describe('Story outcomes are drawn from a saved per-game seed', () => {
  it('a new game carries a seed, and a named roll is stable and independent of other names', () => {
    const { state } = Game.newGame(content);
    expect(typeof state.seed).toBe('number');
    const first = storyRoll(state, 'veldra_council');
    expect(storyRoll(state, 'veldra_council')).toBe(first);
    expect(state.flags['roll.veldra_council']).toBe(first);
    expect(storyRoll(state, 'arenza_election')).not.toBe(first);
  });

  it('reloading a save made before the council gives the same result every time', () => {
    for (let i = 0; i < 20; i++) {
      const game = beforeCouncil();
      const file = save(game.state);
      const original = council(game);
      const reloadA = council(Game.fromState(content, save(file)));
      const reloadB = council(Game.fromState(content, save(file)));
      expect(reloadA).toBe(original);
      expect(reloadB).toBe(original);
    }
  });

  it('an older save without a seed gets a stable one from its own contents, kept on the next save', () => {
    const game = beforeCouncil();
    const file = save(game.state);
    delete file.seed;
    const a = Game.fromState(content, save(file));
    const b = Game.fromState(content, save(file));
    expect(typeof a.state.seed).toBe('number');
    expect(a.state.seed).toBe(b.state.seed);
    expect(council(a)).toBe(council(b));
    expect(save(a.state).seed).toBe(a.state.seed);
  });

  it('a result already drawn survives a reload even if the seed changes', () => {
    const game = beforeCouncil();
    const result = council(game);
    const file = save(game.state);
    file.seed = (file.seed! + 1) >>> 0;
    const reloaded = Game.fromState(content, file);
    expect(reloaded.state.flags.veldra_council_result).toBe(result);
    expect(storyRoll(reloaded.state, 'veldra_council')).toBe(game.state.flags['roll.veldra_council']);
  });

  it.each([
    [0.39, undefined, 'failed'], [0.4, undefined, 'held'], [0.59, undefined, 'held'], [0.6, undefined, 'passed'],
    [0.55, 'support', 'passed'], [0.45, 'oppose', 'failed'], [0.65, 'oppose', 'held'],
  ] as const)('Veldra bands are unchanged: roll %s, published %s → %s', (roll, position, result) => {
    const game = beforeCouncil(position);
    game.state.flags['roll.veldra_council'] = roll;
    expect(council(game)).toBe(result);
  });

  it.each([[0.49, 'arguedas'], [0.5, 'leiva']] as const)('Arenza band is unchanged: roll %s → %s', (roll, winner) => {
    const game = Game.newGame(content);
    Object.assign(game.state.flags, { arenza_terms: 'signed', 'roll.arenza_election': roll });
    game.state.chapter = 7;
    game.state.turn = 1;
    game.startTurn();
    expect(game.state.flags.arenza_election_certified).toBe(winner);
  });

  it('across many games the unpublished council keeps its 40/20/40 split', () => {
    const counts: Record<string, number> = { failed: 0, held: 0, passed: 0 };
    const runs = 2000;
    for (let i = 0; i < runs; i++) counts[String(council(beforeCouncil()))]!++;
    expect(counts.failed! / runs).toBeGreaterThan(0.35);
    expect(counts.failed! / runs).toBeLessThan(0.45);
    expect(counts.held! / runs).toBeGreaterThan(0.16);
    expect(counts.held! / runs).toBeLessThan(0.24);
    expect(counts.passed! / runs).toBeGreaterThan(0.35);
    expect(counts.passed! / runs).toBeLessThan(0.45);
  });
});
