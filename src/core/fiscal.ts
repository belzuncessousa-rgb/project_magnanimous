// The fiscal rules that read simulated quantities instead of flags (author, 30 November 2026):
// - the debt meter: what the interest on everything owed takes out of what the Treasury receives, against the share
//   it took on inauguration day. Above it: a risk premium, business confidence and private investment fall, stability
//   and approval rest values fall in every state, and past a limit nobody lends. Below it the same terms reward;
// - unpaid bills as a share of a turn's receipts: the states whose wages and services go unpaid, the unions and the
//   suppliers answer, output falls, and the overdue balance weighs double on the debt meter;
// - federalism: the constitution's finance and authority settings as one parameter in each state's growth and in
//   the public money that reaches it, keyed to the state's output per person against the nation's.
// Every number is in TUNING.debt.meter, TUNING.arrears and TUNING.federal.
import { arrears } from './arrears';
import { ownershipIncome, revenueFactor } from './control';
import { TUNING, clamp } from './tuning';
import type { Actor, GameState, Region } from './types';

const T = TUNING;

// the states still in Kunasai (the same rule as query.ts domesticRegions, kept here so query.ts can read this module)
function regionsOf(state: GameState): Region[] {
  const regions = Object.values(state.regions);
  return state.flags.tekoku_external_jurisdiction ? regions.filter(region => region.id !== 'tekoku') : regions;
}
const outputOf = (state: GameState) => regionsOf(state).reduce((s, r) => s + r.output, 0);
const populationOf = (state: GameState) => regionsOf(state).reduce((s, r) => s + r.population, 0);

/** What the Treasury really has to pay with each turn: taxes and the net income of what it owns (not the turnover
 *  of a big state, which goes out again the same turn). */
export function fiscalRevenue(state: GameState): number {
  const trade = Object.values(state.countries).reduce((s, c) => s + c.trade, 0);
  const taxes = outputOf(state) * state.taxes.domestic * revenueFactor(state) + trade * state.taxes.trade;
  return Math.max(1, taxes + ownershipIncome(state));
}

/** The rate the creditors signed, per turn, before any risk premium: the Fund's rate, its surcharge, the clean-ledger
 *  discount and the cheaper or dearer share refinanced at 5.1. A suspended debt is still owed at the ordinary rate. */
export function contractRate(state: GameState): number {
  const f = state.flags, D = T.debt;
  if (f.debt_default) return D.interestRatePerTurn;
  const surcharge = f.fund_surcharge === true ? D.fundSurcharge : 0;
  return Math.max(0, D.interestRatePerTurn + surcharge - (f.clean_ledger_rate ? D.cleanLedgerDiscount : 0) - Number(f.debt_rate_relief ?? 0));
}

/** Points the meter carries for what the government did to its creditors: a downgrade, a repudiation, a suspension.
 *  The worst of them counts, not their sum: a suspension already contains the downgrade. */
function reputation(state: GameState): number {
  const f = state.flags, M = T.debt.meter;
  return Math.max(f.debt_downgrade ? M.downgrade : 0, f.debt_repudiated ? M.repudiated : 0, f.debt_default ? M.suspended : 0);
}

/** The debt meter: interest on the debt and (weighted) on the overdue bills, as a share of a turn's receipts. While
 *  payments are suspended the debt itself is not being served: it stands at the share it took on inauguration day,
 *  and what moves the meter is the suspension and the bills still unpaid at home. */
export function debtBurden(state: GameState, extraDebt = 0): number {
  const revenue = fiscalRevenue(state), rate = contractRate(state);
  const overdue = arrears(state) * T.debt.meter.arrearsWeight * rate / revenue;
  const debt = state.flags.debt_default ? inheritedBurden(state) : ((state.nation.debt ?? 0) + extraDebt) * rate / revenue;
  return debt + overdue + reputation(state) / 100;
}

/** The share on inauguration day (written by createWorld; a save from before the meter gets the designed 11% on load). */
export function inheritedBurden(state: GameState): number {
  return state.nation.baseBurden ?? T.resources.debtInterestShare;
}

/** Points of the meter above the inherited share (negative below it). A state built without a starting share (a
 *  test fixture with no debt of its own) has no meter: it rests at 0. */
export function debtExcess(state: GameState, extraDebt = 0): number {
  if (state.nation.baseBurden === undefined) return 0;
  return (debtBurden(state, extraDebt) - state.nation.baseBurden) * 100;
}

