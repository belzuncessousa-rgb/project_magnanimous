// Budget (content/ministries.json) and Congress votes (content/bills.json). Pure, no DOM.
import { chargeObligation, settleArrears } from '../core/arrears';
import { serviceCostShare, serviceEffectShare } from '../core/control';
import { applyEffects, canAfford, pay, regionIds, type CondEffect, type ResourceAmounts } from '../core/effects';
import { test } from '../core/query';
import { actorPenalty } from '../core/turn';
import { TUNING } from '../core/tuning';
import type { GameState } from '../core/types';
import type { Bill, BillClauseAlternative, BillClauseArea, Ministry, Tier } from '../content/schema';

// ------------------------------------------------------------------------------------------------ budget

export interface BudgetChoice {
  tier: Tier;
  /** required for `low`: the one initiative kept alive */
  initiative?: string;
}

export function currentBudget(state: GameState, ministries: Ministry[]): Record<string, BudgetChoice | undefined> {
  const out: Record<string, BudgetChoice | undefined> = {};
  for (const m of ministries) {
    const tier = state.flags[`budget.${m.id}`];
    if (typeof tier !== 'string') continue;
    const init = m.initiatives.find((i) => state.flags[`initiative.${i.id}`] === true);
    out[m.id] = { tier: tier as Tier, initiative: init?.id };
  }
  return out;
}

/** Initiatives a tier funds: cut → none, low → the picked one, regular/high → all. */
export function fundedInitiatives(m: Ministry, c: BudgetChoice): string[] {
  if (c.tier === 'cut') return [];
  if (c.tier === 'low') return c.initiative ? [c.initiative] : [];
  return m.initiatives.map((i) => i.id);
}

/** The department totals per turn. With `state`, what the Treasury pays for them: Health and Education cost it less for
 *  the same total when users pay for the service (core/control.ts serviceCostShare). */
export function budgetCostPerTurn(ministries: Ministry[], choices: Record<string, BudgetChoice | undefined>, state?: GameState): number {
  let fc = 0;
  for (const m of ministries) {
    const c = choices[m.id];
    if (c) fc += (m.tiers[c.tier]?.fc ?? 0) * (state ? serviceCostShare(state, m.id) : 1);
  }
  return fc;
}

/** A service programme's per-turn effects under the form in force: what it adds to living conditions and schooling
 *  reaches each state by the share that form leaves it (less under user-paid services, least in the poorer states). */
function serviceEffects(state: GameState, ministry: string, effects: CondEffect[]): CondEffect[] {
  if (!TUNING.control.service.ministries.includes(ministry)) return effects;
  return effects.flatMap((item): CondEffect[] => {
    const e = item.effect;
    if (e.type !== 'region' || (e.index !== 'col' && e.index !== 'education') || e.delta <= 0) return [item];
    return regionIds(state, e.regions).map(id => ({ ...item, effect: { ...e, regions: [id], delta: e.delta * serviceEffectShare(state, ministry, state.regions[id]!) } }));
  });
}

/** Commit the budget screen: flags `budget.<m>` and `initiative.<id>`, one-off effects for newly funded initiatives. */
export function applyBudget(state: GameState, ministries: Ministry[], choices: Record<string, BudgetChoice>): void {
  for (const m of ministries) {
    const c = choices[m.id];
    if (!c) continue;
    state.flags[`budget.${m.id}`] = c.tier;
    const funded = new Set(fundedInitiatives(m, c));
    for (const i of m.initiatives) {
      const was = state.flags[`initiative.${i.id}`] === true;
      state.flags[`initiative.${i.id}`] = funded.has(i.id);
      if (!was && funded.has(i.id) && !state.flags[`initiative.${i.id}.started`]) {
        state.flags[`initiative.${i.id}.started`] = true;
        applyEffects(state, i.once);
      }
    }
  }
}

