// Who owns, who operates, who pays (author's direction D4, second budget follow-up). One three-way setting per
// ownable thing, stored as flags `control.<thing>` = 'state' | 'mixed' | 'private', and one national measure derived
// from them: the private share of the economy. Every number is in TUNING.control.
//
// How "who builds" and "who operates" combine: the contractor (flag `contractor`, chosen at 3.1) builds the works and
// sets their pace; the operating form (flag `control.project<round>`, chosen at the award) says who runs the finished
// project, who paid for it and who keeps its income. They are independent: a national consortium can build a mine
// that a private operator runs under a concession, and a foreign tender can build a railway the state company runs.
import assetData from '../../content/assets.json';
import { arrears } from './arrears';
import { domesticRegions } from './query';
import { TUNING, clamp } from './tuning';
import type { GameState, Region } from './types';

export type Form = 'state' | 'mixed' | 'private';

/**
 * The slots a Great Project can stand in. Slots 1 and 2 are the two rounds (selected at 1.3 and 5.3, signed in
 * `term-award-<round>-<id>`). Slots 3 and 4 are the extra order of each round (author's direction D4: a min-max player
 * may take more than one Great Project per round when money is left, even at the cost of ministry projects): one more
 * work order per round, offered only while the Treasury holds its whole price and paid in full from cash, whoever
 * runs it afterwards (`p3-project-incident` at 4.1 for slot 3, `term-project-works-second` at 6.3 for slot 4). An extra
 * order is signed in one act, so it has no selection or hold flags: `project<slot>_awarded`, `control.project<slot>`,
 * `project<slot>_due` and `project<slot>_operating` only. Every per-project rule loops over these slots.
 */
export const PROJECT_SLOTS = [1, 2, 3, 4] as const;
export const EXTRA_SLOTS = [3, 4] as const;
/** The round whose prices and works pace a slot uses: the extra order of a round is priced like that round. */
export const slotRound = (slot: number): number => (slot > 2 ? slot - 2 : slot);
const FORMS: readonly string[] = ['state', 'mixed', 'private'];

export function controlOf(state: GameState, thing: string): Form | undefined {
  const value = state.flags['control.' + thing];
  return typeof value === 'string' && FORMS.includes(value) ? (value as Form) : undefined;
}

/** The operating form of the project awarded in this round; undefined before an award (or on a state that predates the choice). */
export function projectForm(state: GameState, round: number): Form | undefined {
  return state.flags['project' + round + '_awarded'] ? controlOf(state, 'project' + round) : undefined;
}

/** An inherited state asset that can be sold (content/assets.json). */
export interface Asset {
  id: string; name: string;
  /** what it pays the Treasury each turn while the state owns it (already inside the inherited revenue) */
  incomePerTurn: number;
  /** the one-time payment for it */
  salePrice: number;
  /** points it adds to the private share of the economy once sold */
  privateShare: number;
  /** where the consequence is felt */
  regions: string[];
  /** the flag a later scene reads */
  soldFlag: string;
}

export const ASSETS: Asset[] = assetData.assets.map(a => ({
  id: a.id, name: a.name, incomePerTurn: a.income_per_turn, salePrice: a.sale_price, privateShare: a.private_share, regions: a.regions, soldFlag: a.sold_flag,
}));

/** Assets sold so far: `control.<asset>` = 'private'. Kept is the default and changes nothing. */
export function soldAssets(state: GameState): Asset[] {
  return ASSETS.filter(asset => controlOf(state, asset.id) === 'private');
}

/** Who pays for a service: `state` unless a choice was made. */
export function serviceForm(state: GameState, ministry: string): Form {
  return controlOf(state, ministry) ?? 'state';
}

const isService = (ministry: string) => TUNING.control.service.ministries.includes(ministry);

/** Share of a department total the Treasury pays: lower when users pay for the service. 1 for every other department. */
export function serviceCostShare(state: GameState, ministry: string): number {
  return isService(ministry) ? TUNING.control.service.costShare[serviceForm(state, ministry)] ?? 1 : 1;
}

/** A poorer state: output per person below the national figure. */
export function poorerState(state: GameState, region: Region): boolean {
  const regions = domesticRegions(state);
  const output = regions.reduce((sum, r) => sum + r.output, 0), people = regions.reduce((sum, r) => sum + r.population, 0);
  return people > 0 && region.population > 0 && region.output / region.population < output / people;
}

/** Share of a service programme's effect that reaches this state under the form in force. */
export function serviceEffectShare(state: GameState, ministry: string, region: Region): number {
  if (!isService(ministry)) return 1;
  const row = TUNING.control.service.effect[serviceForm(state, ministry)];
  return row ? (poorerState(state, region) ? row.poor : row.rich) : 1;
}

/** What a service's form takes from this state while it stands (0 while it is free at the point of use): points of
 *  `health` for the clinics, of `household` income for school fees (TUNING.control.service.access, accessIndex). */
export function serviceAccessLevel(state: GameState, ministry: string, region: Region): number {
  const row = TUNING.control.service.access[serviceForm(state, ministry)];
  return row ? (poorerState(state, region) ? row.poor : row.rich) : 0;
}

