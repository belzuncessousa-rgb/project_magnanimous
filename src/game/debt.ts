// Debt screen ([open: debt]) logic: pay down (principal per turn), borrow (one-off), status quo. Pure, no DOM.
import { lendingRoom } from '../core/fiscal';
import { TUNING } from '../core/tuning';
import { debtInterestDue, formulaFC, interestRate } from '../core/turn';
import type { GameState } from '../core/types';

export type DebtPolicy = 1 | 2 | 3;

export interface DebtLimits {
  /** discretionary income per turn after interest (bn) */
  income: number;
  payDownMax: number;
  payDownStep: number;
  borrowMax: number;
  borrowStep: number;
}

const roundDown = (v: number, step: number) => Math.max(0, Math.floor(v / step + 1e-9) * step);

export function debtLimits(state: GameState): DebtLimits {
  const D = TUNING.debt;
  const income = formulaFC(state) - debtInterestDue(state);
  return {
    income,
    payDownMax: roundDown(Math.max(0, income) * D.payDownMaxShareOfIncome, D.payDownStep),
    payDownStep: D.payDownStep,
    // a longer schedule without new conditions (p2-fund-mission, `fund_terms_eased`) is a smaller offer; and nobody
    // lends past the point where the interest would take too much of the receipts (core/fiscal.ts lendingRoom)
    borrowMax: roundDown(Math.min(lendingRoom(state), (state.nation.debt ?? 0) * D.borrowMaxShareOfBalance * (state.flags.fund_terms_eased ? D.easedBorrowShare : 1)), D.borrowStep),
    borrowStep: D.borrowStep,
  };
}

export interface DebtPreview {
  /** balance after this decision (borrowing adds now; pay-down is applied at the end of each turn) */
  balance: number;
  /** interest due at the end of this turn */
  nextInterest: number;
  /** principal due at the end of this turn */
  nextPrincipal: number;
  /** cash in the treasury now */
  fcNow: number;
  /** expected cash left after next turn's income, interest and principal (before any other spending) */
  fcAfterTurn: number;
}

/** amount: principal per turn for policy 1, one-off loan for policy 2, ignored for 3. */
export function debtPreview(state: GameState, policy: DebtPolicy, amount: number): DebtPreview {
  const rate = interestRate(state);
  const debt = state.nation.debt ?? 0;
  const borrowed = policy === 2 ? amount : 0;
  const balance = debt + borrowed;
  const nextInterest = balance * rate;
  const payableBalance = Math.max(0, balance - Number(state.flags.fund_deferred_principal ?? 0));
  const nextPrincipal = policy === 1 && state.flags.fund_deferral_turn !== state.turnIndex ? Math.min(amount, payableBalance) : 0;
  const fcNow = state.resources.FC + borrowed;
  return { balance, nextInterest, nextPrincipal, fcNow, fcAfterTurn: Math.max(0, fcNow + formulaFC(state) - nextInterest - nextPrincipal) };
}

/**
 * Commit the debt screen. Sets flag debt_policy (story checks) and nation.amortization.
 * `turnsLeft` (full term only: the turns still to be charged, the current one included) turns a loan into spending
 * authority: budget_credit grows by loan / turnsLeft, so the credit is what the loan pays for on every remaining turn.
 * Credits add up across loans and are never overwritten. Paying principal does not touch the credit: its debit is
 * applied at the 5.1 and 6.2 windows by allocationRoom (src/game/term.ts).
 */
export function applyDebtPolicy(state: GameState, policy: DebtPolicy, amount: number, turnsLeft?: number): void {
  const lim = debtLimits(state);
  state.flags.debt_policy = policy;
  if (policy === 1) {
    state.nation.amortization = Math.min(Math.max(0, amount), lim.payDownMax);
  } else {
    state.nation.amortization = 0;
  }
  if (policy === 2) {
    const loan = Math.min(Math.max(0, amount), lim.borrowMax);
    state.nation.debt = (state.nation.debt ?? 0) + loan;
    state.resources.FC += loan;
    state.flags.debt_borrowed = true;
    state.flags.debt_borrowed_amount = Number(state.flags.debt_borrowed_amount ?? 0) + loan;
    if (turnsLeft && turnsLeft > 0) state.flags.budget_credit = Number(state.flags.budget_credit ?? 0) + loan / turnsLeft;
  }
}
