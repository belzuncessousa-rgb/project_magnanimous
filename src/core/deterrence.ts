// Deterrence (author, 2 December 2026: strength should deter, provocation should provoke).
// Kunasai's armed forces have a strength (nation.militaryProwess; content/world.json `military`). The Defense total
// and the military research institute build it or let it run down (content/ministries.json, `[nation military ...]`).
// What it gained or lost since inauguration day comes off, or is added to, where each neighbour's aggressiveness
// rests. Provocations are a different thing: the scenes' tokens that move the same rest value directly.
import { TUNING, clamp } from './tuning';
import type { Country, GameState } from './types';

/** What Kunasai's strength takes off a neighbour's readiness to act against it. Positive when the armed forces are
 *  stronger than on inauguration day, negative when they are weaker (weakness invites). It counts in full against a
 *  neighbour no stronger than Kunasai and less against a stronger one. */
export function deterrence(state: GameState, c: Country): number {
  const D = TUNING.nationStats.deterrence, n = state.nation;
  if (n.militaryProwess === undefined || n.baseProwess === undefined || c.context) return 0;
  const reach = c.military > 0 ? Math.min(1, n.militaryProwess / c.military) : 1;
  return clamp((n.militaryProwess - n.baseProwess) * D.perPoint * reach, -D.cap, D.cap);
}

/** Where a neighbour's aggressiveness rests: what events and provocations made of it, less what strength deters. */
export function aggressivenessRV(state: GameState, c: Country): number {
  return c.base.aggressiveness - deterrence(state, c);
}
