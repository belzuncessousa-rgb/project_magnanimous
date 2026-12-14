// Engine pieces of chapter 5, "What will you build or sell for the long run?" (docs/story/arcs/_MERGED-PROPOSAL.md,
// section 2 "Chapter 5" as amended by draft 2, sections B and D). Each piece exists for one scene:
// - the second debt decision (`term-debt-second`, 5.1): what each of the eight ways to owe does to the balance, the
//   rate, the powers and the economy. Repudiation and suspension are direct shocks to output, not crises;
// - the Tabernacle's reach, the counter behind the vigil meter (`faith_unrest`, scene `term-crisis-vigil`);
// - the degree of submission as a flag, so the National Front's meter (`nf_mobilization`) can read it;
// - what an unplayed meeting of chapter 5 leaves behind, so that skipping is an answer and not a hole;
// - the partner's advance on the second Great Project (`term-project-second`, 5.3), returned if nothing is signed.
// Deferred (noted where they would live): a balance split by creditor with its own schedule (one blended rate relief
// is kept instead), the three-turn crowding-out of a bond issue (one small shock), the bond's second auction (7.1).
import { applyEffect } from '../core/effects';
import { TUNING } from '../core/tuning';
import type { GameState } from '../core/types';
import { foreignCharge, submission } from './election';

export const CHAPTER_FIVE_TUNING = {
  debt: {
    /** share of the balance moved to the new creditor, and the fraction of the rate saved on that share */
    zharan: { share: 0.4, saved: 0.5 },
    /** the same saving by the answer about the port at 4.3 (review round 2 B39 / M21: Sadrah says the price depends on
     *  it): the thirty-year lease, the berth, a refusal. `saved` above is the offer when the port was never discussed.
     *  On the share moved that is 24%, 20% and 14% off the whole interest bill; the Federation's loan is 10%. */
    zharanByPort: { lease: 0.6, berth: 0.5, refused: 0.35 } as Record<string, number>,
    /** the Fund's rollover after the bargain with Pryce at 4.2 ("a longer schedule and a lower charge"): the fraction
     *  of the rate saved on the share the Fund renews (B39 / M21): 1.2% off the interest bill */
    rollover: { share: 0.3, bargainSaved: 0.1 },
    federation: { share: 0.3, saved: 1 / 3 },
    /** domestic bonds: share of the balance sold to savers; the rate they ask falls from `worst` to `best` with
     *  Lara's IDEN and national approval, and can be above the Fund's for an unpopular, outward-looking government */
    bonds: { share: 0.15, worst: 0.05, best: 0.025, crowding: 0.4 },
    /** repudiating the overpriced share: part of the balance written off, one shock to output (%) that turn */
    repudiate: { writeOff: 0.15, shock: 2 },
    /** suspending payments: interest stops; that turn output takes a larger shock (%) and order falls in every
     *  state (queues at the banks). Both come back; what lasts is on the debt meter (TUNING.debt.meter.suspended):
     *  investment, order and approval rest lower for the rest of the term */
    suspend: { shock: 4, stability: -4 },
    /** the Federation's trade preference, cut once (multiplier on its trade with Kunasai) */
    tradeCut: 0.75,
  },
  faith: {
    /** the Tabernacle grows by this much every chapter from chapter 3, where the state is absent */
    perChapter: 1,
    withoutSchooling: 1,
    withSchooling: -1,
    /** and by this much when living conditions fell in Mognagna or Tapira during the chapter */
    southFell: 1,
    southTolerance: 0.5,
  },
} as const;

const reached = (state: GameState, chapter: number, turn: number) => state.chapter > chapter || (state.chapter === chapter && state.turn >= turn);

/** One turn's loss of output in every state, in %. The rest value is not touched: production comes back to where
 *  the economy's inputs put it. */
export function outputShock(state: GameState, pct: number): void {
  const k = 1 - pct / 100;
  for (const r of Object.values(state.regions)) r.output *= k;
}
const shock = outputShock;

/** The Federation's trade preference is cut once in the term, whichever scene causes it (`trade_preference_cut`). */
export function cutTradePreference(state: GameState): void {
  const f = state.flags;
  if (f.trade_preference_cut) return;
  f.trade_preference_cut = true;
  if (f.federation_preferences_cut) return; // already withdrawn by Congress in chapter 4
  const federation = state.countries.federation;
  if (federation) applyEffect(state, { type: 'country', country: 'federation', stat: 'trade', delta: -(1 - CHAPTER_FIVE_TUNING.debt.tradeCut) * federation.trade });
}

/** The rate savers ask for a domestic bond, per turn. */
export function bondRate(state: GameState): number {
  const B = CHAPTER_FIVE_TUNING.debt.bonds;
  const regions = Object.values(state.regions);
  const approval = regions.reduce((sum, r) => sum + r.approval, 0) / Math.max(1, regions.length);
  const trust = Math.max(0, Math.min(1, ((state.compass.IDEN ?? 0) + 4) / 8 * 0.6 + (approval - 30) / 40 * 0.4));
  return B.worst - (B.worst - B.best) * trust;
}