export const debtStress = (state: GameState) => Math.max(0, debtExcess(state));
export const debtRelief = (state: GameState) => Math.max(0, -debtExcess(state));

/** The excess that is felt: nothing inside the tolerance around the inherited share, the rest beyond it. */
export function feltExcess(state: GameState): number {
  const e = debtExcess(state), tol = T.debt.meter.tolerance;
  return Math.sign(e) * Math.max(0, Math.abs(e) - tol);
}

function meterTerm(state: GameState, k: { stress: number; relief: number; reliefCap: number; stressCap?: number }): number {
  const e = feltExcess(state);
  if (e >= 0) return k.stressCap === undefined ? k.stress * e : Math.max(-k.stressCap, k.stress * e);
  return Math.min(k.reliefCap, k.relief * -e);
}

/** Added to the rate per turn while the meter is above the inherited share. */
export function riskPremium(state: GameState): number {
  return Math.min(T.debt.meter.premiumCap, Math.max(0, feltExcess(state)) * T.debt.meter.premiumPerPoint);
}

/** The most that can still be borrowed before the meter reaches the lending limit, in bn. */
export function lendingRoom(state: GameState): number {
  const f = state.flags;
  if (f.debt_downgrade || f.debt_default || f.debt_repudiated) return 0;
  const rate = contractRate(state);
  if (rate <= 0 || state.nation.baseBurden === undefined) return Infinity;
  const limit = inheritedBurden(state) + T.debt.meter.lendLimit / 100;
  const owed = (state.nation.debt ?? 0) + arrears(state) * T.debt.meter.arrearsWeight;
  return Math.max(0, limit * fiscalRevenue(state) / rate - owed);
}

/** Lenders have stopped: after a downgrade or a break with the creditors, or with the meter at the lending limit. */
export function lendersClosed(state: GameState): boolean {
  return lendingRoom(state) < T.debt.borrowStep;
}

export type DebtState = 'eased' | 'steady' | 'strained' | 'refused' | 'crisis';

/** The meter in one word, for the screens and the scenes. */
export function debtState(state: GameState): DebtState {
  const e = debtExcess(state), M = T.debt.meter;
  if (state.flags.debt_downgrade || e >= M.crisisAt) return 'crisis';
  if (e >= M.lendLimit) return 'refused';
  if (e >= 0.75) return 'strained';
  return e <= -0.75 ? 'eased' : 'steady';
}

// ---------- unpaid bills ----------

/** The overdue balance as a share of one turn's receipts. */
export function arrearsRatio(state: GameState): number {
  return arrears(state) / fiscalRevenue(state);
}

/** The same share as the states, the sectors and output feel it: no worse than TUNING.arrears.ratioCap. */
const feltArrears = (state: GameState) => Math.min(T.arrears.ratioCap, arrearsRatio(state));

/** The share of what the departments were promised that is really being paid: 1 with nothing overdue, falling to 0
 *  with a whole turn's receipts overdue. What the department totals build and what their programmes deliver each
 *  turn is multiplied by it (src/game/upkeep.ts, src/game/politics.ts): works and services nobody pays for do not
 *  happen. */
export const paidShare = (state: GameState) => 1 - feltArrears(state);

// ---------- what the states, the sectors and the economy feel ----------

/** Approval rest value of a state: the debt meter and the unpaid bills. */
export function fiscalApproval(state: GameState, r: Region): number {
  return meterTerm(state, T.debt.meter.approval) + T.arrears.approval * feltArrears(state) * r.welfareSensitivity;
}

/** Stability rest value of a state: capital leaving, and wages and services unpaid. */
export function fiscalStability(state: GameState, r: Region): number {
  return meterTerm(state, T.debt.meter.stability) + T.arrears.stability * feltArrears(state) * r.welfareSensitivity;
}

/** Opinion rest value of the sectors that live on the Treasury's word: business (confidence, unpaid suppliers) and
 *  the unions (unpaid wages). Nothing for anyone else. */
export function fiscalLoyalty(state: GameState, a: Actor): number {
  const A = T.arrears;
  if (a.id === 'business') return meterTerm(state, T.debt.meter.business) + Math.max(-A.opinionCap, A.business * feltArrears(state));
  if (a.id === 'unions') return Math.max(-A.opinionCap, A.unions * feltArrears(state));
  return 0;
}

/** Private investment (% of output per turn): it leaves as the meter rises and returns as it falls. */
export function debtGrowth(state: GameState): number {
  return meterTerm(state, T.debt.meter.growth);
}

