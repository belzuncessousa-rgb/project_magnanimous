// Staged export route (PROVISIONAL prototype, Claude 2026-11-29; coefficients to be balanced).
//
// Output grows only when every stage is real:
//   capacity    - an operating Great Project that can ship: mine (1, Ibira), railway (4, Tapira), river network (5, Ibira);
//   opportunity - a trade or financing agreement: flags.export_agreement = 'standard' | 'concession';
//   shipment    - a verified export order: flags.export_order = 'signed'; dispatch starts the next turn
//                 (flags.export_dispatch_due), after which flags.export_operating = true.
// While operating, each producing region and the shipping port (Ibicuí) grow every turn. A commercial concession raises
// the rate but every state rests lower in order while its terms are retained; flags.export_terms =
// 'revised' returns to the standard rate and gives that back. The railway order scenes feed the same contract (see below). flags['export_disrupted.<region>'] (producer or port) skips
// that region's gain for the turn. Locally financed service-first projects (water, sanitation, hub) are unaffected.
import { applyEffect } from '../core/effects';
import type { GameState } from '../core/types';
import { exportYieldFactor } from './security';
import { mineClosed, PROJECT_SLOTS, projectFactor } from '../core/control';
import { hold } from './standing';

export const EXPORT_TUNING = {
  /** projects whose operation gives a region export capacity, by project id */
  capacity: { 1: 'ibira', 4: 'tapira', 5: 'ibira' } as Record<number, string>,
  port: 'ibicui',
  /** per-turn output growth while shipping (fraction) */
  producerRate: 0.03,
  portRate: 0.016,
  concessionMultiplier: 1.7,
  /** A concession's terms, for as long as they are retained. Three things, none of them an amount of living
   *  conditions:
   *  - every state's approval rests lower by `concessionApproval` more each turn (a lasting move of the rest value,
   *    as before; revised terms stop it);
   *  - every state rests lower in order, `concessionStability` more each turn up to the cap (the buyer's slots
   *    first, local producers after); revised terms give this back;
   *  - what the concession ships beyond the standard rate is extractive growth: it leaves with the buyer. Household
   *    income falls in every state by `extractiveHousehold` per % of national output that the extra shipping adds
   *    that turn (twice the figure of a tax cut, src/game/growth.ts: a tax cut's gain at least stays in the country).
   *  Living conditions follow by their formula: about 0.4 a turn nationally on a full concession, as the old flat
   *  figure was, through household income, order and output. */
  concessionApproval: -0.5,
  concessionStability: -0.2,
  concessionStabilityCap: 2,
  extractiveHousehold: 1.6,
  /** The mine with the railway (review round 2 B41; the one combination between output projects): with both operating
   *  and the ore sent by rail (`ore_on_rail == 'rail'`, decided at the buyers' desk, where Marne says "two days instead
   *  of nine"), Ibira ships this much more, and the cartels' share on the river is not taken from it. */
  oreOnRail: 1.15,
} as const;

function activeSlot(state: GameState, id: number) {
  return PROJECT_SLOTS.find(slot => !mineClosed(state, slot) && Number(state.flags['project' + slot + '_operating']) === id
    && !(id === 1 && slot === 1 && state.flags.taua_award_scope === 'road'));
}

export function riverFreightSlot(state: GameState) {
  return state.flags.river_freight_agreement === 'standard' ? activeSlot(state, 5) : undefined;
}

/** The ore of an operating mine travels on an operating railway: off the river, and faster. */
export function oreTravelsByRail(state: GameState): boolean {
  return state.flags.ore_on_rail === 'rail' && !!activeSlot(state, 1) && !!activeSlot(state, 4);
}

/** Regions with export capacity from operating projects. */
export function exportProducers(state: GameState): string[] {
  const out = new Set<string>();
  for (const round of PROJECT_SLOTS) {
    const id = Number(state.flags['project' + round + '_operating']);
    const region = EXPORT_TUNING.capacity[id];
    if (region && activeSlot(state, id) && state.regions[region]) out.add(region);
  }
  return [...out];
}

/** `extra` is the part of `rate` that only a concession's terms give (0 on standard terms). Returns the output
 *  that extra part added, in bn. */
function grow(state: GameState, regionId: string, rate: number, extra = 0, ore = false): number {
  const r = state.regions[regionId];
  if (!r || state.flags['export_disrupted.' + regionId]) return 0;
  // the cartels' toll on the upper river takes a share of the yield (security.ts); the project itself never fails
  const yielded = ore && oreTravelsByRail(state) ? EXPORT_TUNING.oreOnRail : exportYieldFactor(state, regionId);
  const added = r.output * extra * yielded;
  r.output *= 1 + rate * yielded;
  r.base.output *= 1 + rate * yielded;
  return added;
}