/** Turn update: deduct FC per turn and apply recurring tier + initiative effects. */
export function budgetTurn(state: GameState, ministries: Ministry[], inherited = false): void {
  const choices = currentBudget(state, ministries);
  // full term: the inherited department totals are in force (and paid) from the first turn, before Lara signs any
  if (inherited && !state.flags.first_budget_signed) {
    for (const m of ministries) choices[m.id] ??= { tier: m.tiers.low ? 'low' : 'cut' };
  }
  chargeObligation(state, budgetCostPerTurn(ministries, choices, state), 'departments');
  settleArrears(state);
  for (const m of ministries) {
    const c = choices[m.id];
    if (!c) continue;
    applyEffects(state, m.tiers[c.tier]?.effects ?? []);
    const active = state.flags.first_budget_signed
      ? m.initiatives.filter(i => state.flags[`initiative.${i.id}`]).map(i => i.id)
      : fundedInitiatives(m, c);
    for (const id of active) applyEffects(state, serviceEffects(state, m.id, m.initiatives.find((i) => i.id === id)?.perTurn ?? []));
  }
}

// ------------------------------------------------------------------------------------------------ votes

export type Stance = 'for' | 'leaning' | 'undecided' | 'leaning_against' | 'against';

export interface WhipDeal {
  id: string;
  label: string;
  cost: ResourceAmounts;
  /** shift in the party's position (−1..1 scale) */
  delta: number;
  /** flags set when the deal is struck (corruption etc.) */
  flags?: Record<string, number | boolean | string>;
  /** counter flags incremented */
  increments?: string[];
}

export interface PartyProjection {
  party: string;
  name: string;
  seats: number;
  position: number;
  stance: Stance;
  /** fixed by a red line in the bill's terms (e.g. the OPP against any seat change): no deal can move it */
  immovable?: boolean;
  /** the red line in words, for the vote screen row ("Against: the seat change") */
  reason?: string;
}

export interface VoteProjection {
  parties: PartyProjection[];
  yes: number;
  outlook: string;
}

export type VoteResult = 'passed' | 'watered' | 'failed';

export const VOTE = {
  majority: 51,
  wateredFrom: 44,
  forAt: 0.25,
  leaningAt: 0.05,
  undecidedAt: -0.1,
  againstAt: -0.3,
  /** graded stances (author, 2026-11-29): the share of a party's seats that votes yes. Deterministic, no randomness:
   *  a big bench shows partial support, and a deal buys a step rather than flipping the whole bloc. */
  yesShare: { for: 1, leaning: 0.75, undecided: 0.5, leaning_against: 0.25, against: 0 } as Record<Stance, number>,
};

export function stanceOf(p: number): Stance {
  if (p >= VOTE.forAt) return 'for';
  if (p >= VOTE.leaningAt) return 'leaning';
  if (p > VOTE.undecidedAt) return 'undecided';
  if (p > VOTE.againstAt) return 'leaning_against';
  return 'against';
}

export const STANCE_WORD: Record<Stance, string> = { for: 'For', leaning: 'Leaning for', undecided: 'Undecided', leaning_against: 'Leaning against', against: 'Against' };

export interface FiledClause { area: BillClauseArea; alternative: BillClauseAlternative }

/** The alternative filed in each clause area of a bill, read from the area's draft flag. The first alternative of an
 *  area is the current rule: it is what an unset or unknown flag value means, and it is left out unless `all`. */
export function filedClauses(state: GameState, bill: Bill, all = false): FiledClause[] {
  const out: FiledClause[] = [];
  for (const area of bill.clauses ?? []) {
    const value = state.flags[area.flag];
    const filed = area.alternatives.slice(1).find(a => value !== undefined && (a.value === value || String(a.value) === String(value)));
    if (filed) out.push({ area, alternative: filed });
    else if (all && area.alternatives[0]) out.push({ area, alternative: area.alternatives[0] });
  }
  return out;
}

/** Red lines in force: per bench, the reason in words. A bill can carry one on the whole text (`red`, Lessa's
 *  motion) and one per filed clause alternative (the constitutional package, content/bills.json `term_pec`). */
