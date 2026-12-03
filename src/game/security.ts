// The cartel arc's engine (docs/story/arcs/cartels-security.md; _MERGED-PROPOSAL.md sections 3 and B):
// - what an open war does every turn while it lasts, and when it is won;
// - the cartels' order ("dominance"): a standing condition on Ibira's order and roads and on households' income;
// - the toll on what the river ships (projects never fail, only their yield moves);
// - the survival counter of the palace chain (the armed-forces dossier owns the rule, C3 with the floor of its review).
// The two meters themselves are data (content/crises.json: cartel_war, cartel_dominance); the choices are made in
// `term-cartel-war` and `term-cartel-dominance`. Deferred: Military Prowess as a war-meter term, the purge band at the
// case lists (7.2), the strike meter's war term.
import { applyEffect } from '../core/effects';
import type { GameState } from '../core/types';
import { PROJECT_SLOTS } from '../core/control';
import { hold } from './standing';

export const SECURITY_TUNING = {
  war: {
    /** lasting capacity taken from the cartels every turn of the war, by the response chosen in `term-cartel-war` */
    capacity: { army: -5, police: -2.5 } as Record<string, number>,
    /** stability lost every turn of the war */
    stability: { ibira: -1, ibicui: -0.5 } as Record<string, number>,
    /** escorts for a Great Project under construction, per turn (bn) */
    escort: 3,
    /** the war is won when the cartels' capacity falls below this */
    wonBelow: 40,
  },
  dominance: {
    /** The cartels' order is a standing condition in the two states they run. While it stands, each turn deepens
     *  it, up to `turns` turns: Ibira rests lower in order (the peace is theirs, not the Republic's) and loses
     *  infrastructure (roads and landings nobody keeps but the men who toll them); households in both states lose
     *  income to the levy. Output and living conditions follow by their formulas. If the order ends, order and
     *  household income are given back; what was left to rot is not. */
    stability: { ibira: -0.5 } as Record<string, number>,
    infrastructure: { ibira: -0.5 } as Record<string, number>,
    household: { ibira: -1.2, ibicui: -1.2 } as Record<string, number>,
    turns: 10,
    /** the government's corruption grows by one again every this many turns */
    corruptionEvery: 6,
    /** Kesht's loyalty falls one a turn down to this */
    keshtFloor: -6,
  },
  /** share of the export yield left to Ibira's producers while a toll is paid or the cartels' order stands */
  tollYield: 0.8,
  justice: {
    /** while Justice is cut, the government's corruption grows by one every this many turns of the cut */
    corruptionEvery: 4,
  },
  /** the palace chain: attempts survived before a fatal one (GDD: 2), never below min or above max */
  survival: { base: 2, min: 1, max: 3 },
} as const;

/** What is left of a producer's export yield this turn. The cartels take their share on the upper river only. */
export function exportYieldFactor(state: GameState, regionId: string): number {
  const f = state.flags;
  return regionId === 'ibira' && (f.cartel_toll || f.cartel_dominance) ? SECURITY_TUNING.tollYield : 1;
}

function warTurn(state: GameState): void {
  const f = state.flags, W = SECURITY_TUNING.war;
  if (f.cartel_war !== true) {
    // the disruption this module set ends with the war (won or settled by a truce)
    if (f.cartel_war_disruption) { delete f['export_disrupted.ibira']; delete f.cartel_war_disruption; }
    return;
  }
  f.cartel_war_turn ??= state.turnIndex;
  const since = state.turnIndex - Number(f.cartel_war_turn);
  for (const [region, delta] of Object.entries(W.stability)) applyEffect(state, { type: 'region', regions: [region], index: 'stability', delta });
  applyEffect(state, { type: 'actor', actor: 'cartels', stat: 'capacity', delta: W.capacity[String(f.cartel_war_response)] ?? W.capacity.police!, rv: true });
  // boats and landings are shut every other turn
  f['export_disrupted.ibira'] = since % 2 === 0;
  f.cartel_war_disruption = true;
  const building = PROJECT_SLOTS.some(round => f['project' + round + '_awarded'] && !f['project' + round + '_operating']);
  if (building) {
    const paid = Math.min(W.escort, Math.max(0, state.resources.FC));
    state.resources.FC -= paid;
    f.cartel_war_escort_paid = Number(f.cartel_war_escort_paid ?? 0) + paid;
  }
  if ((state.actors.cartels?.capacity ?? 0) < W.wonBelow) {
    f.cartel_war = 'won';
    f.cartel_war_won_turn = state.turnIndex;
    delete f['export_disrupted.ibira'];
    delete f.cartel_war_disruption;
  }
}