/** Output lost to unpaid bills (% per turn). */
export function arrearsGrowth(state: GameState): number {
  return Math.max(-T.arrears.growthCap, T.arrears.growth * feltArrears(state));
}

// ---------- federalism ----------

/** How much the constitution leaves to the states: positive when they keep and decide more, negative when the Union
 *  redistributes; 0 under the inherited rules. */
export function federalism(state: GameState): number {
  const f = state.flags, F = T.federal;
  return (F.finance[String(f['constitution.finance'])] ?? 0) + (F.authority[String(f['constitution.authority'])] ?? 0);
}

const perHead = (r: Region) => (r.population > 0 ? r.output / r.population : 0);

function nationalPerHead(state: GameState): number {
  const pop = populationOf(state);
  return pop > 0 ? outputOf(state) / pop : 0;
}

/** A state's output per person against the nation's: 0 at the national figure, +1 at twice it, -1 at nothing. */
export function relativeOutput(state: GameState, r: Region): number {
  const nation = nationalPerHead(state);
  return nation > 0 ? clamp(perHead(r) / nation - 1, -1, 1.5) : 0;
}

/** The growth of a state under the constitution in force, % of its own output per turn. */
export function federalGrowth(state: GameState, r: Region): number {
  const d = federalism(state);
  return d ? d * T.federal.growth * relativeOutput(state, r) : 0;
}

const domesticTake = (state: GameState) => outputOf(state) * state.taxes.domestic * revenueFactor(state);

/** What the Union gives up or pays each turn under the finance clause: the share each state keeps of its own yield,
 *  or the protected equalization payments. */
export function federalTransfers(state: GameState): number {
  const finance = state.flags['constitution.finance'];
  if (finance === 'retention') return T.federal.retentionShare * domesticTake(state);
  if (finance === 'equalization') return T.federal.equalizationShare * domesticTake(state);
  return 0;
}

/** Public money a state gains or loses each turn under the finance clause, in bn per million people. Retention: it
 *  keeps a share of its own yield and loses its per-head part of what the Union no longer shares out. Equalization:
 *  the states below the national output per person divide the payments by how far below they are. */
export function federalMoneyPerHead(state: GameState, r: Region): number {
  const finance = state.flags['constitution.finance'];
  if (finance !== 'retention' && finance !== 'equalization') return 0;
  const nation = nationalPerHead(state);
  if (finance === 'retention') return T.federal.retentionShare * state.taxes.domestic * revenueFactor(state) * (perHead(r) - nation);
  const gap = (x: Region) => Math.max(0, nation - perHead(x)) * x.population;
  const all = regionsOf(state).reduce((s, x) => s + gap(x), 0);
  return all > 0 && r.population > 0 ? federalTransfers(state) * gap(r) / all / r.population : 0;
}

/** Living conditions that follow from that money (a level, recomputed every turn; 0 under the inherited rules). */
export function federalCol(state: GameState, r: Region): number {
  return T.federal.colPerBnPerMillion * federalMoneyPerHead(state, r);
}

// ---------- plain words for the screens ----------

const STANDING: Record<DebtState, string> = {
  eased: 'Lenders see a government that owes less than it did. Money is a little cheaper and investment is coming back.',
  steady: 'Lenders see what they saw on inauguration day.',
  strained: 'Lenders are asking for more. Businesses are holding back, and people have noticed.',
  refused: 'Nobody will lend more. Money is leaving the country and every state feels it.',
  crisis: 'Kunasai has been marked down. Nobody lends, money is leaving, and every state blames the government.',
};

/** The debt meter as the Treasury would say it: the share in whole numbers out of 100, and where that leaves the
 *  country. `extraDebt` previews a loan before it is signed. */
export function debtMeterWords(state: GameState, extraDebt = 0): { share: string; standing: string; state: DebtState } {
  const now = Math.round(debtBurden(state, extraDebt) * 100), then = Math.round(inheritedBurden(state) * 100);
  const e = debtExcess(state, extraDebt), M = T.debt.meter;
  const word: DebtState = state.flags.debt_downgrade || e >= M.crisisAt ? 'crisis' : e >= M.lendLimit ? 'refused' : e >= 0.75 ? 'strained' : e <= -0.75 ? 'eased' : 'steady';
  return { share: `Of every 100 the Treasury receives, ${now} go to interest. On inauguration day it was ${then}.`, standing: STANDING[word], state: word };
}