// Only value added by the new grain consignment. The existing freight service has already
// paid for the port where another contract is active. Never book a second general railway order.
export function grainFreight(s: GameState, receipts: number, loads: number) {
  const share = s.flags.grain_plan === 'estates' ? 0.92 : s.flags.grain_plan === 'public' ? 0.74 : 0.68;
  grow(s, 'tapira', EXPORT_TUNING.producerRate * receipts * share);
  if (!s.flags.rail_shipping && !s.flags.ore_shipping && !s.flags.river_freight_shipping)
    grow(s, EXPORT_TUNING.port, EXPORT_TUNING.portRate * loads * 0.35);
}

/** Called at the start of every term turn. */
export function exportTurn(state: GameState): void {
  const f = state.flags;
  if (f.export_order === 'signed' && f.export_dispatch_due === undefined) f.export_dispatch_due = state.turnIndex + 1;
  if (f.export_dispatch_due !== undefined && state.turnIndex >= Number(f.export_dispatch_due)) f.export_operating = true;
  delete f.river_freight_shared;
  delete f.river_freight_shipping;
  delete f.ore_shipping;
  delete f.rail_shipping;
  const mine = activeSlot(state, 1), railway = activeSlot(state, 4), river = riverFreightSlot(state);
  const port = EXPORT_TUNING.port;
  const clear = (region: string) => state.regions[region] && !f['export_disrupted.' + region] && !f['export_disrupted.' + port];
  const shipments: { region: string; form: number; premium: boolean; ore: boolean }[] = [];
  const generic = f.export_operating && (f.export_agreement === 'standard' || f.export_agreement === 'concession');
  // A pre-existing generic order can cover rail. A named ore order never books a train on its own.
  const legacyRail = generic && !f.ore_offtake && !f.rail_export_order;
  const rail = (f.rail_export_order === 'reserved' || f.rail_export_order === 'shared') && f.rail_export_dispatched && !f.rail_export_suspended;
  if (railway && clear('tapira') && (rail || legacyRail)) {
    const premium = rail ? f.rail_export_order === 'reserved' && f.rail_export_review !== 'released'
      : f.export_agreement === 'concession' && f.export_terms !== 'revised';
    shipments.push({ region: 'tapira', form: projectFactor(state, railway, 'exportYield'), premium, ore: false });
    f.rail_shipping = true;
  }
  if (mine && clear('ibira') && generic && f.ore_offtake !== 'declined') {
    shipments.push({ region: 'ibira', form: projectFactor(state, mine, 'exportYield'),
      premium: f.export_agreement === 'concession' && f.export_terms !== 'revised', ore: true });
    f.ore_shipping = true;
    if (f.export_agreement === 'concession' && f.export_terms !== 'revised') f.ore_concession_shipped = true;
  }
  if (river && clear('ibira')) {
    if (f.ore_shipping) f.river_freight_shared = true;
    else {
      shipments.push({ region: 'ibira', form: projectFactor(state, river, 'exportYield'), premium: false, ore: false });
      f.river_freight_shipping = true;
    }
  }
  const concession = shipments.some(s => s.premium);
  // the standing cost of the concession's terms, deeper each turn they are retained; nothing once they are revised
  if (concession) f.export_concession_turns = Number(f.export_concession_turns ?? 0) + 1;
  const resentment = concession ? Math.max(-EXPORT_TUNING.concessionStabilityCap, EXPORT_TUNING.concessionStability * Number(f.export_concession_turns)) : 0;
  for (const region of Object.keys(state.regions)) hold(state, 'export_concession', region, 'stability', resentment);
  if (!shipments.length) return;
  const national = Object.values(state.regions).reduce((sum, r) => sum + r.output, 0);
  let extra = 0, portForm = 0, portPremium = 0;
  for (const s of shipments) {
    const bonus = s.premium ? (EXPORT_TUNING.concessionMultiplier - 1) * s.form : 0;
    extra += grow(state, s.region, EXPORT_TUNING.producerRate * (s.form + bonus), EXPORT_TUNING.producerRate * bonus, s.ore);
    portForm += s.form + bonus;
    portPremium += bonus;
  }
  // One port, even for mixed schedules. Only the premium portion is extractive.
  extra += grow(state, port, EXPORT_TUNING.portRate * portForm / shipments.length, EXPORT_TUNING.portRate * portPremium / shipments.length);
  if (concession) {
    // the buyer's share of the growth leaves with the buyer: household income pays for it, in every state
    if (extra > 0 && national > 0) applyEffect(state, { type: 'region', regions: 'all', index: 'household', delta: -EXPORT_TUNING.extractiveHousehold * 100 * extra / national });
    // a lasting change to the approval rest value, not a shock the region drifts back from
    applyEffect(state, { type: 'region', regions: 'all', index: 'approval', delta: EXPORT_TUNING.concessionApproval, rv: true });
  }
  f.export_turns = Number(f.export_turns ?? 0) + 1;
}
