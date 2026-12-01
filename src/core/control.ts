// Who owns, who operates, who pays (author's direction D4, second budget follow-up). One three-way setting per
// ownable thing, stored as flags `control.<thing>` = 'state' | 'mixed' | 'private', and one national measure derived
// from them: the private share of the economy. Every number is in TUNING.control.
//
// How "who builds" and "who operates" combine: the contractor (flag `contractor`, chosen at 3.1) builds the works and
// sets their pace; the operating form (flag `control.project<round>`, chosen at the award) says who runs the finished
// project, who paid for it and who keeps its income. They are independent: a national consortium can build a mine
// that a private operator runs under a concession, and a foreign tender can build a railway the state company runs.
import { TUNING, clamp } from './tuning';
import type { GameState } from './types';

export type Form = 'state' | 'mixed' | 'private';
const FORMS: readonly string[] = ['state', 'mixed', 'private'];

export function controlOf(state: GameState, thing: string): Form | undefined {
  const value = state.flags['control.' + thing];
  return typeof value === 'string' && FORMS.includes(value) ? (value as Form) : undefined;
}

/** The operating form of the project awarded in this round; undefined before an award (or on a state that predates the choice). */
export function projectForm(state: GameState, round: number): Form | undefined {
  return state.flags['project' + round + '_awarded'] ? controlOf(state, 'project' + round) : undefined;
}

/** The private share of the economy, in points: the baseline plus every choice that moved it. */
export function privateShare(state: GameState): number {
  const C = TUNING.control, f = state.flags;
  let share = C.privateBaseline;
  for (const round of [1, 2]) {
    const form = projectForm(state, round);
    if (form) share += C.share.project[form] ?? 0;
  }
  share += (C.share.taxReform[Number(f.tax_reformed)] ?? 0) * (f['vote.tax_reform'] === 'watered' ? 0.5 : 1);
  if (f.lean_state === true) share += C.share.leanState;
  share += C.share.contractor[Number(f.contractor)] ?? 0;
  return clamp(share, C.privateRange[0], C.privateRange[1]);
}

const above = (state: GameState) => privateShare(state) - TUNING.control.privateBaseline;

/** Multiplier on a turn's positive growth. */
export function growthAmplifier(state: GameState): number {
  return Math.max(0, 1 + above(state) * TUNING.control.growthPerPoint);
}

/** Multiplier on what the state collects from domestic output. */
export function revenueFactor(state: GameState): number {
  return Math.max(0, 1 - above(state) * TUNING.control.revenuePerPoint);
}

/** Multiplier on the cost of the state. */
export function costFactor(state: GameState): number {
  const points = above(state), per = TUNING.control.costPerPoint;
  return Math.max(0, 1 - points * (points >= 0 ? per.above : per.below));
}

/** What the Treasury pays at signature for these works under this form. */
export function projectPrice(round: number, project: number, form: Form): number {
  const P = TUNING.control.project;
  return (P.price[round]?.[project] ?? 0) * (P.priceShare[form] ?? 1);
}

/** The one-time payment a concession brings at signature. */
export function concessionPayment(round: number, project: number, foreign = false): number {
  const P = TUNING.control.project;
  const amount = (P.income[project] ?? 0) * (P.concessionTurns[round] ?? 0) * (foreign ? P.foreignConcession : 1);
  return Math.round(amount * 2) / 2;
}

/** Operating income per turn of one project to the Treasury under a form. */
export function projectIncomePerTurn(project: number, form: Form | undefined): number {
  const P = TUNING.control.project;
  return form ? (P.income[project] ?? 0) * (P.incomeShare[form] ?? 0) : 0;
}

/** Operating income this turn from every Great Project already operating. */
export function projectIncome(state: GameState): number {
  let income = 0;
  for (const round of [1, 2]) income += projectIncomePerTurn(Number(state.flags['project' + round + '_operating']), projectForm(state, round));
  return income;
}

/** The project's growth terms, upkeep share and opening payoff under its form (1 where no form was recorded). */
export function projectFactor(state: GameState, round: number, what: 'growth' | 'upkeepShare' | 'payoff'): number {
  const form = projectForm(state, round);
  return form ? TUNING.control.project[what][form] ?? 1 : 1;
}

/** Income the Treasury receives each turn beyond taxes, from what the state owns and operates. */
export function ownershipIncome(state: GameState): number {
  return projectIncome(state);
}
