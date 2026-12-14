import { nationalAvg } from './query';
import type { GameState } from './types';

export const WONDERFUL = 62;
export const BIG_STICK = 52.6; // 40 + 18 funded ticks at 0.4 + 0.3

/** One grant per campaign, dated with the closing turn even across a save and reload. */
export function grant(s: GameState, id: string) {
  s.flags['achievement.' + id] ??= s.turnIndex;
}

/** Observe actual changes, including a temporary high within a scene. Retain old save markers. */
export function rememberHighs(s: GameState) {
  const f = s.flags;
  if (f.achievements_closed) return;
  const approval = nationalAvg(s, 'approval');
  const prowess = s.nation.militaryProwess ?? 0;
  f['peak.approval'] = Math.max(Number(f['peak.approval'] ?? 0), approval);
  f['peak.prowess'] = Math.max(Number(f['peak.prowess'] ?? 0), prowess);
  if (approval >= 85) f['peak.approval85'] = true;
  if (prowess > 90) f['peak.prowess90'] = true;
  if (approval >= WONDERFUL || f['peak.approval85']) grant(s, 'wonderful');
}
