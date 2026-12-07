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

/** BAL-03: the rates each direction of the tax reform writes when it passes whole (content/scenes/p3/p3-tax-reform.md,
 *  `applied`). Kept here only to read the forecast before the vote; the scene remains what changes the rates. */
export const REFORM_RATES: Record<number, { domestic: number; trade: number }> = {
  1: { domestic: 0.02, trade: 0 }, 2: { domestic: -0.02, trade: -0.01 }, 3: { domestic: 0.01, trade: 0 },
};

/** Written at every turn start and again after every scene (BAL-03: spending in a scene shows in the same turn):
 *  fiscal_forecast_turn is the turn index of the last refresh. Before the tax reform is voted, in chapter 4 up to its
 *  sitting, the forecast is also written for each direction passing whole: fiscal_shortfall_if_reform.d<n>. */
export function writeShortfallForecast(state: GameState): void {
  const f = state.flags;
  if (!f.first_budget_signed || f.term_ending) return;
  const { net, turns } = shortfallForecast(state);
  f.fiscal_net_turn = Math.round(net * 10) / 10;
  f.fiscal_shortfall_in = turns;
  f.fiscal_forecast_turn = state.turnIndex;
  const open = state.chapter === 4 && state.turn <= 2 && f['vote.tax_reform'] === undefined && f.tax_direction === undefined;
  // the reform's forecast is for the decision only: it goes once the direction is chosen or the sitting has passed
  if (!open) for (const d of Object.keys(REFORM_RATES)) delete f['fiscal_shortfall_if_reform.d' + d];
  if (open) {
    for (const [d, r] of Object.entries(REFORM_RATES)) {
      const { domestic, trade } = state.taxes;
      state.taxes.domestic = domestic + r.domestic;
      state.taxes.trade = trade + r.trade;
      try { f['fiscal_shortfall_if_reform.d' + d] = shortfallForecast(state).turns; } finally { state.taxes.domestic = domestic; state.taxes.trade = trade; }
    }
  }
}
