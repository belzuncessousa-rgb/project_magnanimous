// BAL-02 experiment A (docs/collab/BAL-02-RESULTS.md): the shortfall forecast. How many turns the cash on hand lasts at
// the flows already committed, so that a scene can warn before the last window in which a plan can still change.
// Data only: nothing here moves money, a meter or a rest value. Written at every turn start once the first budget is
// signed (term-story.ts prepareStoryTurn):
//   fiscal_net_turn      the money a turn leaves at today's flows (bn; negative is a deficit)
//   fiscal_shortfall_in  whole turns before the cash cannot pay what falls due (0: this turn; 99: not at these flows)
// The flows are the engine's own: formulaFC (taxes and ownership income less the cost of the state and the transfers to
// the states), the interest and principal due, the signed department totals and the upkeep of the operating projects.
// What is already overdue is owed first (core/arrears.ts), so it comes off the cash before the count.
import { arrears } from '../core/arrears';
import { PROJECT_SLOTS, projectFactor } from '../core/control';
import { debtInterestDue, formulaFC, scheduledDebtPrincipal } from '../core/turn';
import type { GameState } from '../core/types';
import { PROJECT_UPKEEP } from './term';

export const NO_SHORTFALL = 99;

export function turnNet(state: GameState): number {
  let upkeep = 0;
  for (const slot of PROJECT_SLOTS) upkeep += (PROJECT_UPKEEP[Number(state.flags['project' + slot + '_operating'])] ?? 0) * projectFactor(state, slot, 'upkeepShare');
  return formulaFC(state) - debtInterestDue(state) - scheduledDebtPrincipal(state) - Number(state.flags.budget_signed_total ?? 0) - upkeep;
}

export function shortfallForecast(state: GameState): { net: number; turns: number } {
  const net = turnNet(state);
  const cash = state.resources.FC - arrears(state);
  if (cash <= 0) return { net, turns: 0 };
  return { net, turns: net >= 0 ? NO_SHORTFALL : Math.min(NO_SHORTFALL, Math.floor(cash / -net)) };
}

export function writeShortfallForecast(state: GameState): void {
  if (!state.flags.first_budget_signed || state.flags.term_ending) return;
  const { net, turns } = shortfallForecast(state);
  state.flags.fiscal_net_turn = Math.round(net * 10) / 10;
  state.flags.fiscal_shortfall_in = turns;
}
