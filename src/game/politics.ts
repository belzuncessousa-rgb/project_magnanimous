// Budget (content/ministries.json) and Congress votes (content/bills.json). Pure, no DOM.
import { paidShare } from '../core/fiscal';
import { arrears, chargeObligation, settleArrears } from '../core/arrears';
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
    if (e.type !== 'region' || !['col', 'education', 'health', 'household'].includes(e.index) || e.delta <= 0) return [item];
    return regionIds(state, e.regions).map(id => ({ ...item, effect: { ...e, regions: [id], delta: e.delta * serviceEffectShare(state, ministry, state.regions[id]!) } }));
  });
}

/** What a programme delivers this turn while bills are overdue: only the paid share of what it builds or provides
 *  (schooling, infrastructure, health, household income). Nothing else about it changes. */
function delivered(state: GameState, effects: CondEffect[]): CondEffect[] {
  const share = paidShare(state);
  if (share >= 1) return effects;
  return effects.map((item): CondEffect => {
    const e = item.effect;
    return e.type === 'region' && e.delta > 0 && ['education', 'infrastructure', 'health', 'household'].includes(e.index) ? { ...item, effect: { ...e, delta: e.delta * share } } : item;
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

const TIER_ORDER: Tier[] = ['cut', 'low', 'regular', 'high'];

/** BAL-02 experiment B: the austerity answer to the debt crisis cuts while anything is overdue (TUNING.arrears.austerityStep). */
export function austerityActive(state: GameState): boolean {
  return TUNING.arrears.austerityStep > 0 && state.flags.debt_crisis_response === 'austerity' && arrears(state) > 0;
}

/** The tiers a department is paid and run at this turn: the signed ones, or under austerity each one step(s) lower, never
 *  below `low` and only to a tier the department has. The signed tiers are kept: the cut ends when the balance is paid. */
export function austerityTiers(state: GameState, ministries: Ministry[], choices: Record<string, BudgetChoice | undefined>): Record<string, BudgetChoice | undefined> {
  if (!austerityActive(state)) return choices;
  const out: Record<string, BudgetChoice | undefined> = {};
  for (const m of ministries) {
    const c = choices[m.id];
    if (!c) continue;
    let i = TIER_ORDER.indexOf(c.tier);
    for (let k = 0; k < TUNING.arrears.austerityStep && i > 1; k++) { i--; while (i > 1 && !m.tiers[TIER_ORDER[i]!]) i--; }
    out[m.id] = { ...c, tier: m.tiers[TIER_ORDER[i]!] ? TIER_ORDER[i]! : c.tier };
  }
  return out;
}

/** Turn update: deduct FC per turn and apply recurring tier + initiative effects. */
export function budgetTurn(state: GameState, ministries: Ministry[], inherited = false): void {
  const signed = currentBudget(state, ministries);
  // full term: the inherited department totals are in force (and paid) from the first turn, before Lara signs any
  if (inherited && !state.flags.first_budget_signed) {
    for (const m of ministries) signed[m.id] ??= { tier: m.tiers.low ? 'low' : 'cut' };
  }
  const choices = austerityTiers(state, ministries, signed);
  if (choices !== signed) {
    state.flags.austerity_turns = Number(state.flags.austerity_turns ?? 0) + 1;
    state.flags.austerity_saved = Math.round((Number(state.flags.austerity_saved ?? 0) + budgetCostPerTurn(ministries, signed, state) - budgetCostPerTurn(ministries, choices, state)) * 10) / 10;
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
    for (const id of active) applyEffects(state, delivered(state, serviceEffects(state, m.id, m.initiatives.find((i) => i.id === id)?.perTurn ?? [])));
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
  /** held by a red line in the bill's terms that it has not swallowed (e.g. the OPP against any seat change): no deal
   *  is offered to it. A swallowed red line (see AGREEABILITY) leaves this unset. */
  immovable?: boolean;
  /** the red line in words, for the vote screen row ("Against: the seat change") */
  reason?: string;
  /** the red line was crossed and the bench votes the text anyway, for what it was promised and what else is in it */
  swallowed?: boolean;
  /** one or two plain sentences on why the bench stands where it does, for the vote screen (no numbers) */
  why?: string;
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

/** Parties a bill's own terms hold in place, so no deal is offered or charged: a red line crossed and not swallowed. */
export function immovableParties(state: GameState, bill: Bill): string[] {
  return Object.keys(redLines(state, bill)).filter(party => !swallows(state, bill, party));
}

// ------------------------------------------------------------------------------------------------ agreeability
//
// Author, 2 December 2026: "Parties should have scores of agreeability, so even a party severely against one policy
// could swallow it, should the rest meet their demands (or maybe some side-demands that are not in the PEC)."
// And, the same day: decisions become numbers through the simulation, not through flat bonuses read from flags.
//
// A red line is no longer the end of the conversation: it has a price, and the bench's goodwill is counted against
// it. Goodwill is built from simulated state only (`benchGoodwill`):
//   - the bench's opinion of Lara (the party actor's loyalty, -10..10, which drifts to a rest value: src/core/turn.ts),
//     at `opinion` a point and without the small cap of an ordinary constitutional vote;
//   - how far her compass has moved toward or away from the party's since the term began (the alignment term every
//     vote already reads);
//   - every other clause of the filed text, by that bench's entry in the clause table (liked clauses add, disliked
//     ones subtract).
// The price is the red line's own figure in content/bills.json (`price`, default 1), scaled by the bench's capacity:
// a bench that has been weakened holds its line less firmly, a strengthened one more.
// A bench swallows its red line when its goodwill reaches the price. A swallowed line still weighs on the vote
// (`swallowed`) and the bench never does better than "Leaning for": a quarter of it stays home.
//
// Nothing here reads a promise flag. A side-demand accepted in a bench's room (`party-benches-rooms`, 4.1) raises
// that party's opinion rest value, so it holds until the vote and after; a broken one lowers it for good
// (src/game/benches.ts). The only flag terms left are prices on choices: which deals a bench offers and what they
// cost (Livia's rule below), and the words on the vote screen.

export const AGREEABILITY = {
  /** goodwill per point of the bench's opinion of Lara */
  opinion: 0.1,
  /** the price of a red line that names none in content/bills.json */
  price: 1,
  /** the capacity at which a bench holds its line at exactly its price (the default capacity of a party) */
  capacity: 50,
  /** the price never falls below, or rises above, these shares of itself through capacity */
  capacityRange: [0.6, 1.4],
  /** what a swallowed red line still takes from the bench's position */
  swallowed: -0.5,
  /** Livia's rule: one more point of influence for any favour, deal or concession from a bench already owed */
  owedFavour: 1,
};

/** The side-demands Lara accepted from a bench in its room: the ids of the `side.<party>.<id>` flags. For what the
 *  scenes and the vote screen say; the vote itself reads the opinion those promises moved. */
export function sideDemands(state: GameState, party: string): string[] {
  const prefix = 'side.' + party + '.';
  return Object.keys(state.flags).filter(key => key.startsWith(prefix) && state.flags[key] === true).map(key => key.slice(prefix.length)).sort();
}

/** Livia's rule: a bench that is already owed (a budget favour, an earlier deal on the package) or that has seen a
 *  promise broken (`side_broken.<party>`). A promise made in its room the same day is not "already". */
export function owedBench(state: GameState, party: string): boolean {
  if (state.flags['side_broken.' + party]) return true;
  if (state.flags['bench_debt.' + party] === undefined) return false;
  return !sideDemands(state, party).length || state.flags['bench_owed_before.' + party] === true;
}

/** The price of the red lines the bill crosses for this bench: the dearest of them, scaled by its capacity. */
export function redLinePrice(state: GameState, bill: Bill, party: string): number {
  let price = bill.red[party] !== undefined ? AGREEABILITY.price : 0;
  for (const { alternative } of filedClauses(state, bill)) {
    if (alternative.red[party] !== undefined) price = Math.max(price, alternative.redPrice?.[party] ?? AGREEABILITY.price);
  }
  const [low, high] = AGREEABILITY.capacityRange;
  const capacity = state.actors[party]?.capacity ?? AGREEABILITY.capacity;
  return price * Math.max(low!, Math.min(high!, capacity / AGREEABILITY.capacity));
}

/** What the bench is willing to forgive: its opinion of Lara, her compass against its own, and the rest of the text. */
export function benchGoodwill(state: GameState, bill: Bill, party: string): number {
  const a = state.actors[party];
  if (!a) return 0;
  let goodwill = AGREEABILITY.opinion * a.loyalty;
  if (a.alignStart !== undefined) goodwill += TUNING.alignment.kVote * (a.alignStart - actorPenalty(state, a));
  for (const { alternative } of filedClauses(state, bill)) if (alternative.red[party] === undefined) goodwill += alternative.positions[party] ?? 0;
  return goodwill;
}

/** True when the bill crosses the bench's red line and the bench votes it anyway. */
export function swallows(state: GameState, bill: Bill, party: string): boolean {
  if (redLines(state, bill)[party] === undefined) return false;
  return benchGoodwill(state, bill, party) >= redLinePrice(state, bill, party) - 1e-9;
}

/** The area of a clause in words: the part of its label before the colon ("State finance"). */
function areaWord(label: string): string {
  return (label.split(':')[0] ?? label).split(' by ')[0]!.trim().toLowerCase();
}

function listWords(words: string[]): string {
  const unique = [...new Set(words)];
  return unique.length <= 1 ? unique.join('') : unique.slice(0, -1).join(', ') + ' and ' + unique[unique.length - 1];
}

/** The bench's opinion of the government in words (no figure reaches the screen). */
function opinionWords(loyalty: number): string {
  return loyalty >= 6 ? 'It thinks very well of the government.' : loyalty >= 3 ? 'It thinks well of the government.'
    : loyalty > -3 ? '' : loyalty > -6 ? 'It thinks poorly of the government.' : 'It thinks very poorly of the government.';
}

/** Why a bench stands where it does, in plain words and without a figure: its red line and what is still missing,
 *  what it thinks of the government, what it was promised, the clauses it likes and dislikes, and whether it is owed. */
export function benchWhy(state: GameState, bill: Bill, party: string): string {
  const red = redLines(state, bill)[party];
  const sides = sideDemands(state, party).length;
  const broken = state.flags['side_broken.' + party] === true;
  const liked: string[] = [], disliked: string[] = [];
  for (const { alternative } of filedClauses(state, bill)) {
    if (alternative.red[party] !== undefined) continue;
    const d = alternative.positions[party] ?? 0;
    if (d >= 0.1) liked.push(areaWord(alternative.label));
    else if (d <= -0.1) disliked.push(areaWord(alternative.label));
  }
  const likes = liked.length ? `It likes the clauses on ${listWords(liked)}.` : '';
  const dislikes = disliked.length ? `It dislikes the clauses on ${listWords(disliked)}.` : '';
  const thinks = opinionWords(state.actors[party]?.loyalty ?? 0);
  const promise = broken ? 'A promise to it was broken.' : sides > 1 ? 'Two promises were made to it.' : sides ? 'A promise was made to it.' : '';
  const out: string[] = [];
  if (red !== undefined && !swallows(state, bill, party)) {
    // how far it is from crossing the line, in words
    const short = redLinePrice(state, bill, party) - benchGoodwill(state, bill, party);
    out.push(`Its red line: ${red}.`, promise, thinks, likes, dislikes,
      short <= 0.25 ? 'It is close to voting the text anyway: a little more goodwill, or one more of its clauses.'
        : short <= 0.6 ? 'It would need to think better of the government, or to find more of its clauses in the text.'
          : 'It is far from crossing that line.');
    return out.filter(Boolean).join(' ');
  }
  if (red !== undefined) out.push(`It votes a text that crosses its red line (${red}). Part of the bench stays home.`);
  out.push(promise, thinks, likes, dislikes);
  if (owedBench(state, party)) out.push(broken ? 'Any favour costs more.' : 'It is already owed: a favour costs more.');
  return out.filter(Boolean).join(' ');
}

/** Whip deals on offer for a party. OPP prices follow the GDD: small = IPI, medium = more IPI or FC (corruption),
 *  high = FC + the promise of a ministry. */
export function whipOptions(bill: Bill, party: string, state?: GameState): WhipDeal[] {
  const deals = plainWhipOptions(bill, party, state);
  // Livia's rule (term-pec-vote): a bench already owed asks more for a second favour. On the constitutional package
  // every favour, deal or concession bought from such a bench costs one more point of influence. An appeal promises
  // nothing and a ministry promised costs nothing now: neither changes. After a broken side-demand the bench charges
  // the same on every bill. This is a price on a choice, read from what the scenes remember; the vote itself reads
  // the bench's opinion.
  if (!state || !(bill.id === 'term_pec' || state.flags['side_broken.' + party]) || !owedBench(state, party)) return deals;
  return deals.map(d => (benchDebt(d.id) === 'appeal' || !Object.keys(d.cost).length || d.cost.FC) ? d : { ...d, cost: { ...d.cost, IPI: (d.cost.IPI ?? 0) + AGREEABILITY.owedFavour } });
}

function plainWhipOptions(bill: Bill, party: string, state?: GameState): WhipDeal[] {
  if (state && immovableParties(state, bill).includes(party)) return [];
  const corrupt = { increments: ['corruption', 'voice', 'path_corrupt'] };
  if (party === 'opp' && bill.id === 'term_pec') {
    // the package is not bought with money: the OPP's price is a real concession now, or a ministry later, a promise
    // recorded as a bench debt (resolveVote) and collected before the final allocation
    return [
      { id: 'medium-ipi', label: 'A real concession', cost: { IPI: 2 }, delta: 0.6 },
      // after a broken list (party-coalition-calendar, 6.2) the OPP is paid before it votes: no promise is accepted
      // a ministry already promised in Odel's room (`side.opp.ministry`) is not promised a second time
      ...(state?.flags.bench_debts === 'broken' || state?.flags['side.opp.ministry'] ? [] : [{ id: 'high', label: 'A ministry, later', cost: {}, delta: 1 }]),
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
    const swallowed = reason !== undefined && swallows(state, bill, a.id);
    const why = constitutional ? benchWhy(state, bill, a.id) : '';
    if (reason !== undefined && !swallowed) {
      parties.push({ party: a.id, name: a.name, seats: a.seats, position: -1, stance: 'against', immovable: true, reason, ...(why ? { why } : {}) });
      continue;
    }
    const pos = bill.positions[a.id] ?? { base: 0, ifs: [] };
    let p = pos.base;
    for (const f of pos.ifs) if (test(state, f.when)) p += f.delta;
    // each filed clause moves the bench by its entry in the bill's clause table
    for (const { alternative } of filed) p += alternative.positions[a.id] ?? 0;
    // a red line it swallowed still weighs
    if (swallowed) p += AGREEABILITY.swallowed;
    // alignment: moving toward the party's compass since the start of the game wins support, away loses it
    if (a.alignStart !== undefined) p += TUNING.alignment.kVote * (a.alignStart - actorPenalty(state, a));
    // constitutional votes: how Lara has treated the bench so far reaches its stance on the text
    if (constitutional) p += Math.max(-CONSTITUTIONAL.opinionCap, Math.min(CONSTITUTIONAL.opinionCap, CONSTITUTIONAL.opinion * a.loyalty));
    const dealId = admitted[a.id];
    if (dealId) p += whipOptions(bill, a.id, state).find((d) => d.id === dealId)?.delta ?? 0;
    p = Math.max(-1, Math.min(1, p));
    // a bench that swallowed its red line never does better than "Leaning for"
    if (swallowed) p = Math.min(p, VOTE.forAt - 0.01);
    parties.push({ party: a.id, name: a.name, seats: a.seats, position: p, stance: stanceOf(p), ...(swallowed ? { swallowed, reason: 'swallows ' + reason } : {}), ...(why ? { why } : {}) });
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
