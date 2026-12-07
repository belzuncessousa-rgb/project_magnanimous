// BAL-03 area 2 (docs/collab/BAL-03.md): the technology hub delivers teaching and research only with the inputs that
// make it a campus. The works are one thing (built, paid, and on opening +3 infrastructure and the day's welcome, as
// every Great Project: term.ts openProject); what the hub teaches and researches is another, and needs:
//   training  the higher education programme running (initiative.higher_ed) on an Education total that is not cut;
//   partner   someone to run the laboratories: a technology partner (tech_partner), Strawberry (strawberry_research or
//             strawberry_protected), Veldmoor (veldmoor_exchange accepted, veldmoor_terms academy or places), or the
//             public university (hub_partner = university), which is a partner only with the training in place.
// The same inputs whether the hub came through the second round (whose scene already asks for them) or the cash-paid
// extra order (which does not): the shortcut stays open, and an unprepared hub delivers less until it is supplied.
//   delivery = base + training + partner (TUNING.projectInputs.hub): 1 with both
// It scales the hub's own growth terms each turn (growth.ts) and the share of its teaching payoffs delivered
// (education in Tekoku and Ibicui, technology: term.ts PROJECT_PAYOFFS 2). A payoff not yet delivered waits and is
// delivered when the inputs arrive, from then on; nothing is credited for turns already played, nothing delivered is
// taken back, and the higher education programme's own effects are not counted again.
// Flags for the scenes: hub_delivery (0..1), hub_missing = training | partner | both | none (while a hub operates).
import { PROJECT_SLOTS } from '../core/control';
import { TUNING } from '../core/tuning';
import type { GameState } from '../core/types';

export const HUB = 2;

export function hubInputs(state: GameState): { training: boolean; partner: boolean } {
  const f = state.flags;
  const training = Boolean(f['initiative.higher_ed']) && f['budget.education'] !== 'cut';
  const partner = Boolean(f.tech_partner || f.strawberry_research || f.strawberry_protected || f.veldmoor_exchange === 'accepted'
    || f.veldmoor_terms === 'academy' || f.veldmoor_terms === 'places' || f.hub_partner === 'strawberry' || f.hub_partner === 'veldmoor'
    || (f.hub_partner === 'university' && training));
  return { training, partner };
}

/** Share of its teaching and research the hub delivers this turn (1 when the experiment is off). */
export function hubDelivery(state: GameState): number {
  const H = TUNING.projectInputs.hub;
  if (!TUNING.projectInputs.enabled) return 1;
  const { training, partner } = hubInputs(state);
  return H.base + (training ? H.training : 0) + (partner ? H.partner : 0);
}

export function hubOperating(state: GameState): boolean {
  return PROJECT_SLOTS.some(slot => Number(state.flags['project' + slot + '_operating']) === HUB);
}

export function writeHubFlags(state: GameState): void {
  const f = state.flags;
  if (!hubOperating(state)) return;
  const { training, partner } = hubInputs(state);
  f.hub_delivery = Math.round(hubDelivery(state) * 1000) / 1000;
  f.hub_missing = training && partner ? 'none' : !training && !partner ? 'both' : !training ? 'training' : 'partner';
}