/** Payments are suspended (the Treasury sitting of 5.1, or the answer to a debt crisis): interest stops, the Fund
 *  closes, the Federation cuts the preference, output and order take one shock. The debt meter carries it for the
 *  rest of the term (TUNING.debt.meter.suspended). Once. */
export function suspendPayments(state: GameState): void {
  const f = state.flags, D = CHAPTER_FIVE_TUNING.debt;
  if (f.debt_default) return;
  f.debt_default = true;
  f.no_more_fund = true;
  delete f.fund_conditions;
  state.nation.amortization = 0;
  if (Number(f.debt_policy) === 1) f.debt_policy = 3;
  shock(state, D.suspend.shock);
  applyEffect(state, { type: 'region', regions: 'all', index: 'stability', delta: D.suspend.stability });
  cutTradePreference(state);
}

/** `term-debt-second` has been played: apply the way to owe that was chosen (`debt_second`), once. */
function applyDebtSecond(state: GameState): void {
  const f = state.flags, D = CHAPTER_FIVE_TUNING.debt;
  if (f.debt_second_applied || typeof f.debt_second !== 'string') return;
  f.debt_second_applied = true;
  const fundRate = TUNING.debt.interestRatePerTurn;
  const relief = (amount: number) => { f.debt_rate_relief = Number(f.debt_rate_relief ?? 0) + amount; };
  switch (f.debt_second) {
    case 'zharan':
      // read before the collateral below turns a refusal into a lease
      relief(D.zharan.share * fundRate * (D.zharanByPort[String(f.zharan_port)] ?? D.zharan.saved));
      f.debt_creditor = 'zharan';
      delete f.fund_conditions;
      // the collateral: the berth at Katanaí, on a lease, unless a berth was already granted at 4.3
      if (f.zharan_port !== 'lease' && f.zharan_port !== 'berth') f.zharan_port = 'lease';
      cutTradePreference(state);
      break;
    case 'federation':
      relief(D.federation.share * fundRate * D.federation.saved);
      f.debt_creditor = 'federation';
      delete f.fund_conditions;
      break;
    case 'bonds': {
      const rate = bondRate(state);
      f.debt_bonds = true;
      f.debt_bond_rate = rate;
      // the proceeds repay the Fund's conditional loan first: its conditions end with it
      delete f.fund_conditions;
      relief(D.bonds.share * (fundRate - rate));
      shock(state, D.bonds.crowding);
      break;
    }
    case 'repudiate':
      state.nation.debt = (state.nation.debt ?? 0) * (1 - D.repudiate.writeOff);
      f.debt_repudiated = 'odious';
      f.no_more_fund = true;
      delete f.fund_conditions;
      shock(state, D.repudiate.shock);
      cutTradePreference(state);
      break;
    case 'suspend':
      suspendPayments(state);
      break;
    case 'rollover':
      // the Fund's list of companies comes due unless the terms were eased (2.1) or bargained with Pryce (4.2)
      if (f.fund_conditions && !f.pryce_bargain && !f.fund_terms_eased) f.fund_privatisation = true;
      if (f.pryce_bargain) relief(D.rollover.share * fundRate * D.rollover.bargainSaved);
      break;
    default:
      break; // hold, paydown: the schedule or the debt screen already says it
  }
}

/** The Tabernacle's reach (religion dossier): it grows by itself, faster where the state opens no classroom and where
 *  the south got poorer during the chapter. Counted once per chapter from chapter 3. */
function tabernacleReach(state: GameState): void {
  const f = state.flags, T = CHAPTER_FIVE_TUNING.faith;
  if (state.chapter < 3 || f.tabernacle_reach_chapter === state.chapter) return;
  let grown: number = T.perChapter;
  if (f['initiative.basic_education']) grown += T.withSchooling;
  else grown += T.withoutSchooling;
  let fell = false;
  for (const id of ['mognagna', 'tapira']) {
    const r = state.regions[id];
    if (!r) continue;
    const before = f['tabernacle_col.' + id];
    if (typeof before === 'number' && r.col < before - T.southTolerance) fell = true;
    f['tabernacle_col.' + id] = r.col;
  }
  if (fell) grown += T.southFell;
  // a visit that was kept takes one from it locally (the hall feels seen)
  if (f.tabernacle_visit_status === 2 && !f.tabernacle_visit_counted) { grown -= 1; f.tabernacle_visit_counted = true; }
  f.tabernacle_reach = Math.max(0, Number(f.tabernacle_reach ?? 0) + grown);
  f.tabernacle_reach_chapter = state.chapter;
}

