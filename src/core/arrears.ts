// Arrears ledger: obligations the Treasury could not pay from cash on hand.
// An unpaid amount is carried forward once (no interest, no compounding). Repayment is recorded only when cash clears,
// and only when the story has instructed settlement (flags.arrears_settlement = 'pay'). The forecast, collection and
// handover read the same flags:
//   arrears                  - outstanding balance
//   arrears.<source>         - outstanding by source ('departments', 'debt', 'state')
//   arrears_incurred_total   - everything ever carried into the ledger
//   arrears_repaid_total     - everything repaid from cleared cash
//   arrears_last_turn        - turn index of the latest shortfall
import type { GameState } from './types';

const num = (v: unknown) => (typeof v === 'number' ? v : 0);

export function arrears(state: GameState): number {
  return num(state.flags.arrears);
}

/** Cash the Treasury can commit after the outstanding arrears. */
export function availableFC(state: GameState): number {
  return state.resources.FC - arrears(state);
}

/** Pay `amount` from cash; whatever cash cannot cover goes into the ledger once, under `source`. */
export function chargeObligation(state: GameState, amount: number, source: string): void {
  if (amount <= 0) return;
  const paid = Math.min(Math.max(0, state.resources.FC), amount);
  state.resources.FC -= paid;
  const unpaid = amount - paid;
  if (unpaid <= 0) return;
  const f = state.flags;
  f.arrears = arrears(state) + unpaid;
  f['arrears.' + source] = num(f['arrears.' + source]) + unpaid;
  f.arrears_incurred_total = num(f.arrears_incurred_total) + unpaid;
  f.arrears_last_turn = state.turnIndex;
}

/** Repay from cleared cash when settlement has been instructed. Oldest sources are not distinguished; totals are. */
export function settleArrears(state: GameState): number {
  const f = state.flags;
  if (f.arrears_settlement !== 'pay') return 0;
  const owed = arrears(state);
  const pay = Math.min(owed, Math.max(0, state.resources.FC));
  if (pay <= 0) return 0;
  state.resources.FC -= pay;
  f.arrears = owed - pay;
  f.arrears_repaid_total = num(f.arrears_repaid_total) + pay;
  // reduce the per-source balances proportionally so they keep summing to the total
  const sources = Object.keys(f).filter(k => k.startsWith('arrears.'));
  for (const k of sources) f[k] = num(f[k]) * (owed > 0 ? (owed - pay) / owed : 0);
  return pay;
}
