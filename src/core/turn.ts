// Turn update: rest values + drift (docs/gdd/05-mechanics-reference/indices/rest-values.md),
// tax effects (taxation-system.md) and resources (resources.md).
import { AXES, TUNING, clamp, driftToward } from './tuning';
import type { Actor, Country, GameState, Region } from './types';
import { domesticRegions, nationalAvg } from './query';
import { arrears, chargeObligation, compoundArrears } from './arrears';
import { alignmentPenalty, interstateRelevance } from './alignment';
import { assetIncomeForgone, costFactor, ownershipIncome, projectIncome, publicTurnover, revenueFactor } from './control';
import { aggressivenessRV, deterrence } from './deterrence';
import { contractRate, federalCol, federalTransfers, fiscalApproval, fiscalLoyalty, fiscalStability, riskPremium } from './fiscal';

const T = TUNING;

// ---------- regions ----------

export function outputPerCapita(r: Region): number {
  return r.population > 0 ? r.output / r.population : 0;
}

/** Potential * efficiency, without the calibrated Base multiplier. */
export function outputMultiplier(r: Region): number {
  // a healthier workforce (TUNING.region.outputPerHealth): 1 at the level of inauguration day
  const workforce = 1 + (inputOf(r, 'health') - T.region.colInputStart) * T.region.outputPerHealth;
  const potential = (1 + r.education / 100) * (1 + Math.log(Math.max(r.population, 1)) / 10) * workforce;
  const efficiency = (r.infrastructure + r.stability) / 200;
  return potential * efficiency;
}

/** `health` or `household` of a state (a state built before the two inputs existed stands at their start). */
export function inputOf(r: Region, index: 'health' | 'household'): number {
  return r[index] ?? T.region.colInputStart;
}

/** What the country knows how to make (nation.technology): a factor on every state's output potential. */
export function technologyFactor(state: GameState): number {
  return 1 + (state.nation.technology ?? 0) * T.nationStats.technologyOutput;
}

export function reinvestmentRate(state: GameState): number {
  return T.taxes.reinvestmentBase + state.compass.ECON * -T.taxes.reinvestmentPerEcon;
}

/** Fraction of output that feeds back into the output RV (private reinvestment). */
export function reinvestShare(state: GameState): number {
  return (1 - state.taxes.domestic) * reinvestmentRate(state);
}

export function colFormula(r: Region): number {
  const w = T.region.col;
  // no upper clamp: a state that keeps growing keeps gaining (the index itself stops at 100)
  const opcNorm = Math.max(0, (outputPerCapita(r) / T.region.colOutputPerCapitaRef) * 100);
  const x = T.region.colExtra;
  return r.education * w.education + r.infrastructure * w.infrastructure + opcNorm * w.outputPerCapita + r.stability * w.stability
    + inputOf(r, 'health') * x.health + inputOf(r, 'household') * x.household;
}

export function outputDeltaPct(r: Region): number {
  if (r.prevOutputPerCapita <= 0) return 0;
  const pct = ((outputPerCapita(r) - r.prevOutputPerCapita) / r.prevOutputPerCapita) * 100;
  return clamp(pct, -T.region.approvalOutputDeltaClamp, T.region.approvalOutputDeltaClamp);
}

export function regionPenalty(state: GameState, r: Region): number {
  return alignmentPenalty(state.compass, r.compass, r.relevance);
}

export function regionRV(state: GameState, r: Region) {
  return {
    approval:
      r.base.approval + T.region.approvalStabilityWeight * r.stability + T.region.approvalOutputDeltaWeight * outputDeltaPct(r)
      - T.alignment.kRegion * regionPenalty(state, r)
      // the debt meter and the unpaid bills (core/fiscal.ts): 0 on inauguration day
      + fiscalApproval(state, r),
    stability: r.base.stability + T.region.stabilityApprovalWeight * r.approval - r.popSensitivity * r.population
      + fiscalStability(state, r),
    output: r.base.output * outputMultiplier(r) * technologyFactor(state) + r.output * reinvestShare(state),
    education: r.base.education,
    // the public money the finance clause of the constitution moves between the states (0 under the inherited rules)
    col: r.base.col + colFormula(r) + federalCol(state, r),
  };
}