/**
 * What an unplayed meeting of chapter 5 leaves behind.
 * - `term-tapira` (5.2) not played: the growers' association gets no answer. `tapira_bailout = 'unanswered'`.
 * - `party-fff-donations` (5.3) not played: the Alliance's clause goes to the order paper without a government
 *   position and is not called. `church_donations_position = 'unanswered'`.
 * - `diplomacy-mondrath-note` (5.3) not played: the note is not answered. `mondrath_note = 'unanswered'`; the
 *   Chancellery takes offence only when it was already cold.
 * - the Ibira visit (`term-dry-river` at 5.2, `region-ibira-landing` at 6.1) not played: the river border is left as
 *   it is. `tarev_stance = 'none'` from 6.2 unless an earlier host wrote it; `ibira_camp` stays unset (nobody decided).
 * `personal-celia-sunday` leaves `day_off` unset on purpose (never took one), `term-export-order` leaves the yard as it is.
 */
export function chapterFiveSkips(state: GameState): void {
  const f = state.flags;
  const done = (id: string) => state.completedScenes.includes(id);
  if (reached(state, 5, 3) && !done('term-tapira') && f.tapira_bailout === undefined && !f.planting_order && !f.planting_wait) {
    f.tapira_bailout = 'unanswered';
  }
  if (reached(state, 6, 1)) {
    if (!done('party-fff-donations') && f.church_donations_position === undefined) f.church_donations_position = 'unanswered';
    if (!done('diplomacy-mondrath-note') && f.mondrath_note === undefined) {
      f.mondrath_note = 'unanswered';
      // a note nobody answered costs the relation what leaving it with the others costs in the scene
      applyEffect(state, { type: 'country', country: 'mondrath', stat: 'relation', delta: -1 });
    }
  }
  if (reached(state, 6, 2) && f.tarev_stance === undefined) f.tarev_stance = 'none';
}

/** The partner's advance on the second Great Project (5.3) goes back when no work order was signed by 7.1. */
function returnAdvance(state: GameState): void {
  const f = state.flags;
  const advance = Number(f.project2_advance ?? 0);
  if (!reached(state, 7, 1) || advance <= 0 || f.project2_awarded || f.project2_advance_returned) return;
  f.project2_advance_returned = true;
  state.resources.FC = Math.max(0, state.resources.FC - advance);
}

/** `term-export-order` comes back when a project that opened later gives the meeting a new item (the same gates as
 *  the scene's `when`: the rail order, the ore offtake, ore on the railway, Mognagna's harvest for Zharan). */
function reopenExportOrder(state: GameState): void {
  const f = state.flags;
  if (!state.completedScenes.includes('term-export-order')) return;
  // `project.<id>` (course.ts) covers the extra order of each round as well as the two rounds
  const open = (id: number) => f.project1_operating === id || f.project2_operating === id || f['project.' + id] === 'operating';
  const buyers = f.rail_equipment_loan_drawn || f.arenza_terms === 'signed' || f.arenza_terms === 'narrow';
  const mine = open(1) && !(f.project1_operating === 1 && f.taua_award_scope === 'road');
  const item = (open(5) && !f.river_freight_agreement) || (open(4) && buyers && !f.rail_export_order) || (mine && !f.ore_offtake) || (mine && open(4) && !f.ore_on_rail)
    || (open(3) && open(4) && state.completedScenes.includes('p2-sadrah') && !f.zharan_trade);
  if (item) state.completedScenes = state.completedScenes.filter(id => id !== 'term-export-order');
}

/** At the start of every turn (hooked from prepareStoryTurn). */
export function prepareChapterFive(state: GameState): void {
  const f = state.flags;
  if (f.term_ending) return;
  // `submission_degree` is the scenes' own count (Kesht's line at the rally reads it); `foreign_charge` is what the
  // Front's meter reads: Solano's charge as the vote counts it, from the relations with the powers and her compass
  if (state.chapter >= 4) { f.submission_degree = submission(state); f.foreign_charge = Math.round(foreignCharge(state).total * 100) / 100; }
  // what Fontes says of the savers at the Treasury sitting (5.1): would they lend below the Fund's rate or above it
  if (state.chapter === 5 && !f.debt_second) f.bond_offer = bondRate(state) < TUNING.debt.interestRatePerTurn ? 'better' : 'worse';
  tabernacleReach(state);
  chapterFiveSkips(state);
  returnAdvance(state);
  reopenExportOrder(state);
}

/** After a scene (hooked from finishStoryEncounter). */
export function finishChapterFive(state: GameState, id: string): void {
  const f = state.flags;
  if (id === 'term-debt-second') applyDebtSecond(state);
  // the first Ibira host taken writes the stance on the river border; remember the turn (the border crisis waits one)
  if ((id === 'term-dry-river' || id === 'region-ibira-landing') && f.tarev_stance_host === 'ibira' && f.tarev_stance_turn === undefined) {
    f.tarev_stance_turn = state.turnIndex;
  }
}
