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
import { PROJECT_SLOTS, projectFactor } from '../core/control';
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

/** The ore of an operating mine travels on an operating railway: off the river, and faster. */
export function oreTravelsByRail(state: GameState): boolean {
  const open = (id: number) => PROJECT_SLOTS.some(slot => Number(state.flags['project' + slot + '_operating']) === id);
  return state.flags.ore_on_rail === 'rail' && open(1) && open(4);
}

/** A mine whose first award was the survey road and landing only: open, but no ore leaves it (term-export-order's own
 *  gate). BAL-03: kept apart from an operating mine in the engine as well. */
function surveyRoadOnly(state: GameState, slot: number, id: number): boolean {
  return id === 1 && slot === 1 && state.flags.taua_award_scope === 'road';
}

/** Regions with export capacity from operating projects. */
export function exportProducers(state: GameState): string[] {
  const out = new Set<string>();
  for (const round of PROJECT_SLOTS) {
    const id = Number(state.flags['project' + round + '_operating']);
    if (surveyRoadOnly(state, round, id)) continue;
    const region = EXPORT_TUNING.capacity[id];
    if (region && state.regions[region]) out.add(region);
  }
  return [...out];
}

/** `extra` is the part of `rate` that only a concession's terms give (0 on standard terms). Returns the output
 *  that extra part added, in bn. */
function grow(state: GameState, regionId: string, rate: number, extra = 0): number {
  const r = state.regions[regionId];
  if (!r || state.flags['export_disrupted.' + regionId]) return 0;
  // the cartels' toll on the upper river takes a share of the yield (security.ts); the project itself never fails
  const yielded = regionId === 'ibira' && oreTravelsByRail(state) ? EXPORT_TUNING.oreOnRail : exportYieldFactor(state, regionId);
  const added = r.output * extra * yielded;
  r.output *= 1 + rate * yielded;
  r.base.output *= 1 + rate * yielded;
  return added;
}

/**
 * BAL-03 area 2c: river freight, the engine hook for a future agreement (no scene writes it yet; ChatGPT's choice).
 * The river network (project 5) declares Ibira's export capacity, but every buyer path runs through the ore desk
 * (export_agreement, export_order) or the railway order (Tapira). The hook:
 *   river_freight_agreement = 'standard'   written by a scene that signs a freight buyer for the river landings
 * With the river network operating, Ibira then ships river freight at the standard rate times the network's own
 * operating form, and the port with it. It is not ore: it creates no mine, no ore sale and no concession, and it
 * needs a signed buyer (without the flag nothing ships). Where ore already ships from Ibira, the producer is the
 * same state and the capacity is not counted twice: river_freight_shared is written and nothing more is added.
 * river_freight_shipping is true on a turn the freight shipped.
 */
export function riverFreightSlot(state: GameState): number | undefined {
  if (state.flags.river_freight_agreement !== 'standard') return undefined;
  return PROJECT_SLOTS.find(slot => Number(state.flags['project' + slot + '_operating']) === 5);
}

/** Called at the start of every term turn. */
export function exportTurn(state: GameState): void {
  const f = state.flags;
  if (f.export_order === 'signed' && f.export_dispatch_due === undefined) f.export_dispatch_due = state.turnIndex + 1;
  if (f.export_dispatch_due !== undefined && state.turnIndex >= Number(f.export_dispatch_due)) f.export_operating = true;
  // The railway order scenes (term-export-order / term-export-dispatch) map onto the generic contract:
  // reserved slots = concession, shared departures = standard; the dispatch is the first operating shipment;
  // releasing the reserved slots after the cooperatives' evidence = revised terms. A rail order ships from Tapira only.
  const railOrder = f.rail_export_order === 'reserved' ? 'concession' : f.rail_export_order === 'shared' ? 'standard' : undefined;
  const agreement = f.export_agreement ?? railOrder;
  const operating = f.export_operating || (railOrder && f.rail_export_dispatched && !f.rail_export_suspended);
  const producers = operating && (agreement === 'standard' || agreement === 'concession') ? exportProducers(state).filter(region => f.export_agreement || region === 'tapira') : [];
  const revised = f.export_terms === 'revised' || f.rail_export_review === 'released';
  const concession = producers.length > 0 && agreement === 'concession' && !revised;
  // the standing cost of the concession's terms, deeper each turn they are retained; nothing once they are revised
  if (concession) f.export_concession_turns = Number(f.export_concession_turns ?? 0) + 1;
  const resentment = concession ? Math.max(-EXPORT_TUNING.concessionStabilityCap, EXPORT_TUNING.concessionStability * Number(f.export_concession_turns)) : 0;
  for (const region of Object.keys(state.regions)) hold(state, 'export_concession', region, 'stability', resentment);
  delete f.river_freight_shipping;
  const river = riverFreightSlot(state);
  if (river !== undefined) {
    if (producers.includes('ibira')) f.river_freight_shared = true;
    else {
      delete f.river_freight_shared;
      const form = projectFactor(state, river, 'exportYield');
      grow(state, 'ibira', EXPORT_TUNING.producerRate * form);
      if (!producers.length) grow(state, EXPORT_TUNING.port, EXPORT_TUNING.portRate * form);
      f.river_freight_shipping = true;
      if (!producers.length) { f.export_turns = Number(f.export_turns ?? 0) + 1; return; }
    }
  }
  if (!producers.length) return;
  const k = concession ? EXPORT_TUNING.concessionMultiplier : 1;
  // who runs the project decides how much of its capacity is sold (TUNING.control.project.exportYield)
  const form = (region: string) => Math.max(...PROJECT_SLOTS.filter(round => EXPORT_TUNING.capacity[Number(f['project' + round + '_operating'])] === region).map(round => projectFactor(state, round, 'exportYield')));
  const national = Object.values(state.regions).reduce((sum, r) => sum + r.output, 0);
  let extra = 0;
  for (const region of producers) extra += grow(state, region, EXPORT_TUNING.producerRate * k * form(region), EXPORT_TUNING.producerRate * (k - 1) * form(region));
  const portForm = producers.reduce((sum, region) => sum + form(region), 0) / producers.length;
  if (!producers.some(region => f['export_disrupted.' + region])) extra += grow(state, EXPORT_TUNING.port, EXPORT_TUNING.portRate * k * portForm, EXPORT_TUNING.portRate * (k - 1) * portForm);
  if (concession) {
    // the buyer's share of the growth leaves with the buyer: household income pays for it, in every state
    if (extra > 0 && national > 0) applyEffect(state, { type: 'region', regions: 'all', index: 'household', delta: -EXPORT_TUNING.extractiveHousehold * 100 * extra / national });
    // a lasting change to the approval rest value, not a shock the region drifts back from
    applyEffect(state, { type: 'region', regions: 'all', index: 'approval', delta: EXPORT_TUNING.concessionApproval, rv: true });
  }
  f.export_turns = Number(f.export_turns ?? 0) + 1;
}