/** Set Base terms so the current values are exactly at rest (called once at game start). */
export function calibrateRegion(state: GameState, r: Region): void {
  r.base.approval = r.approval - T.region.approvalStabilityWeight * r.stability + T.alignment.kRegion * regionPenalty(state, r);
  r.base.stability = r.stability - T.region.stabilityApprovalWeight * r.approval + r.popSensitivity * r.population;
  const mult = outputMultiplier(r) * technologyFactor(state);
  r.base.output = mult > 0 ? (r.output * (1 - reinvestShare(state))) / mult : 0;
  r.base.education = r.education;
  r.base.col = r.col - colFormula(r);
  r.prevOutputPerCapita = outputPerCapita(r);
}

export function taxApprovalShock(state: GameState, r: Region): number {
  const t = state.taxes.domestic;
  const X = T.taxes;
  if (t > X.highTaxThreshold) return -(t - X.highTaxThreshold) * X.highTaxFactor * r.welfareSensitivity;
  if (t < X.lowTaxThreshold) return -(X.lowTaxThreshold - t) * X.lowTaxFactor * r.welfareSensitivity;
  return 0;
}

export function updateRegion(state: GameState, r: Region): void {
  // tax SD at phase start
  r.approval = clamp(r.approval + taxApprovalShock(state, r), 0, 100);
  const rv = regionRV(state, r);
  const prevOpc = outputPerCapita(r);
  r.approval = clamp(driftToward(r.approval, clamp(rv.approval, 0, 100), T.drift.approval), 0, 100);
  r.stability = clamp(driftToward(r.stability, clamp(rv.stability, 0, 100), T.drift.stability), 0, 100);
  // Education (FIN-01): the value closes a share of the gap to its target; one-off effects already moved both
  if (T.education.enabled) {
    if (!Number.isFinite(r.base.education)) r.base.education = r.education;
    r.base.education = clamp(r.base.education, 0, 100);
    r.education = clamp(r.education + (r.base.education - r.education) * T.education.convergence, 0, 100);
  }
  r.output = Math.max(0, r.output + (rv.output - r.output) * T.drift.outputFraction);
  r.prevOutputPerCapita = prevOpc;
  // CoL: no drift, follows its formula
  r.col = clamp(r.base.col + colFormula(r) + federalCol(state, r), 0, 100);
}

// ---------- countries ----------

export function relationFormula(c: Country): number {
  return ((c.trade / Math.max(c.weight, 1)) * T.country.relationTradeWeight);
}

export function countryPenalty(state: GameState, c: Country): number {
  return alignmentPenalty(state.compass, c.compass, c.relevance ?? interstateRelevance());
}

function diploTerm(state: GameState, c: Country): number {
  return T.alignment.kDiplo * (c.diploSensitivity ?? 1) * countryPenalty(state, c);
}

export function relationRV(state: GameState, c: Country): number {
  return c.base.relation + relationFormula(c) - diploTerm(state, c);
}

export function calibrateCountry(state: GameState, c: Country): void {
  c.base.relation = c.relation - relationFormula(c) + diploTerm(state, c);
  c.base.aggressiveness = c.aggressiveness + deterrence(state, c);
  // where the relation settles with nothing done: a neighbour with no recorded trade is credited the informal
  // trade floor on the first turn (updateCountry), and that is not something the President did
  const floored = c.embargo ? 0 : Math.max(0, T.country.tradeFloor - c.trade) / Math.max(c.weight, 1) * T.country.relationTradeWeight;
  c.relationStart = clamp(c.relation + floored, T.country.relationMin, T.country.relationMax);
  c.aggressivenessStart = c.aggressiveness;
}

export function updateCountry(state: GameState, c: Country): void {
  const edu = nationalAvg(state, 'education');
  if (c.embargo) {
    c.trade = 0;
  } else {
    const exp = 1 + c.relation / 100 + edu / 1000;
    let tv = Math.max(T.country.tradeFloor, c.trade * Math.pow(T.country.tradeGrowthBase, exp));
    tv -= tv * state.taxes.trade * 0.3 * T.country.tradeTaxSuppressionPerTurn;
    c.trade = Math.max(T.country.tradeFloor, tv);
  }
  if (state.taxes.trade > T.country.tradeTaxRelationThreshold && !c.context) {
    c.base.relation -= (state.taxes.trade - T.country.tradeTaxRelationThreshold) * T.country.tradeTaxRelationFactor;
  }
  c.relation = clamp(relationRV(state, c), T.country.relationMin, T.country.relationMax);
  c.aggressiveness = clamp(driftToward(c.aggressiveness, aggressivenessRV(state, c), T.drift.aggressiveness), -10, 10);
}

