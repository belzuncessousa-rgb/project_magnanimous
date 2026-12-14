// Chapter 4 (turns 4.1 to 4.3): the small engine pieces its scenes need, and what an unplayed meeting leaves behind.
// Built with the scenes that read them (docs/story/arcs/_MERGED-PROPOSAL.md, draft 2 sections D and F). Everything here
// is a flag or a one-off effect; no new system. The scenes: power-pryce-return, power-sadrah-port,
// diplomacy-veldmoor-academy, region-ibicui-port-gate, party-tabernacle-visit, term-bench-after-avros.
import type { GameState } from '../core/types';

export const CHAPTER_FOUR_TUNING = {
  /** the Federation's trade-preference cut: the share of its trade with Kunasai that is lost, once (great-powers dossier) */
  preferenceCut: 0.25,
};

const reached = (state: GameState, chapter: number, turn: number) => state.chapter > chapter || (state.chapter === chapter && state.turn >= turn);

/** A port deal that was signed: it holds the port in the strike meter (content/crises.json) and is a settlement at the ballot. */
export const PORT_DEALS = ['strike_deal', 'compact', 'indexed', 'sectoral'] as const;

/**
 * The single trade-preference cut (draft 2 D): the Federation's Congress ends Kunasai's preferences. It applies once in
 * the term, on a refusal in `power-pryce-return` or when that window closes unplayed after a hostile tone. The news item
 * `c4-dispatch-preferences` prints on `federation_preferences_cut`.
 */
export function applyPreferenceCut(state: GameState): void {
  const f = state.flags;
  if (f.federation_preferences_cut || f.trade_preference_cut) return;
  const federation = state.countries.federation;
  if (federation) federation.trade *= 1 - CHAPTER_FOUR_TUNING.preferenceCut;
  f.federation_preferences_cut = true;
  // the turn it happened, so the newspaper's other foreign item gives way that turn (ambient layer)
  f.federation_preferences_cut_turn = state.turnIndex;
}

/**
 * What an unplayed meeting of chapter 4 leaves behind, so that skipping is an answer and not a hole.
 * - `power-pryce-return` (window 4.2 to 4.3) not played: `pryce_position = 'unanswered'`; the Federation acts on what it
 *   heard at 3.1 and from the Fund's mission (`pryce_tone == 2` or `fund_tone == 2`): the preference cut.
 * - `power-sadrah-port` (4.3) not played: `zharan_port = 'refused'` without the loss of relation, and
 *   `zharan_port_unanswered` so that Sadrah can say he was never received.
 * - `diplomacy-veldmoor-academy` (window 4.2 to 4.3) not played: `veldmoor_terms` stays unset, which every reader treats
 *   as declined; the Academy's letter goes unanswered (`veldmoor_unanswered`).
 * - the port table not played after a decree: on the ninety-first day the decree lapses (`port_settlement = 'lapsed'`).
 *   An unresolved strike with no table stays unresolved: `port_settlement` unset with `strike_unresolved`.
 * - the Tabernacle's invitation (spoken at 4.2, visit at 4.3, second Sunday at 5.1) never taken up: from 5.2 the pastor
 *   stops asking (`tabernacle_visit_status = 3`).
 * Other optional scenes of the chapter need nothing: their flags are read as unset (`lucas_favour`, `lara_offer`,
 * `amanda_record`, `command_warning`, `periphery_security`, `lean_state`).
 */
export function chapterFourSkips(state: GameState): void {
  const f = state.flags;
  const done = (id: string) => state.completedScenes.includes(id);
  if (reached(state, 5, 1)) {
    if (!done('power-pryce-return') && f.pryce_position === undefined) {
      f.pryce_position = 'unanswered';
      if (f.pryce_tone === 2 || f.fund_tone === 2) applyPreferenceCut(state);
    }
    if (!done('power-sadrah-port') && f.zharan_port === undefined) {
      f.zharan_port = 'refused';
      f.zharan_port_unanswered = true;
    }
    if (!done('diplomacy-veldmoor-academy') && f.veldmoor_terms === undefined) f.veldmoor_unanswered = true;
  }
  if (f.strike_outcome === 2 && typeof f.strike_decree_due === 'number' && state.turnIndex > f.strike_decree_due &&
      f.port_table_face !== 'strike' && !(PORT_DEALS as readonly unknown[]).includes(f.port_settlement) && f.port_settlement !== 'lapsed') {
    f.port_settlement = 'lapsed';
  }
  if (reached(state, 5, 2) && f.promised_tabernacle_visit && f.tabernacle_visit_status !== 2 && f.tabernacle_visit_status !== 3) {
    f.tabernacle_visit_status = 3;
    f.promised_tabernacle_visit = false;
  }
}

/** After a scene of the chapter. */
export function finishChapterFourEncounter(state: GameState, id: string): void {
  const f = state.flags;
  // One kept visit, including a rescheduled one, relieves pressure once.
  if ((id === 'party-tabernacle-visit' || id === 'party-tabernacle-rescheduled') &&
      f.tabernacle_visit_status === 2 && !f.tabernacle_visit_counted) {
    f.tabernacle_reach = Math.max(0, Number(f.tabernacle_reach ?? 0) - 1);
    f.tabernacle_visit_counted = true;
  }
  if (id === 'power-pryce-return' && f.pryce_refused) applyPreferenceCut(state);
  if (id === 'p3-crisis-strikes') {
    // the port stopped after the table was already played (a lever ran out, or the existing agreement was kept):
    // the table reopens the next turn with its strike face
    const at = state.completedScenes.indexOf('region-ibicui-port-gate');
    if (at >= 0) {
      state.completedScenes.splice(at, 1);
      delete f.seen_region_ibicui_port_gate;
      f.port_table_reopened = true;
    }
  }
  // the bench's price is asked the turn after the Avros case broke (`term-bench-after-avros`, floating 4.1 to 7.1)
  if (id === 'p3-crisis-avros') f.avros_aftermath_due = state.turnIndex + 1;
}

/** At the start of every turn. */
export function prepareChapterFourTurn(state: GameState): void {
  chapterFourSkips(state);
}