/** The private share of the economy, in points: the baseline plus every choice that moved it. */
export function privateShare(state: GameState): number {
  const C = TUNING.control, f = state.flags;
  let share = C.privateBaseline;
  for (const round of PROJECT_SLOTS) {
    const form = projectForm(state, round);
    if (form) share += C.share.project[form] ?? 0;
  }
  share += (C.share.taxReform[Number(f.tax_reformed)] ?? 0) * (f['vote.tax_reform'] === 'watered' ? 0.5 : 1);
  if (f.lean_state === true) share += C.share.leanState;
  share += C.share.contractor[Number(f.contractor)] ?? 0;
  for (const ministry of C.service.ministries) share += C.share.service[serviceForm(state, ministry)] ?? 0;
  for (const asset of soldAssets(state)) share += asset.privateShare;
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

/** What an extra order of a round costs (slots 3 and 4): twice the works' price, whoever runs it afterwards. Nobody
 *  tendered for it, no bank read it and the Works administration runs two sites at once. The scenes print these
 *  figures and offer the page only to a Treasury that holds the amount and has drawn no new debt (`debt_borrowed`). */
export function extraOrderPrice(slot: number, project: number): number {
  return (TUNING.control.project.price[slotRound(slot)]?.[project] ?? 0) * TUNING.control.project.extraOrderPrice;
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

// A closed yard keeps its physical assets and upkeep. An active cartel without a war is a different case.
export function mineClosed(state: GameState, slot: number): boolean {
  return Number(state.flags['project' + slot + '_operating']) === 1 && state.flags.cartel_war === true
    && !(slot === 1 && state.flags.taua_award_scope === 'road');
}

/** Operating income this turn from every Great Project already operating. */
export function projectIncome(state: GameState): number {
  let income = 0;
  for (const round of PROJECT_SLOTS) if (!mineClosed(state, round)) income += projectIncomePerTurn(Number(state.flags['project' + round + '_operating']), projectForm(state, round));
  return income;
}

/** What passes through the Treasury because the state owns and provides, received and spent again in the same turn
 *  (TUNING.control.turnover): the takings of the public sector, which grow with every point of the economy in public
 *  hands, and the running costs of the state's own companies on the Great Projects (their receipts less what they
 *  leave the Treasury). It is added to both stateIncome and stateCost (core/turn.ts), so it changes the size of the
 *  state and never the money left over. */
export function publicTurnover(state: GameState): number {
  const V = TUNING.control.turnover;
  const output = domesticRegions(state).reduce((sum, region) => sum + region.output, 0);
  return Math.max(0, -above(state)) * V.perPoint * output * state.taxes.domestic + projectIncome(state) * (V.project - 1);
}

/** The project's growth terms, upkeep share and opening payoff under its form (1 where no form was recorded). */
export function projectFactor(state: GameState, round: number, what: 'growth' | 'upkeepShare' | 'payoff' | 'exportYield'): number {
  const form = projectForm(state, round);
  // an extra order of a round (slots 3 and 4) runs like any other once it opens: its limit is its price (the scenes
  // charge half as much again, in cash, whoever runs it)
  return form ? TUNING.control.project[what][form] ?? 1 : 1;
}

/** Income given up each turn by the assets sold. */
export function assetIncomeForgone(state: GameState): number {
  return soldAssets(state).reduce((sum, asset) => sum + asset.incomePerTurn, 0);
}

/** Income the Treasury receives each turn beyond taxes, from what the state owns and operates: the operating income of
 *  its Great Projects, less the income of the inherited assets it sold (theirs was inside the inherited revenue). */
export function ownershipIncome(state: GameState): number {
  return projectIncome(state) - assetIncomeForgone(state);
}

/** The inherited companies an emergency order took back into public hands and that are still there (engineered
 *  crisis 1: `orders.port`, `orders.bank`, `orders.utility`, written by `term-emergency-orders`). */
const ORDER_FLAGS: Record<string, string> = { port_authority: 'orders.port', development_bank: 'orders.bank', power_utility: 'orders.utility' };
export function retakenAssets(state: GameState): Asset[] {
  return ASSETS.filter(asset => state.flags[ORDER_FLAGS[asset.id] ?? ''] === true && controlOf(state, asset.id) === 'state');
}

/** How much the state really provides, in points (TUNING.control.provision): funded services free at the door, the
 *  Great Projects it operates itself, the registered labour compact, the companies an emergency order took back; less
 *  while its bills are overdue. Written to the
 *  flag `state_provision` at every turn start (game/term-story.ts) for the crisis meters and the scenes to read. */
export function stateProvision(state: GameState): number {
  const P = TUNING.control.provision, f = state.flags;
  let sum = 0;
  for (const ministry of TUNING.control.service.ministries) {
    sum += (P.tier[String(f['budget.' + ministry])] ?? 0) * (P.form[serviceForm(state, ministry)] ?? 0);
  }
  let operators = 0;
  for (const slot of PROJECT_SLOTS) {
    const form = projectForm(state, slot);
    if (form) operators += P.operator[form] ?? 0;
  }
  sum += Math.min(P.operatorMax, operators);
  if (f.labor_compact === true) sum += P.compact;
  sum += retakenAssets(state).length * P.retaken;
  if (arrears(state) > 0) sum *= P.inArrears;
  return Math.round(sum * 100) / 100;
}
