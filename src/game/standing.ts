// Standing conditions (author, 2 December 2026: a lasting consequence is a term of a rest value, or a general rule
// reading a simulated quantity; a one-off event is a shock that drifts back).
//
// A standing condition is something that is true for a while: a seat schedule in force, a concession's terms, the
// cartels' order, a strike nobody settled, users paying for the clinic. While it is true it holds a level on one
// index of a state (a rest value for approval and stability; the stock itself for infrastructure, health and
// household income) or on a sector's opinion. `hold` moves the index by the difference between the level the
// condition asks for now and the level it last applied, and remembers it in a flag: so a condition that deepens,
// eases or ends moves exactly what it put there, and nothing is ever added twice.
import { applyEffect } from '../core/effects';
import type { GameState, RegionIndex } from '../core/types';

/** Hold `level` on a state's index for as long as the caller keeps asking for it; 0 gives back what was held. */
export function hold(state: GameState, key: string, region: string, index: RegionIndex, level: number): void {
  if (!state.regions[region]) return;
  const flag = 'standing.' + key + '.' + index + '.' + region;
  const applied = Number(state.flags[flag] ?? 0);
  if (Math.abs(level - applied) < 1e-9) return;
  applyEffect(state, { type: 'region', regions: [region], index, delta: level - applied, rv: true });
  if (level) state.flags[flag] = level; else delete state.flags[flag];
}

/** The same for a sector's or a person's opinion (its rest value moves, and the opinion with it). */
export function holdOpinion(state: GameState, key: string, actor: string, level: number): void {
  if (!state.actors[actor]) return;
  const flag = 'standing.' + key + '.opinion.' + actor;
  const applied = Number(state.flags[flag] ?? 0);
  if (Math.abs(level - applied) < 1e-9) return;
  applyEffect(state, { type: 'actor', actor, stat: 'loyalty', delta: level - applied, rv: true });
  if (level) state.flags[flag] = level; else delete state.flags[flag];
}

/** What a condition currently holds on a state's index (0 when nothing). */
export function held(state: GameState, key: string, region: string, index: RegionIndex): number {
  return Number(state.flags['standing.' + key + '.' + index + '.' + region] ?? 0);
}
