// Staged export route (PROVISIONAL prototype, Claude 2026-11-29; coefficients to be balanced).
//
// Output grows only when every stage is real:
//   capacity    - an operating Great Project that can ship: mine (1, Ibira), railway (4, Tapira), river network (5, Ibira);
//   opportunity - a trade or financing agreement: flags.export_agreement = 'standard' | 'concession';
//   shipment    - a verified export order: flags.export_order = 'signed'; dispatch starts the next turn
//                 (flags.export_dispatch_due), after which flags.export_operating = true.
// While operating, each producing region and the shipping port (Ibicuí) grow every turn. A commercial concession doubles
// the rate but costs living conditions and approval nationally while its terms are retained; flags.export_terms =
// 'revised' returns to the standard rate and ends the cost. The railway order scenes feed the same contract (see below). flags['export_disrupted.<region>'] (producer or port) skips
// that region's gain for the turn. Locally financed service-first projects (water, sanitation, hub) are unaffected.
import { applyEffect } from '../core/effects';
import type { GameState } from '../core/types';
import { exportYieldFactor } from './security';
import { PROJECT_SLOTS, projectFactor } from '../core/control';

export const EXPORT_TUNING = {
  /** projects whose operation gives a region export capacity, by project id */
  capacity: { 1: 'ibira', 4: 'tapira', 5: 'ibira' } as Record<number, string>,
  port: 'ibicui',
  /** per-turn output growth while shipping (fraction) */
  producerRate: 0.03,
  portRate: 0.016,
  concessionMultiplier: 1.7,
  /** per-turn national cost while concession terms are retained */
  concessionCol: -0.4,
  concessionApproval: -0.5,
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

/** Regions with export capacity from operating projects. */
export function exportProducers(state: GameState): string[] {
  const out = new Set<string>();
  for (const round of PROJECT_SLOTS) {
    const id = Number(state.flags['project' + round + '_operating']);
    const region = EXPORT_TUNING.capacity[id];
    if (region && state.regions[region]) out.add(region);
  }
  return [...out];
}

function grow(state: GameState, regionId: string, rate: number): void {
  const r = state.regions[regionId];
  if (!r || state.flags['export_disrupted.' + regionId]) return;
  // the cartels' toll on the upper river takes a share of the yield (security.ts); the project itself never fails
  rate *= regionId === 'ibira' && oreTravelsByRail(state) ? EXPORT_TUNING.oreOnRail : exportYieldFactor(state, regionId);
  r.output *= 1 + rate;
  r.base.output *= 1 + rate;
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
  if (!operating || (agreement !== 'standard' && agreement !== 'concession')) return;
  const producers = exportProducers(state).filter(region => f.export_agreement || region === 'tapira');
  if (!producers.length) return;
  const revised = f.export_terms === 'revised' || f.rail_export_review === 'released';
  const concession = agreement === 'concession' && !revised;
  const k = concession ? EXPORT_TUNING.concessionMultiplier : 1;
  // who runs the project decides how much of its capacity is sold (TUNING.control.project.exportYield)
  const form = (region: string) => Math.max(...PROJECT_SLOTS.filter(round => EXPORT_TUNING.capacity[Number(f['project' + round + '_operating'])] === region).map(round => projectFactor(state, round, 'exportYield')));
  for (const region of producers) grow(state, region, EXPORT_TUNING.producerRate * k * form(region));
  const portForm = producers.reduce((sum, region) => sum + form(region), 0) / producers.length;
  if (!producers.some(region => f['export_disrupted.' + region])) grow(state, EXPORT_TUNING.port, EXPORT_TUNING.portRate * k * portForm);
  f.export_turns = Number(f.export_turns ?? 0) + 1;
  if (concession) {
    applyEffect(state, { type: 'region', regions: 'all', index: 'col', delta: EXPORT_TUNING.concessionCol });
    // a lasting change to the approval rest value, not a shock the region drifts back from
    applyEffect(state, { type: 'region', regions: 'all', index: 'approval', delta: EXPORT_TUNING.concessionApproval, rv: true });
  }
}
