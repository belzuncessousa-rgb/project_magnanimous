// The Fund's conditions at the green case (great-powers-debt dossier; economy-state T: "fund_conditions blocks high
// tiers"). A loan drawn on the Fund's standard terms (`fund_conditions`, written at 2.3 by `term-debt`, lifted or kept
// at 5.1 by `term-debt-second`) caps new spending while it runs: at the mid-term window (5.1) and the final allocation
// (6.2) no department may be raised to an expanded total. What was already expanded stays. Kept free of imports from
// the rest of src/game so that term.ts can call it.
import type { GameState } from '../core/types';

/** The first department these totals would raise to an expanded total while the Fund's conditions hold, or null. */
export function fundConditionsBlock(state: GameState, choices: Record<string, { tier: string } | undefined>): string | null {
  if (!state.flags.fund_conditions) return null;
  for (const [ministry, choice] of Object.entries(choices)) {
    if (choice?.tier === 'high' && state.flags['budget.' + ministry] !== 'high') return ministry;
  }
  return null;
}

export const FUND_REFUSAL_TEXT = "The Fund's conditions allow no expanded total while its loan runs";