// ---------- actors ----------

export function actorPenalty(state: GameState, a: Actor): number {
  return alignmentPenalty(state.compass, a.compass, a.relevance);
}

function compassPenalty(state: GameState, a: Actor): number {
  return T.alignment.kLoyalty * (a.sensitivity ?? 1) * actorPenalty(state, a);
}

export function loyaltyRV(state: GameState, a: Actor): number {
  return clamp(a.base.loyalty - compassPenalty(state, a) + fiscalLoyalty(state, a), -10, 10);
}

export function calibrateActor(state: GameState, a: Actor): void {
  a.base.loyalty = a.loyalty + compassPenalty(state, a);
  a.alignStart = actorPenalty(state, a);
  a.base.capacity = a.capacity;
  a.opinionStart = a.loyalty;
  a.capacityStart = a.capacity;
}

export function updateActor(state: GameState, a: Actor): void {
  a.loyalty = clamp(driftToward(a.loyalty, loyaltyRV(state, a), T.drift.loyalty), -10, 10);
  a.capacity = clamp(driftToward(a.capacity, a.base.capacity, T.drift.capacity), 0, 100);
}

// ---------- resources ----------

export function formulaPT(state: GameState): number {
  const v = Math.floor((nationalAvg(state, 'approval') + nationalAvg(state, 'stability')) / 2 / 10);
  return clamp(v, T.resources.PT.min, T.resources.PT.max);
}

// Fontes's estimate for the Large Donations Clause is 3 FC per year.
// The levy starts in year three. Both remaining fiscal years have six turns.
function donationsRevenue(state: GameState): number {
  const result = state.flags['vote.church_donations'];
  return result === 'passed' ? 3 / 6 : result === 'watered' ? 1.5 / 6 : 0;
}

export function taxRevenue(state: GameState): number {
  const output = nationalAvg(state, 'output');
  const trade = Object.values(state.countries).reduce((s, c) => s + c.trade, 0);
  // the same output yields the state less the more of the economy is in private hands (control.ts)
  return output * state.taxes.domestic * revenueFactor(state) + trade * state.taxes.trade + donationsRevenue(state);
}

/** Fixed state costs follow the economy (wages, procurement): domestic output now / the same regions' output at inauguration,
 *  to TUNING.resources.costElasticity. */
export function costIndex(state: GameState): number {
  const base = state.nation.baseOutputs;
  if (!base) return 1;
  const regions = domesticRegions(state);
  const then = regions.reduce((s, r) => s + (base[r.id] ?? r.output), 0);
  const now = regions.reduce((s, r) => s + r.output, 0);
  // sticky downward: a shrinking economy does not shrink wages and pensions, so a downturn opens a deficit
  return then > 0 ? Math.pow(Math.max(1, now / then), T.resources.costElasticity) : 1;
}

/** The cost of the state this turn (salaries, pensions, running costs): per capita, following the economy
 *  (costIndex), less the lasting saving of the lean-state choice (flag `lean_state`), and larger or smaller with the
 *  public share of the economy (control.ts costFactor). */
// The chamber still votes the ministry totals. The standing executive office and
// the negotiated weekend supplement are operating charges in the same accounts.
function executiveCosts(state: GameState): number {
  const f = state.flags;
  return (f.political_service && !f.service_closed ? 0.6 : 0) + (f.quay_rate ? 0.4 : 0);
}

export function stateCost(state: GameState): number {
  const pop = nationalAvg(state, 'population');
  const lean = state.flags.lean_state ? 1 - T.resources.leanStateSaving : 1;
  return pop * state.nation.costPerCapita * costIndex(state) * lean * costFactor(state) + publicTurnover(state) + executiveCosts(state);
}

/** Everything the Treasury receives in a turn: taxes, and the receipts of what the state owns and operates (the whole
 *  takings of its companies: their running costs go out again in stateCost). */
export function stateIncome(state: GameState): number {
  return taxRevenue(state) + ownershipIncome(state) + publicTurnover(state);
}