export function redLines(state: GameState, bill: Bill): Record<string, string> {
  const out: Record<string, string> = { ...(bill.red ?? {}) };
  for (const { alternative } of filedClauses(state, bill)) {
    for (const [party, reason] of Object.entries(alternative.red)) out[party] ??= reason;
  }
  return out;
}

/** "Back to the draft" on the vote screen of the constitutional package: the projection becomes the negotiation.
 *  Offered once in the term, wherever the package is voted (the 4.1 sitting or the second reading). */
export function canReturnToDraft(state: GameState, bill: Bill): boolean {
  return bill.id === 'term_pec' && !state.flags.pec_draft_returned;
}

/** Leave the vote screen without a vote: the scene that called it ends and the drafting table reopens
 *  (src/game/term.ts recordTermDecision). No deal is charged and no result is written. */
export function returnToDraft(state: GameState, bill: Bill): boolean {
  if (!canReturnToDraft(state, bill)) return false;
  state.flags.pec_draft_returned = true;
  state.flags.pec_redraft = true;
  return true;
}

/** Parties a bill's own terms fix in place, so no deal is offered or charged. */
export function immovableParties(state: GameState, bill: Bill): string[] {
  return Object.keys(redLines(state, bill));
}

/** Whip deals on offer for a party. OPP prices follow the GDD: small = IPI, medium = more IPI or FC (corruption),
 *  high = FC + the promise of a ministry. */
export function whipOptions(bill: Bill, party: string, state?: GameState): WhipDeal[] {
  if (state && immovableParties(state, bill).includes(party)) return [];
  const corrupt = { increments: ['corruption', 'voice', 'path_corrupt'] };
  if (party === 'opp' && bill.id === 'term_pec') {
    // the package is not bought with money: the OPP's price is a real concession now, or a ministry later, a promise
    // recorded as a bench debt (resolveVote) and collected before the final allocation
    return [
      { id: 'medium-ipi', label: 'A real concession', cost: { IPI: 2 }, delta: 0.6 },
      // after a broken list (party-coalition-calendar, 6.2) the OPP is paid before it votes: no promise is accepted
      ...(state?.flags.bench_debts === 'broken' ? [] : [{ id: 'high', label: 'A ministry, later', cost: {}, delta: 1 }]),
    ];
  }
  if (party === 'opp') {
    const small = bill.whipCosts.opp ?? { IPI: 1 };
    return [
      { id: 'small', label: 'A small favour', cost: small, delta: 0.35 },
      { id: 'medium-ipi', label: 'A real concession', cost: { IPI: 2 }, delta: 0.6 },
      { id: 'medium-fc', label: 'Money for their districts', cost: { FC: 20 }, delta: 0.6, ...corrupt },
      // on the spending ceiling the ministry is a promise only, as on the package: it is written as a bench debt
      // (resolveVote) and collected once, at the coalition calendar (6.2). On other bills it is still paid for now.
      bill.id === 'term_budget'
        ? { id: 'high', label: 'A ministry, later', cost: {}, delta: 1, flags: { opp_ministry_promised: true } }
        : { id: 'high', label: 'A ministry, later', cost: { FC: 30 }, delta: 1, flags: { opp_ministry_promised: true }, ...corrupt },
    ];
  }
  // the independents are a default bloc with one visible swing figure: a senator with a large online following.
  // The only ask is small and public (a post backing the bill): it moves that one seat, never the whole bloc.
  if (party === 'independents') {
    return [{ id: 'swing', label: 'Ask the independent senator for a public post', cost: { PT: 1 }, delta: 0.15, flags: { ['swing_senator.' + bill.id]: true } }];
  }
  const own = bill.whipCosts[party];
  const deals: WhipDeal[] = [];
  if (own) deals.push({ id: 'deal', label: 'Strike their deal', cost: own, delta: 0.6 });
  deals.push({ id: 'favours', label: 'Call in favours', cost: { IPI: 1 }, delta: 0.35 });
  deals.push({ id: 'appeal', label: 'A personal appeal', cost: { PT: 1 }, delta: 0.25 });
  return deals;
}

