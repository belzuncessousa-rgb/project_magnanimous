// Reproducible story outcomes. Each game carries a seed; a named outcome is drawn once from it and kept in
// `flags['roll.<name>']`, so reloading a save before (or after) the result never changes it.
import type { GameState } from './types';

/** FNV-1a, 32-bit. */
export function hashString(text: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/** One mulberry32 step: a uniform value in [0, 1) for a 32-bit input. */
function unit(input: number): number {
  let t = (input + 0x6d2b79f5) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** A fresh seed for a new game. */
export function newSeed(): number {
  return Math.floor(Math.random() * 4294967296) >>> 0;
}

/**
 * Give a save without a seed (written before seeds existed) a stable one. It is derived from the save's own contents,
 * so loading the same file always yields the same seed; once saved again, it is kept.
 */
export function ensureSeed(state: GameState): number {
  if (typeof state.seed !== 'number') {
    state.seed = hashString(`${state.dateLabel}|${state.turnIndex}|${state.completedScenes.join(',')}`);
  }
  return state.seed;
}

/** The named outcome's value in [0, 1), drawn from the game's seed the first time it is asked for. */
export function storyRoll(state: GameState, name: string): number {
  const key = 'roll.' + name;
  const kept = state.flags[key];
  if (typeof kept === 'number') return kept;
  const value = unit(ensureSeed(state) ^ hashString(name));
  state.flags[key] = value;
  return value;
}