function dominanceTurn(state: GameState): void {
  const f = state.flags, D = SECURITY_TUNING.dominance;
  if (!f.cartel_dominance) {
    // the order ended: what it held on order and on households is given back
    if (f.cartel_dominance_turn !== undefined) {
      for (const region of Object.keys(D.stability)) hold(state, 'cartel_order', region, 'stability', 0);
      for (const region of Object.keys(D.household)) hold(state, 'cartel_order', region, 'household', 0);
      delete f.cartel_dominance_turn;
    }
    return;
  }
  f.cartel_dominance_turn ??= state.turnIndex;
  const since = state.turnIndex - Number(f.cartel_dominance_turn);
  const depth = Math.min(since + 1, D.turns);
  for (const [region, perTurn] of Object.entries(D.stability)) hold(state, 'cartel_order', region, 'stability', perTurn * depth);
  for (const [region, perTurn] of Object.entries(D.household)) hold(state, 'cartel_order', region, 'household', perTurn * depth);
  if (since < D.turns) for (const [region, perTurn] of Object.entries(D.infrastructure)) applyEffect(state, { type: 'region', regions: [region], index: 'infrastructure', delta: perTurn });
  if (since > 0 && since % D.corruptionEvery === 0) f.corruption = Number(f.corruption ?? 0) + 1;
  const kesht = state.actors.kesht;
  if (kesht && kesht.loyalty > D.keshtFloor) applyEffect(state, { type: 'actor', actor: 'kesht', stat: 'loyalty', delta: -1 });
  // the Federation's demand (spoken by Salgado in the crisis scene) is answered the turn after: certification is
  // withheld unless Kunasai already cooperates with it on the river
  if (since === 1 && !f['security_coop.federation'] && !f.federation_certification) {
    f.federation_certification = 'withheld';
    applyEffect(state, { type: 'country', country: 'federation', stat: 'relation', delta: -1 });
    if (!state.popupQueue.includes('sec-federation-certification')) state.popupQueue.push('sec-federation-certification');
  }
}

/** A cut Justice (the bottom level) prosecutes nobody: the government's corruption grows while the cut lasts, and
 *  what it leaves unprosecuted is one of the things the public can come to see (election.ts, exposureSources:
 *  `justice_unfunded`). Author's ruling, 2 December 2026: Justice answers on this side, not on the barracks meter or
 *  the palace chain. The turns are counted, not the calendar, so restoring the ministry stops the growth. */
function justiceTurn(state: GameState): void {
  const f = state.flags;
  if (f['budget.justice'] !== 'cut') return;
  const turns = Number(f.justice_cut_turns ?? 0) + 1;
  f.justice_cut_turns = turns;
  if (turns % SECURITY_TUNING.justice.corruptionEvery === 0) f.corruption = Number(f.corruption ?? 0) + 1;
}

/** At the start of every turn (hooked from prepareStoryTurn, before growth and exports). */
export function securityTurn(state: GameState): void {
  if (state.flags.term_ending) return;
  warTurn(state);
  dominanceTurn(state);
  justiceTurn(state);
}

/** How many attempts on the President are survived (clamped: the first one always is; its scene is the warning and
 *  carries the guard review, where the detail can be reinforced or the Guard restored). */
export function survivalCounter(state: GameState): number {
  const f = state.flags, S = SECURITY_TUNING.survival;
  const guardGone = f.jaguars_defunded && !f.jaguars_restored ? 1 : 0;
  const blind = f['budget.intelligence'] === 'cut' ? 1 : 0;
  const reinforced = f.protection_reinforced ? 1 : 0;
  // one Justice- or Intelligence-tier safeguard: the department, the strengthened courts, informants still in use,
  // or the monitoring unit, whose brief includes the President's protection (2 December 2026: her own choice of
  // self-defence on the Intelligence side; it does not work with the service cut)
  const safeguard = f['initiative.anticorruption'] || f['initiative.judicial']
    || ((f.informants === 2 || f['initiative.domestic_monitoring']) && !blind) ? 1 : 0;
  return Math.max(S.min, Math.min(S.max, S.base - guardGone - blind + reinforced + safeguard));
}

/** A link of the palace chain fired: count the attempt and say how it ended. */
export function recordPalaceAttempt(state: GameState): void {
  const f = state.flags;
  const survival = survivalCounter(state);
  const attempts = Number(f.palace_attempts ?? 0) + 1;
  f.palace_attempts = attempts;
  const guard = !f.jaguars_defunded || !!f.jaguars_restored;
  f.palace_incident_outcome = attempts > survival ? 'fatal'
    : attempts === 1 ? 'survived'
    : attempts === survival && guard ? 'guard'
    : 'safeguard';
}