/** What a whip deal on the spending ceiling or on the constitutional package is: `appeal` (a personal appeal, the
 *  independent senator's public post), `deal` (their own deal, favours called in, a concession), `money` (district
 *  money), `ministry` (a ministry promised). An appeal promises nothing, so it leaves no debt (resolveVote). */
export function benchDebt(dealId: string): 'appeal' | 'deal' | 'money' | 'ministry' {
  if (dealId === 'appeal' || dealId === 'swing') return 'appeal';
  if (dealId === 'medium-fc') return 'money';
  if (dealId === 'high') return 'ministry';
  return 'deal';
}

/** Rules of a constitutional vote (mechanics-pec.md section 7.2). */
export const CONSTITUTIONAL = {
  /** affirmative votes required */
  required: 60,
  /** "favours" can be called in on at most this many benches in one vote */
  favoursMax: 2,
  /** each bench's opinion of Lara reaches its stance: position per opinion point, capped either way */
  opinion: 0.03,
  opinionCap: 0.15,
};

/** Deals that are favours (influence spent on a bench): the cap of a constitutional vote counts these. */
const FAVOURS = ['favours', 'small'];

export function constitutionalVote(bill: Bill): boolean {
  return ['term_pec', 'term_lessa', 'term_lessa_return', 'tekoku_federal_settlement', 'tekoku_separation'].includes(bill.id);
}

/** How many more benches can still be asked for favours on this bill (Infinity on an ordinary bill). */
export function favoursLeft(bill: Bill, deals: Record<string, string>, state?: GameState): number {
  if (!constitutionalVote(bill)) return Infinity;
  return CONSTITUTIONAL.favoursMax - Object.values(admittedDeals(bill, deals, state)).filter(id => FAVOURS.includes(id)).length;
}

/** The deals that count: on offer for that bench on this bill (a red line offers none) and, on a constitutional
 *  vote, favours on the first two benches only. The projection, the price and the vote all read this one list. */
export function admittedDeals(bill: Bill, deals: Record<string, string>, state?: GameState): Record<string, string> {
  const out: Record<string, string> = {};
  let favours = 0;
  for (const [party, id] of Object.entries(deals)) {
    if (!whipOptions(bill, party, state).some(d => d.id === id)) continue;
    if (constitutionalVote(bill) && FAVOURS.includes(id)) {
      if (favours >= CONSTITUTIONAL.favoursMax) continue;
      favours++;
    }
    out[party] = id;
  }
  return out;
}

const DEBT_WEIGHT = { appeal: 0, deal: 1, money: 2, ministry: 3 };

export function projectVote(state: GameState, bill: Bill, deals: Record<string, string> = {}): VoteProjection {
  const parties: PartyProjection[] = [];
  const red = redLines(state, bill);
  const filed = filedClauses(state, bill);
  const constitutional = constitutionalVote(bill);
  const admitted = admittedDeals(bill, deals, state);
  for (const a of Object.values(state.actors)) {
    if (a.kind !== 'party' || !a.seats) continue;
    const reason = red[a.id];
    if (reason !== undefined) {
      parties.push({ party: a.id, name: a.name, seats: a.seats, position: -1, stance: 'against', immovable: true, reason });
      continue;
    }
    const pos = bill.positions[a.id] ?? { base: 0, ifs: [] };
    let p = pos.base;
    for (const f of pos.ifs) if (test(state, f.when)) p += f.delta;
    // each filed clause moves the bench by its entry in the bill's clause table
    for (const { alternative } of filed) p += alternative.positions[a.id] ?? 0;
    // alignment: moving toward the party's compass since the start of the game wins support, away loses it
    if (a.alignStart !== undefined) p += TUNING.alignment.kVote * (a.alignStart - actorPenalty(state, a));
    // constitutional votes: how Lara has treated the bench so far reaches its stance on the text
    if (constitutional) p += Math.max(-CONSTITUTIONAL.opinionCap, Math.min(CONSTITUTIONAL.opinionCap, CONSTITUTIONAL.opinion * a.loyalty));
    const dealId = admitted[a.id];
    if (dealId) p += whipOptions(bill, a.id, state).find((d) => d.id === dealId)?.delta ?? 0;
    p = Math.max(-1, Math.min(1, p));
    parties.push({ party: a.id, name: a.name, seats: a.seats, position: p, stance: stanceOf(p) });
  }
  parties.sort((x, y) => y.seats - x.seats);
  const yes = yesSeats(parties);
  const required = constitutional ? CONSTITUTIONAL.required : VOTE.majority;
  const outlook = yes >= required + 5 ? 'Likely to pass' : yes >= required ? 'On a knife edge' :
    !constitutional && yes >= VOTE.wateredFrom ? 'Short - they may water it down' : 'Likely to fail';
  return { parties, yes, outlook };
}

