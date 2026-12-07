// BAL-03 area 3 (docs/collab/BAL-03.md): a narrowly scoped deferral, the honest alternative to cutting everything.
//
// What the simulation can defer. Every commitment was checked for one that is identifiable, not yet started, legally
// deferrable and carries a real payment still to come:
//   - a department total, a programme's running cost: started; essential services (no automatic deferral);
//   - a programme's start cost, a Great Project's works price, an extra order, the relief, water and reimbursement
//     orders: paid at signature (a scene's [cost]); nothing is left to defer;
//   - the debt's principal: the Fund's own deferral (fiscal-payment-date, fiscal-bank-reply), kept separate;
//   - a Great Project awarded and not yet open: its works are paid, but its upkeep (term.ts PROJECT_UPKEEP, carried by
//     the operator's share) starts the day it opens. Delaying the opening defers that upkeep, and its benefits.
// Only the last qualifies, so it is the only deferrable commitment here. Nothing else is invented.
//
// Data for the scenes, written at every turn start while a shortfall is near (fiscal_shortfall_in within
// TUNING.deferral.showWithin turns) or bills are overdue:
//   fiscal_deferral_options            how many openings can be deferred (0: none)
//   fiscal_deferral.<k>.slot / .project / .saves / .due
//                                      the project slot and id, the upkeep a turn its delay saves, its opening turn index
//   fiscal_deferral.<k>.forgoes        the operating income a turn the Treasury gives up while it stays closed
//   fiscal_deferral_unavailable        'no_unstarted_commitment' when there is none
//   fiscal_deferral_fallback           'standing_order': what is left (arrears_settlement = pay, from cleared cash only)
// The action a scene writes (contract for ChatGPT): defer_opening.<slot> = <turns>. At the next turn start the
// opening moves that many turns later, once. Recorded: deferred_opening.<slot> = <turns>, .from / .to (turn
// indexes), .saved (upkeep not charged; filled as it is saved), .income_forgone, .outstanding while it stays closed (a handover item
// if the term ends first). No benefit is paid for the turns it was closed, and none is taken back from earlier turns.
import { PROJECT_SLOTS, projectFactor, projectForm, projectIncomePerTurn } from '../core/control';
import { TUNING } from '../core/tuning';
import type { GameState } from '../core/types';
import { PROJECT_UPKEEP as UPKEEP } from './term';

export interface Deferrable { slot: number; project: number; saves: number; forgoes: number; due: number }

export function deferrableOpenings(state: GameState): Deferrable[] {
  const f = state.flags, out: Deferrable[] = [];
  for (const slot of PROJECT_SLOTS) {
    const project = Number(f['project' + slot + '_awarded']);
    const due = Number(f['project' + slot + '_due']);
    if (!project || f['project' + slot + '_operating'] || !(due > state.turnIndex) || f['deferred_opening.' + slot] !== undefined) continue;
    out.push({ slot, project, saves: (UPKEEP[project] ?? 0) * projectFactor(state, slot, 'upkeepShare'), forgoes: projectIncomePerTurn(project, projectForm(state, slot)), due });
  }
  return out;
}

/** At every term turn start (before the projects open): carry out a deferral a scene ordered, keep its account, and
 *  publish what can be deferred. */
export function deferralTurn(state: GameState): void {
  const f = state.flags;
  if (!TUNING.deferral.enabled || f.term_ending) return;
  for (const slot of PROJECT_SLOTS) {
    const order = Number(f['defer_opening.' + slot]);
    const key = 'deferred_opening.' + slot;
    if (order > 0) {
      delete f['defer_opening.' + slot];
      const due = Number(f['project' + slot + '_due']);
      if (f['project' + slot + '_awarded'] && !f['project' + slot + '_operating'] && due >= state.turnIndex && f[key] === undefined) {
        f['project' + slot + '_due'] = due + order;
        f[key] = order;
        f[key + '.from'] = due;
        f[key + '.to'] = due + order;
        f[key + '.saved'] = 0;
        f[key + '.outstanding'] = true;
      }
    }
    if (f[key] !== undefined && f[key + '.outstanding']) {
      if (f['project' + slot + '_operating']) delete f[key + '.outstanding'];
      // a turn it stays closed past its original date is a turn of upkeep not charged
      else if (state.turnIndex >= Number(f[key + '.from']) && state.turnIndex < Number(f[key + '.to'])) {
        const project = Number(f['project' + slot + '_awarded']);
        f[key + '.saved'] = Number(f[key + '.saved']) + (UPKEEP[project] ?? 0) * projectFactor(state, slot, 'upkeepShare');
        // and a turn of the operating income the Treasury would have received (the missed benefit, in money)
        f[key + '.income_forgone'] = Number(f[key + '.income_forgone'] ?? 0) + projectIncomePerTurn(project, projectForm(state, slot));
      }
    }
  }
  for (const k of Object.keys(f)) if (k.startsWith('fiscal_deferral')) delete f[k];
  const near = Number(f.fiscal_shortfall_in ?? 99) <= TUNING.deferral.showWithin || Number(f.arrears ?? 0) > 0;
  if (!near) return;
  const options = deferrableOpenings(state);
  f.fiscal_deferral_options = options.length;
  options.forEach((o, k) => {
    f[`fiscal_deferral.${k}.slot`] = o.slot;
    f[`fiscal_deferral.${k}.project`] = o.project;
    f[`fiscal_deferral.${k}.saves`] = o.saves;
    f[`fiscal_deferral.${k}.forgoes`] = o.forgoes;
    f[`fiscal_deferral.${k}.due`] = o.due;
  });
  if (!options.length) f.fiscal_deferral_unavailable = 'no_unstarted_commitment';
  f.fiscal_deferral_fallback = 'standing_order';
}
