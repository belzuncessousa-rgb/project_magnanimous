// Graft and scandal (author, 2 December 2026: corruption had no simulated variable, only a counter).
//
// Two figures of the whole country, kept in `state.nation`:
//   graft    how much of the government's business is done by favour. It has a rest value: the deeds she tolerated
//            (the scenes and the whip's deals record each one; the count is the "Events" term), what the Justice total
//            leaves unprosecuted, and what the cartels can buy (their capacity against inauguration day, and their
//            opinion of the government). A deed counts at once; the rest drifts. Restoring Justice lowers it.
//   scandal  what the public holds against the government. It rests at the graft that can be seen (graft and
//            Lara's own gain, times how exposed they are). An exposure is an event: approval takes a shock in every
//            state that day, and a public hearing that implicates her adds a shock to the scandal itself. Both fade.
// The vote reads `scandal` (src/game/election.ts), the hearing's finding and the Avros meter read `graft`
// (`nation.graft` in expressions). Lara's own gain stays a fact the scenes keep (`lara_benefit`), as does what was
// exposed and how (the sources below): they say what happened; the figures say what it costs.
import { applyEffect } from '../core/effects';
import { TUNING, clamp, driftToward } from '../core/tuning';
import type { GameState } from '../core/types';

const I = TUNING.integrity;
const num = (v: unknown) => (typeof v === 'number' ? v : 0);
/** a flag that may be written as a boolean or as a count */
const units = (v: unknown) => (typeof v === 'number' ? v : v ? 1 : 0);

/** The deeds the scenes and the deals recorded (`corruption += 1`): the Events term of graft's rest value. */
const deeds = (state: GameState) => num(state.flags.corruption);

/** Where graft rests: the deeds, the Justice total, the cartels. Never below nothing. */
export function graftRest(state: GameState): number {
  const f = state.flags;
  // the budget year she inherited runs until her first signature: until then the courts work as they did
  const justice = f.first_budget_signed ? I.justice[String(f['budget.justice'] ?? 'low')] ?? 0 : 0;
  const cartels = state.actors.cartels;
  const bought = cartels
    ? clamp((cartels.capacity - (cartels.capacityStart ?? cartels.capacity)) * I.cartelPerCapacity, -I.cartelCapacityCap, I.cartelCapacityCap)
      + Math.max(0, cartels.loyalty) * I.cartelPerOpinion
    : 0;
  // The sampling backlog matters until the next annual review, or until a staffed judicial
  // programme can take the files. This changes ordinary graft drift, never the ballot directly.
  const backlog = f.audit_calendar === 'defer' && state.chapter <= 7 && !f['initiative.judicial'] &&
    f['budget.justice'] !== 'high' ? Math.max(0, I.justice.low! - justice) : 0;
  const diverted = f.political_service && !f.service_closed && !f['initiative.judicial'] ? 0.6 : 0;
  return Math.max(0, deeds(state) + justice + bought + backlog + diverted);
}

/** Graft now. A deed recorded since the last step counts already (so a fixture or a scene in progress reads right). */
export function graft(state: GameState): number {
  const n = state.nation;
  return Math.max(0, (n.graft ?? 0) + deeds(state) - num(n.graftDeeds));
}

// An unrelated committee return is not evidence of the private payment.
// Legacy cases without an offer flag already represent an admitted benefit.
export function paymentOnRecord(state: GameState): boolean {
  const f = state.flags;
  return !!f.lara_benefit && (!f.lara_offer || !!f.lara_benefit_exposed ||
    f.register_reply === 'full' || f.own_file === 'pending' || f.own_file === 'cooperate');
}

/** What the scandal counts: graft, and Lara's own gain when it can be traced. */
export function graftSeen(state: GameState): number {
  return graft(state) + (paymentOnRecord(state) ? I.benefit * units(state.flags.lara_benefit) : 0);
}

/**
 * What the public can see, by source. Exposure is the LARGEST of these, never their sum. These are facts of the
 * story (a hearing held, a story printed, a notice made public), kept as flags by the scenes that play them.
 * `charged_ally` is keyed on Lara's complicity with the charged man (corruption.md review 2a): lifting Avros's
 * immunity is what charges him, so the charge alone exposes nothing; having shielded him does. `talk` is the one
 * source that is not an event: a government that runs on favours is seen to, once there is enough of it.
 */