/** Each party contributes its stance's share of seats (VOTE.yesShare), rounded down. */
export function yesSeats(parties: PartyProjection[]): number {
  return parties.reduce((yes, p) => yes + Math.floor(p.seats * VOTE.yesShare[p.stance] + 1e-9), 0);
}

export function dealsCost(bill: Bill, deals: Record<string, string>, state?: GameState): ResourceAmounts {
  const total: ResourceAmounts = {};
  for (const [party, id] of Object.entries(admittedDeals(bill, deals, state))) {
    const d = whipOptions(bill, party, state).find((x) => x.id === id);
    if (!d) continue;
    for (const [k, v] of Object.entries(d.cost)) total[k as keyof ResourceAmounts] = (total[k as keyof ResourceAmounts] ?? 0) + (v ?? 0);
  }
  return total;
}

/** Pay for the deals, apply their flags, resolve and write `vote.<id>` / `vote.<id>.margin`. Null if unaffordable. */
export function resolveVote(state: GameState, bill: Bill, deals: Record<string, string>): { result: VoteResult; yes: number; margin: number } | null {
  const cost = dealsCost(bill, deals, state);
  if (!canAfford(state, cost)) return null;
  const { yes } = projectVote(state, bill, deals);
  pay(state, cost);
  for (const [party, id] of Object.entries(admittedDeals(bill, deals, state))) {
    // a deal with a party the bill's terms fix in place, or a favour beyond the cap, is never charged or recorded
    const d = whipOptions(bill, party, state).find((x) => x.id === id);
    if (!d) continue;
    for (const [k, v] of Object.entries(d.flags ?? {})) state.flags[k] = v;
    for (const k of d.increments ?? []) state.flags[k] = (Number(state.flags[k]) || 0) + 1;
    // what the ceiling or the package was bought with stays owed to that bench (collected before the final
    // allocation, a later stage). A bench owed twice keeps the heavier debt.
    // A personal appeal (and the independent senator's public post) promises nothing and is not a debt: breaking a
    // list needs a promise to break (representation review, round 2). `bench_debt_bill.<party>` names the bill the
    // heaviest debt came from, so the calendar can say what was bought.
    if ((bill.id === 'term_budget' || bill.id === 'term_pec') && benchDebt(id) !== 'appeal') {
      const owed = benchDebt(id);
      const before = state.flags['bench_debt.' + party] as keyof typeof DEBT_WEIGHT | undefined;
      if (before === undefined || !(before in DEBT_WEIGHT) || DEBT_WEIGHT[owed] >= DEBT_WEIGHT[before]) {
        state.flags['bench_debt.' + party] = owed;
        state.flags['bench_debt_bill.' + party] = bill.id;
      }
      state.flags['bench_debt.any'] = true;
    }
  }
  const constitutional = constitutionalVote(bill);
  const result: VoteResult = constitutional ? (yes >= CONSTITUTIONAL.required ? 'passed' : 'failed') :
    yes >= VOTE.majority ? 'passed' : yes >= VOTE.wateredFrom ? 'watered' : 'failed';
  state.flags[`vote.${bill.id}`] = result;
  state.flags[`vote.${bill.id}.margin`] = yes - 50;
  return { result, yes, margin: yes - 50 };
}
