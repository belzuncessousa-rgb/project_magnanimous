import { applyEffect, type Effect } from '../core/effects';
import type { GameState, RegionIndex } from '../core/types';
import type { Scene } from '../scene/types';

interface DefaultOrder {
  notice: string;
  flag: string;
  value: string;
  effects: Effect[];
}
const order = (notice: string, flag: string, value: string, ...effects: Effect[]): DefaultOrder =>
  ({ notice, flag, value, effects });
const local = (region: string, index: RegionIndex, delta: number): Effect =>
  ({ type: 'region', regions: [region], index, delta });

// An unanswered file closes under the authority the office already has. No new appropriation,
// presidential endorsement, compass move or claim that Lara attended. Some defaults are useful.
export const orders: Record<string,DefaultOrder> = {
  'gov-docket': order('The districts keep their inspection dates. Justice leaves part of the procurement list unchecked.', 'audit_calendar', 'defer'),
  'gov-arrears': order('Treasury pays by invoice date. The rural clinics lose a delivery while they wait.', 'invoice_order', 'date', local('mognagna','health',-0.5)),
  'gov-balance': order('Treasury keeps the cash and carries the full principal into the next period.', 'cash_answer', 'schedule'),
  'gov-components': order('The public order expires. Strawberry keeps the design private and the university loses the trial.', 'parts_order', 'private'),
  'gov-credit': order('The bank closes the seasonal list under its own rules. Farmers still waiting for a deed miss this crop.', 'farm_loan', 'private'),
  'gov-district-return': order('The district advertises again. The clinic stays vacant for another fortnight.', 'district_cover', 'tender', local('mognagna','health',-0.5)),
  'gov-districts': order('The original payment dates stand. Mognagna defers classroom repairs until the next holiday.', 'district_bridge', 'no', local('mognagna','education',-0.4)),
  'gov-fee': order('The bursar releases unpaid places on Monday. Students waiting for holiday wages lose their places.', 'tuition', 'dates', local('tekoku','education',-0.4)),
  'gov-freight': order('The carrier renews the early freight slots. The growers pay for another collection by road.', 'freight_reply', 'keep', local('tapira','household',-0.4)),
  'gov-grant': order('The auditor holds the next grant. The municipal kitchen covers fewer lunches.', 'centre_review', 'hold', local('mognagna','household',-0.4)),
  'gov-hours': order('The city assigns the available staff to mornings. The evening appointments lapse.', 'clinic_hours', 'day'),
  'gov-inquiry': order('Justice sends only the statutory return. The public register will omit the supporting annexes.', 'register_reply', 'statutory'),
  'gov-lab': order('The university closes enrolment at its old intake. No new placements this term.', 'lab_class', 'hold'),
  'gov-late': order('The district keeps the eleven titles on its normal waiting list. They will still be pending during the campaign.', 'farm_appeal', 'district'),
  'gov-ledger': order('The press office issues a national figure. Regional desks go to the opposition for a breakdown.', 'figures_release', 'national', local('ibicui','approval',-0.5)),
  'gov-licence': order('Strawberry keeps the test for one year. Other firms have to wait.', 'parts_rights', 'exclusive'),
  'gov-orders': order('The growers pay for a dryer from their receipts. Any surplus goes to the local market and the foreign bids lapse.', 'harvest_use', 'members', local('tapira','infrastructure',0.4), local('tapira','household',-0.3)),
  'gov-ordinary': order('The ministries issue separate returns. The party leaves the renewal pledge out of its platform.', 'renewals', 'offices'),
  'gov-pharmacy': order('The current fee schedule renews. Patients pay for a separate follow-up visit.', 'pharmacy', 'local', local('ibicui','household',-0.3)),
  'gov-port': order('The operator keeps the current Saturday rate. Casual crews lose the proposed supplement.', 'port_review', 'local'),
  'gov-rates': order('The exchange rolls the present terms forward. The exporter keeps its preference.', 'renewal', 'confirm'),
  'gov-register': order('The two offices keep separate applications. Households pay for the second survey.', 'joint_register', 'no', local('mognagna','household',-0.3)),
  'gov-returns': order('The port publishes its wage estimate alone. The unions circulate the household figures separately.', 'wage_return', 'port', local('ibicui','approval',-0.5)),
  'gov-roads': order('The original tender list stands. The depot approach loses its place in this round.', 'works_order', 'list'),
  'gov-rota': order('The district runs one queue for both services. Some school visits move to next month.', 'district_round', 'local', local('ibicui','health',-0.3)),
  'gov-supplier': order('The depot holds the supplier to a single delivery. The workshop bears the transport risk.', 'tender', 'standard'),
  'gov-terms': order('Carriers renew individual leases. Smaller firms pay the higher depot rate.', 'depot', 'private', local('ibira','household',-0.3)),
  'gov-titles': order('The registrar extends the leases for a season. The tenants receive no deeds this term.', 'farm_title', 'lease'),
  'gov-transfer': order('Parents must visit the Saturday desk separately. They pay for another trip.', 'school_visits', 'desk', local('ibicui','household',-0.3)),
  'gov-workshop': order('The original tender stands. The supplier carries its storage or delivery bill into the next order.', 'second_tender', 'same', local('mognagna','household',-0.3)),
};

export function pendingOrders(s: GameState, scenes: Scene[]) {
  return scenes.flatMap(sc => {
    const rule = orders[sc.id];
    if (!rule || s.completedScenes.includes(sc.id) || s.flags['delegated.' + sc.id] || s.flags[rule.flag] !== undefined) return [];
    return [{ id: sc.id, title: sc.meta.title, notice: rule.notice }];
  });
}
export function delegate(s: GameState, id: string) {
  const rule = orders[id];
  if (!rule || s.completedScenes.includes(id) || s.flags['delegated.' + id] || s.flags[rule.flag] !== undefined) return;
  s.flags[rule.flag] = rule.value;
  s.flags['delegated.' + id] = true;
  for (const effect of rule.effects) applyEffect(s, effect);
}