export function exposureSources(state: GameState): Record<string, number> {
  const f = state.flags;
  const hearing = Boolean(f.hearing_requested || f.hearing_answered);
  const complicit = f.amendments === 2 || Boolean(f.shielded_avros) || f.avros_envelope === 2 || Boolean(f.corvel_held) || f.impasse_outcome === 6;
  return {
    // A campaign demand for a hearing does not establish the financial charges.
    // The published appendix and actual exhibits still count.
    politicalOffice: f.service_charge ? 1 : f.service_review === 'published' ? 0.5 : 0,
    hearing: f.crisis_avros && hearing ? 1 : 0,
    own_file: f.own_file && hearing ? 1 : 0,
    press_story: f.press_story === 'published' ? 0.5 : 0,
    stayed_notice: f.avros_notice_public ? 0.5 : 0,
    charged_ally: f.avros_charged && complicit ? 0.5 : 0,
    published_register: f.register_reply === 'full' && f.lara_benefit ? 0.5 : 0,
    port_return: f.port_accounts === 'selective' ? 0.25 : 0,
    accountant: f.accountant_review === 'referral' || f.accountant_review === 'audit' ? 0.25 : 0,
    talk: graft(state) >= I.talkFrom ? I.talk : 0,
  };
}

/** How much of it the public can see (0 = hidden, 1 = a public hearing). */
export function exposure(state: GameState): number {
  const f = state.flags;
  const seen = Math.max(0, ...Object.values(exposureSources(state)));
  // the anti-corruption department publishes what it finds: every source below a hearing weighs more with it
  const department = f.anticorruption_formed || f['initiative.anticorruption'] ? I.exposureDepartment : 1;
  // enacted presidential immunity (alone or with the senators'): while Lara is in office her own file cannot be
  // opened, so half as much of it reaches the public
  const immunity = f['constitution.immunity'] === 'president' || f['constitution.immunity'] === 'both' ? 0.5 : 1;
  return Math.min(1, seen * department) * immunity;
}

/** Where the scandal rests: what can be seen of the graft. Hidden graft costs nothing at the ballot. */
export function scandalRest(state: GameState): number {
  return graftSeen(state) * I.scandalPerGraft * exposure(state);
}

/** The scandal now: never less than what is in plain sight today. */
export function scandal(state: GameState): number {
  return Math.max(state.nation.scandal ?? 0, scandalRest(state));
}

/**
 * After every scene and at every turn: a deed recorded counts at once; an exposure that is new is an event.
 * Approval falls in every state by the graft newly seen (a shock: it drifts back), and the day a case that
 * implicates her reaches a public hearing the scandal itself takes its shock.
 */
export function integrityStep(state: GameState): void {
  const n = state.nation;
  n.graft = graft(state);
  n.graftDeeds = deeds(state);
  const seen = exposure(state), before = num(n.exposureSeen);
  const counted = graftSeen(state);
  if (seen > before) {
    n.exposureSeen = seen;
    const shock = Math.min(I.approvalCap, (seen - before) * counted * I.approvalPerGraft);
    if (shock > 0) applyEffect(state, { type: 'region', regions: 'all', index: 'approval', delta: -shock });
  }
  n.scandal = Math.max(n.scandal ?? 0, scandalRest(state));
  // a public case only sinks a president it implicates: a clean Lara whose own department exposed Avros is not punished
  if (seen >= 1 && counted > 0 && !n.hearingSeen) {
    n.hearingSeen = true;
    // One favour draws a smaller reaction than a pattern or a personal payment.
    n.scandal += I.hearingShock * Math.min(1, counted / 2);
  }
}

/** At the start of every turn: graft drifts toward where it rests, and a scandal above what is still in sight fades. */
export function integrityTurn(state: GameState): void {
  if (state.flags.term_ending) return;
  integrityStep(state);
  const n = state.nation;
  n.graft = driftToward(n.graft ?? 0, graftRest(state), I.drift);
  n.scandal = driftToward(n.scandal ?? 0, scandalRest(state), I.scandalDrift);
}
