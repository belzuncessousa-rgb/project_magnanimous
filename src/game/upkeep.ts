// Upkeep (economy pass, December 2026; author: a government that chooses to do nothing is a non-operating government
// and will face a recession). What the country already has needs paying for: roads and works, schools, clinics, and
// the services that keep order. The inherited department totals do not cover it. Each turn, each of those departments
// compares what its total pays with what keeping things as they are costs (its increased total); the part not paid
// wears its stock down a little in every state. Output follows through its own rest value (infrastructure, schooling
// and order are its inputs, core/turn.ts outputMultiplier), and living conditions through their formula. A department
// on its increased total or above holds what there is, and builds a little more every turn (TUNING.upkeep.build):
// that is the whole of what a department total does for growth. Roads and works raise how much of a state's
// potential is used; schooling and health raise the potential; output follows its rest value. No total carries a
// growth figure of its own. Every number is in TUNING.upkeep.
import ministryData from '../../content/ministries.json';
import { serviceEffectShare } from '../core/control';
import { applyEffect } from '../core/effects';
import { paidShare } from '../core/fiscal';
import { domesticRegions } from '../core/query';
import { TUNING } from '../core/tuning';
import type { GameState } from '../core/types';

type TierCosts = Record<string, { fc_per_turn?: number } | undefined>;
const TIERS: Record<string, TierCosts> = Object.fromEntries((ministryData as { id: string; tiers: TierCosts }[]).map(m => [m.id, m.tiers]));

/** The share of a department's upkeep that its total does not pay: 0 on the increased total or above, 1 on nothing. */
export function upkeepShortfall(state: GameState, ministry: string): number {
  const tiers = TIERS[ministry];
  const need = tiers?.[TUNING.upkeep.needTier]?.fc_per_turn ?? 0;
  if (!tiers || need <= 0) return 0;
  // before the first signature the inherited totals are in force
  const tier = String(state.flags['budget.' + ministry] ?? 'low');
  const paid = tiers[tier]?.fc_per_turn ?? 0;
  // steeply: half the upkeep unpaid (the inherited totals) wears an eighth as fast as none of it paid: repairs put
  // off for a while, then things closing
  return Math.max(0, Math.min(1, 1 - paid / need)) ** TUNING.upkeep.steepness;
}

/** Called at the start of every term turn. */
export function upkeepTurn(state: GameState): void {
  const U = TUNING.upkeep;
  // the budget year she inherited runs until her first signature (2.3, or 3.1 after a deferral): until then nothing
  // of hers is in force and nothing wears down on her account
  if (state.flags['growth.paused'] || !state.flags.first_budget_signed) return;
  for (const [ministry, rule] of Object.entries(U.stock)) {
    const wear = rule.perTurn * upkeepShortfall(state, ministry);
    // (a total that is signed and not paid builds only the paid share: core/fiscal.ts paidShare)
    const built = (U.build[ministry]?.[String(state.flags['budget.' + ministry] ?? 'low')] ?? 0) * paidShare(state);
    if (!wear && !built) continue;
    // what a service builds reaches each state by the share its form leaves it (less where users pay, least in
    // the poorer states: core/control.ts serviceEffectShare); wear is the same everywhere
    for (const region of domesticRegions(state)) {
      const delta = built * serviceEffectShare(state, ministry, region) - wear;
      if (delta) applyEffect(state, { type: 'region', regions: [region.id], index: rule.index, delta });
    }
  }
  let order = 0;
  // a security department cut to nothing is ruled by its own terms (content/ministries.json; author's ruling of
  // 2 December 2026 on cutting them: mild penalties) and adds nothing here
  for (const ministry of U.order.ministries) if (state.flags['budget.' + ministry] !== 'cut') order += U.order.perTurn * upkeepShortfall(state, ministry);
  if (order) applyEffect(state, { type: 'region', regions: 'all', index: 'stability', delta: -order, rv: true });
}