/** The turn ledger's slip: what comes into the Treasury and what goes out of it in a turn, in the lines a player
 *  reads. The sums are the engine's own (stateIncome, stateCost, the signed department totals, the interest due), so
 *  the slip's net is the money the turn really leaves. Two lines exist only for a state that owns and provides:
 *  `public` on the way in (the takings of the public sector and of the state's companies) and `publicCosts` on the
 *  way out (the larger payroll and the companies' running costs). */
export function treasuryFlows(state: GameState, ministryBudgets = 0): { in: Record<'domestic' | 'trade' | 'public', number>; out: Record<'state' | 'publicCosts' | 'ministries' | 'states' | 'interest', number>; totalIn: number; totalOut: number } {
  const output = nationalAvg(state, 'output');
  const trade = Object.values(state.countries).reduce((s, c) => s + c.trade, 0) * state.taxes.trade;
  const factor = revenueFactor(state), plain = output * state.taxes.domestic;
  // the inherited companies' income is inside the tax take (content/assets.json); a sale takes it out of that line
  const domestic = plain * Math.min(1, factor) - assetIncomeForgone(state) + donationsRevenue(state);
  const publicReceipts = plain * Math.max(0, factor - 1) + projectIncome(state) + publicTurnover(state);
  const pop = nationalAvg(state, 'population');
  const lean = state.flags.lean_state ? 1 - T.resources.leanStateSaving : 1;
  const running = pop * state.nation.costPerCapita * costIndex(state) * lean;
  const cost = costFactor(state);
  const flows = {
    in: { domestic, trade, public: publicReceipts },
    out: {
      state: running * Math.min(1, cost) + executiveCosts(state), publicCosts: running * Math.max(0, cost - 1) + publicTurnover(state), ministries: ministryBudgets,
      states: federalTransfers(state), interest: debtInterestDue(state),
    },
  };
  return { ...flows, totalIn: flows.in.domestic + flows.in.trade + flows.in.public, totalOut: Object.values(flows.out).reduce((a, b) => a + b, 0) };
}

export function rawFC(state: GameState): number {
  return stateIncome(state) - stateCost(state) - (state.nation.debtInterest ?? 0);
}

export function formulaFC(state: GameState): number {
  // money in bn per turn before debt service (can be negative in a deficit)
  // enacted state finance (constitutional package): retention leaves each state a share of the tax it yields,
  // protected equalization pays a share of the take to the poorer states (core/fiscal.ts federalTransfers)
  return rawFC(state) - federalTransfers(state);
}

export function formulaIPI(state: GameState): number {
  const actors = Object.values(state.actors).filter((a) => a.ipi);
  if (actors.length === 0) return T.resources.IPI.min;
  const sum = actors.reduce((s, a) => s + ((a.loyalty + 10) / 20) * (a.capacity / 100), 0);
  return clamp(Math.floor((sum / actors.length) * 10), T.resources.IPI.min, T.resources.IPI.max);
}

export function formulaEPI(state: GameState): number {
  const cs = Object.values(state.countries).filter((c) => !c.context);
  if (cs.length === 0) return T.resources.EPI.min;
  const sum = cs.reduce((s, c) => s + ((c.relation + 10) / 20) * (c.weight / 100), 0);
  return clamp(Math.floor((sum / cs.length) * 10), T.resources.EPI.min, T.resources.EPI.max);
}

/** New-turn resources with carryover rules: PT 0%, FC 100% (+income − debt service), IPI/EPI 50%. */
export function refreshResources(state: GameState): void {
  const R = T.resources;
  const r = state.resources;
  r.PT = formulaPT(state) + Math.floor(r.PT * R.PT.carry);
  // what was already overdue grows by its late fees before anything is paid (core/arrears.ts)
  compoundArrears(state);
  // income first; a negative balance and any interest the cash cannot cover go into the arrears ledger
  r.FC = r.FC * R.FC.carry + formulaFC(state);
  if (r.FC < 0) {
    const shortfall = -r.FC;
    r.FC = 0;
    chargeObligation(state, shortfall, 'state');
  }
  const service = debtService(state);
  chargeObligation(state, service.interest + service.principal, 'debt');
  r.IPI = Math.min(R.IPI.max * 2, formulaIPI(state) + Math.floor(r.IPI * R.IPI.carry));
  r.EPI = Math.min(R.EPI.max * 2, formulaEPI(state) + Math.floor(r.EPI * R.EPI.carry));
}

