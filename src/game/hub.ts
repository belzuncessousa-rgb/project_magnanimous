// BAL-03 area 2 (docs/collab/BAL-03.md): the technology hub delivers teaching and research only with the inputs that
// make it a campus. The works are one thing (built, paid, and on opening +3 infrastructure and the day's welcome, as
// every Great Project: term.ts openProject); what the hub teaches and researches is another, and needs:
//   training  the higher education programme running (initiative.higher_ed) on an Education total that is not cut;
//   partner   someone to run the laboratories: a technology partner (tech_partner), Strawberry (strawberry_research or
//             strawberry_protected), Veldmoor (veldmoor_exchange accepted, veldmoor_terms academy or places), or the
//             public university (hub_partner = university), which is a partner only with the training in place.
// The same inputs whether the hub came through the second round (whose scene already asks for them) or the cash-paid
// extra order (which does not): the shortcut stays open, and an unprepared hub delivers less until it is supplied.
//   (BAL-03: delivery = base + training + partner, each on or off.)
// FIN-01: the delivery is continuous. Staff are paid as far as the bills are (core/fiscal.ts paidShare); the intake
// is as prepared as schooling in the hub's state has risen since inauguration day, not counting the hub's own opening
// payoff (readiness, 0..1, full at TUNING.projectInputs.hub.prepared points):
//   delivery = base + training × staff + education × readiness + partner          (1 with all of them, fully paid)
// It scales the hub's own growth terms each turn (growth.ts) and the share of its teaching payoffs delivered
// (education in Tekoku and Ibicui, technology: term.ts PROJECT_PAYOFFS 2). A payoff not yet delivered waits and is
// delivered when the inputs arrive, from then on; nothing is credited for turns already played, nothing delivered is
// taken back, and the higher education programme's own effects are not counted again.
// Flags for the scenes: hub_delivery (0..1), hub_missing = training | partner | both | none (while a hub operates),
// hub_staff (paid share of the staff, 0 without the programme), hub_readiness (0..1), hub_local_education (points
// above inauguration day, the hub's own payoff excluded).
import { PROJECT_SLOTS } from '../core/control';
import { paidShare } from '../core/fiscal';
import { TUNING } from '../core/tuning';
import type { GameState } from '../core/types';

export const HUB = 2;
export const HUB_STATE = 'tekoku';
/** the hub's own education payoff in its state, at full delivery (term.ts PROJECT_PAYOFFS 2) */
const OWN_PAYOFF = 3;

export function hubInputs(state: GameState): { training: boolean; partner: boolean } {
  const f = state.flags;
  const training = Boolean(f['initiative.higher_ed']) && f['budget.education'] !== 'cut';
  const partner = Boolean(f.tech_partner || f.strawberry_research || f.strawberry_protected || f.veldmoor_exchange === 'accepted'
    || f.veldmoor_terms === 'academy' || f.veldmoor_terms === 'places' || f.hub_partner === 'strawberry' || f.hub_partner === 'veldmoor'
    || (f.hub_partner === 'university' && training));
  return { training, partner };
}

/** Points of schooling gained in the hub's state since inauguration day, without what the hub's own opening gave. */
export function hubLocalEducation(state: GameState): number {
  const r = state.regions[HUB_STATE];
  if (!r) return 0;
  const start = state.flags['baseline.education.' + HUB_STATE];
  const own = OWN_PAYOFF * Number(state.flags.hub_payoff_delivered ?? 0);
  return typeof start === 'number' ? r.education - own - start : 0;
}

/** How prepared the intake is (0..1): the local gain over TUNING.projectInputs.hub.prepared. */
export function hubReadiness(state: GameState): number {
  return Math.max(0, Math.min(1, hubLocalEducation(state) / TUNING.projectInputs.hub.prepared));
}

/** The share of the teaching staff paid today: the programme running on a total that is not cut, by the paid share. */
export function hubStaff(state: GameState): number {
  return hubInputs(state).training ? paidShare(state) : 0;
}

/** Share of its teaching and research the hub delivers this turn (1 when the experiment is off). */
export function hubDelivery(state: GameState): number {
  const H = TUNING.projectInputs.hub;
  if (!TUNING.projectInputs.enabled) return 1;
  return H.base + H.training * hubStaff(state) + H.education * hubReadiness(state) + (hubInputs(state).partner ? H.partner : 0);
}

export function hubOperating(state: GameState): boolean {
  return PROJECT_SLOTS.some(slot => Number(state.flags['project' + slot + '_operating']) === HUB);
}

export function writeHubFlags(state: GameState): void {
  const f = state.flags;
  if (!hubOperating(state)) return;
  const { training, partner } = hubInputs(state);
  const r3 = (x: number) => Math.round(x * 1000) / 1000;
  f.hub_delivery = r3(hubDelivery(state));
  f.hub_missing = training && partner ? 'none' : !training && !partner ? 'both' : !training ? 'training' : 'partner';
  f.hub_staff = r3(hubStaff(state));
  f.hub_readiness = r3(hubReadiness(state));
  f.hub_local_education = Math.round(hubLocalEducation(state) * 10) / 10;
}
