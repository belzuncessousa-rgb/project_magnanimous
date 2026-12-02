// The debt crisis (content/crises.json `debt_crisis`, scene `term-crisis-debt`): what happens the turn it fires and
// what each answer to it does. The lasting part is not here: it is the debt meter (src/core/fiscal.ts), which carries
// the downgrade for the rest of the term (`debt_downgrade`) in the rate, in investment and in every state's order and
// approval.
import { applyEffect } from '../core/effects';
import { TUNING } from '../core/tuning';
import type { GameState } from '../core/types';
import { suspendPayments } from './chapter-five';

/** The turn the crisis fires: one shock to approval and order in every state and to the business sector's opinion.
 *  They drift back toward rest values that the meter now holds lower. Output takes the ordinary crisis shock and drag
 *  (growth.ts). */
export function debtCrisisFired(state: GameState, fired: readonly string[]): void {
  if (!fired.includes('debt_crisis') || state.flags.debt_crisis_shock) return;
  const S = TUNING.debt.meter.crisisShock;
  state.flags.debt_crisis_shock = true;
  state.flags.debt_crisis_turn = state.turnIndex;
  applyEffect(state, { type: 'region', regions: 'all', index: 'approval', delta: S.approval });
  applyEffect(state, { type: 'region', regions: 'all', index: 'stability', delta: S.stability });
  if (state.actors.business) applyEffect(state, { type: 'actor', actor: 'business', stat: 'loyalty', delta: S.business });
}

/** After `term-crisis-debt`: the answer chosen (`debt_crisis_response`). */
export function finishDebtCrisis(state: GameState, id: string): void {
  const f = state.flags;
  if (id !== 'term-crisis-debt' || f.debt_crisis_applied) return;
  f.debt_crisis_applied = true;
  if (f.debt_crisis_response === 'rescue') {
    // the Fund lends once, against its whole list: enough to clear what is overdue and a little over
    const loan = Math.ceil(Number(f.arrears ?? 0) + TUNING.debt.meter.rescueCushion);
    state.nation.debt = (state.nation.debt ?? 0) + loan;
    state.resources.FC += loan;
    f.debt_rescue = loan;
    f.debt_borrowed_amount = Number(f.debt_borrowed_amount ?? 0) + loan;
  }
  if (f.debt_crisis_response === 'suspend') suspendPayments(state);
}
