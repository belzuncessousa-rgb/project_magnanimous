// Celia's health (personal-arc dossier): one prepared roll at the start of 6.2, and a version in which she lives.
// Nothing here is shown to the player. The scene that follows a death is `personal-celia-farewell` (6.3).
import { storyRoll } from '../core/rng';
import type { GameState } from '../core/types';

export const CELIA_TUNING = {
  /** below this risk she lives, whatever the roll: a daughter who went to the hospital, or an ordinary Health total */
  riskFrom: 3,
  /** chance at `riskFrom`, the step per point above it, and the ceiling */
  floor: 0.05,
  step: 0.1,
  ceiling: 0.35,
};

/** What the term did to her care, in points. Each term is a decision somebody in her life can name. */
export function celiaRisk(state: GameState): number {
  const f = state.flags;
  let risk = 0;
  if (f['budget.health'] === 'cut') risk += 2;
  if (f.celia_specialist_priority_status === 3) risk += 1;
  if (!f.celia_ride_arrangement && f.celia_move_offer_status !== 3) risk += 1;
  if (!f['initiative.public_health']) risk += 1;
  if (f.celia_doctor) risk -= 1;
  if (f.celia_private_care_intent || f.celia_move_offer_status === 3) risk -= 1;
  // two later decisions about her care, each named afterwards by a person: the care paid for at the year-end
  // (p3-year-end, 4.3) and the physician Lucas Belzens sent (p3-celia-ill, 4.2)
  if (f.celia_private_care_paid) risk -= 1;
  if (f.lucas_favour === 'accepted') risk -= 1;
  if (Number(f.celia_visits ?? 0) >= 2) risk -= 1;
  if (f.seen_celia_ill) risk -= 1;
  return risk;
}

export function celiaChance(state: GameState): number {
  const T = CELIA_TUNING;
  const risk = celiaRisk(state);
  return risk < T.riskFrom ? 0 : Math.min(T.ceiling, T.floor + T.step * (risk - T.riskFrom));
}

/** At the start of 6.2, once: `celia_died` when she was ill (4.2) and the roll falls under the chance. */
export function celiaTurn(state: GameState): void {
  const f = state.flags;
  if (f.celia_health_rolled || f.term_ending) return;
  if (!(state.chapter === 6 && state.turn === 2)) return;
  f.celia_health_rolled = true;
  if (!f.celia_ill) return;
  const chance = celiaChance(state);
  if (chance > 0 && storyRoll(state, 'celia_health') < chance) f.celia_died = true;
}