/** Full end-of-turn simulation step (does not advance chapter/turn counters). */
export function simulateTurn(state: GameState): void {
  for (const r of domesticRegions(state)) updateRegion(state, r);
  for (const c of Object.values(state.countries)) updateCountry(state, c);
  for (const a of Object.values(state.actors)) updateActor(state, a);
  for (const k of Object.keys(state.cooldowns)) {
    state.cooldowns[k] = Math.max(0, (state.cooldowns[k] ?? 0) - 1);
    if (state.cooldowns[k] === 0) delete state.cooldowns[k];
  }
  refreshResources(state);
}

/** The rate per turn on the outstanding balance: lower for a government that earned the clean-ledger rate. */
export function interestRate(state: GameState): number {
  // the second debt decision (5.1, src/game/chapter-five.ts): suspended payments carry no interest; a refinanced or
  // bonded share changes the blended rate (debt_rate_relief, per turn; negative when savers ask more than the Fund)
  // a refused sale list at 7.1 (`fund_surcharge`, term-treasury-late): the Fund's money is dearer for the rest of the term
  if (state.flags.debt_default) return 0;
  // what the creditors signed, plus the risk premium the debt meter adds while it stands above the inherited share
  return contractRate(state) + riskPremium(state);
}

/** Interest due this turn: a share of the outstanding balance. */
export function debtInterestDue(state: GameState): number {
  return (state.nation.debt ?? 0) * interestRate(state);
}

/** The clean-ledger rate: principal paid on TUNING.debt.cleanLedgerTurns turns with nothing overdue earns it (from the
 *  next turn's interest); any overdue payment loses it and the count starts again. */
function recordCleanLedger(state: GameState, principal: number): void {
  const f = state.flags;
  if (arrears(state) > 0) {
    if (f.clean_ledger_turns) f.clean_ledger_turns = 0;
    if (f.clean_ledger_rate) f.clean_ledger_rate = false;
    return;
  }
  if (principal <= 0) return;
  f.clean_ledger_turns = Number(f.clean_ledger_turns ?? 0) + 1;
  if (Number(f.clean_ledger_turns) >= T.debt.cleanLedgerTurns) f.clean_ledger_rate = true;
}

export function scheduledDebtPrincipal(state: GameState): number {
  if (Number(state.flags.debt_policy) !== 1) return 0;
  const payableBalance = (state.nation.debt ?? 0) - Number(state.flags.fund_deferred_principal ?? 0);
  return Math.max(0, Math.min(state.nation.amortization ?? T.debt.amortizationPerTurn, payableBalance));
}

/**
 * Debt service for this turn (mutates the balance), in bn:
 * - interest = rate × balance (always);
 * - principal while debt_policy = 1: nation.amortization (set on the debt screen), else the tuning default;
 *   capped by the balance, and skipped on a turn whose cash cannot cover it;
 * - debt_policy = 2 without the debt screen: borrow the default amount once (cash now, balance grows).
 */
export function debtService(state: GameState): { interest: number; principal: number } {
  const n = state.nation;
  const D = T.debt;
  n.debt ??= 0;
  const policy = Number(state.flags.debt_policy) || 0;
  if (policy === 2 && !state.flags.debt_borrowed) {
    state.flags.debt_borrowed = true;
    n.debt += D.borrowAmount;
    state.resources.FC += D.borrowAmount;
  }
  const interest = debtInterestDue(state);
  // principal is voluntary: it is paid only from cash that is free after this turn's interest and signed department
  // totals, and never while payments are overdue, so paying down cannot put the Treasury into arrears
  const scheduled = state.flags.fund_deferral_turn === state.turnIndex ? 0 : scheduledDebtPrincipal(state);
  const committed = interest + Number(state.flags.budget_signed_total ?? 0) + arrears(state);
  const principal = scheduled > 0 && state.resources.FC - committed >= scheduled ? scheduled : 0;
  n.debt = Math.max(0, n.debt - principal);
  recordCleanLedger(state, principal);
  n.debtPaid = { interest, principal };
  return n.debtPaid;
}
