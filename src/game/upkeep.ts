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
import { serviceCostShare, serviceEffectShare } from '../core/control';
import { applyEffect } from '../core/effects';
import { fiscalRevenue, paidShare } from '../core/fiscal';
import { domesticRegions } from '../core/query';
import { TUNING } from '../core/tuning';
import type { GameState } from '../core/types';
import { hold, holdOpinion } from './standing';

type TierCosts = Record<string, { fc_per_turn?: number } | undefined>;
const TIERS: Record<string, TierCosts> = Object.fromEntries((ministryData as { id: string; tiers: TierCosts }[]).map(m => [m.id, m.tiers]));

/** The share of a department's upkeep that its total does not pay: 0 on the increased total or above, 1 on nothing. */
export function upkeepShortfall(state: GameState, ministry: string, tier = String(state.flags['budget.' + ministry] ?? 'low')): number {
  const tiers = TIERS[ministry];
  const need = tiers?.[TUNING.upkeep.needTier]?.fc_per_turn ?? 0;
  if (!tiers || need <= 0) return 0;
  // (before the first signature the inherited totals are in force)
  const paid = (tiers[tier]?.fc_per_turn ?? 0) * paidShare(state);
  // steeply: half the upkeep unpaid (the inherited totals) wears an eighth as fast as none of it paid: repairs put
  // off for a while, then things closing
  return Math.max(0, Math.min(1, 1 - paid / need)) ** TUNING.upkeep.steepness;
}

/**
 * Files nobody opens (TUNING.absent; author: a president who does nothing runs "a non-operating government"). The
 * crisis table already counts, for each arc of the country, the turn ends in a row at which it was neglected
 * (src/core/crisis.ts: meetings never taken, letters never answered). Each arc being neglected now holds order and
 * the business sector's opinion a little lower in every state; taking the meeting gives it back. An arc whose
 * crisis has fired no longer counts here: the crisis leaves its own mark.
 */
export function neglectedArcs(state: GameState): number {
  return Object.values(state.crisis).filter(c => !c.fired && (c.neglect ?? 0) > 0).length;
}

export function absentTurn(state: GameState): void {
  if (state.flags['growth.paused']) return;
  const A = TUNING.absent;
  const arcs = Math.min(A.neglectMax, neglectedArcs(state));
  for (const region of Object.keys(state.regions)) hold(state, 'neglect', region, 'stability', A.neglectOrder * arcs);
  holdOpinion(state, 'neglect', 'business', A.neglectConfidence * arcs);
}

/** Called at the start of every term turn. */
export function upkeepTurn(state: GameState): void {
  const U = TUNING.upkeep;
  // the budget year she inherited runs until her first signature (2.3, or 3.1 after a deferral): until then nothing
  // of hers is in force and nothing wears down on her account
  if (state.flags['growth.paused'] || !state.flags.first_budget_signed) return;
  // Only unpaid domestic payroll and suppliers hold down spending power. Foreign debt service
  // is accounted for elsewhere. Remove the hold as balances clear, without making a second loss
  // on each missed turn or creating a windfall for settling a bill.
  const unpaid = Math.max(0, Number(state.flags['arrears.departments'] ?? 0));
  // Contractors can carry a short delay. Compare their unpaid invoices with two
  // departmental payment cycles, rather than with all tax and public-enterprise receipts.
  const invoices = unpaid ? Object.entries(TIERS).reduce((sum, [id, tiers]) => {
    const cost = tiers[String(state.flags['budget.' + id])]?.fc_per_turn ?? 0;
    return sum + cost * serviceCostShare(state, id);
  }, 0) : 0;
  const cycles = unpaid / (invoices || fiscalRevenue(state));
  const fraction = Math.min(1, cycles / 2);
  for (const r of domesticRegions(state)) {
    hold(state, 'unpaidContracts', r.id, 'household', -TUNING.arrears.householdGap * fraction * r.welfareSensitivity);
  }
  for (const [ministry, rule] of Object.entries(U.stock)) {
    const wear = rule.perTurn * upkeepShortfall(state, ministry);
    // (a total that is signed and not paid builds only the paid share: core/fiscal.ts paidShare)
    const built = (U.build[ministry]?.[String(state.flags['budget.' + ministry] ?? 'low')] ?? 0) * paidShare(state);
    if (!wear && !built) continue;
    // what a service builds reaches each state by the share its form leaves it (less where users pay, least in
    // the poorer states: core/control.ts serviceEffectShare); wear is the same everywhere
    for (const region of domesticRegions(state)) {
      const delta = built * serviceEffectShare(state, ministry, region) - wear;
      // schooling is built and worn as a sustained input: its target moves and the value follows (FIN-01)
      if (delta) applyEffect(state, { type: 'region', regions: [region.id], index: rule.index, delta, rv: rule.index === 'education' });
    }
  }
  // services not delivered (TUNING.absent): the unpaid share of the three service departments' upkeep holds order
  // lower in every state and the business sector's opinion lower, for as long as it is unpaid. Output and approval
  // follow by their own formulas, within the term; paying for the services gives it back
  // (measured against the inherited totals: what the country was used to is not felt as a service withdrawn; the
  // roads, schools and clinics still wear under them, above)
  let gap = 0;
  for (const ministry of Object.keys(U.stock)) {
    const inherited = upkeepShortfall(state, ministry, 'low');
    gap += Math.max(0, upkeepShortfall(state, ministry) - inherited) / Math.max(1e-9, 1 - inherited);
  }
  for (const region of Object.keys(state.regions)) hold(state, 'services', region, 'stability', TUNING.absent.serviceOrder * gap);
  holdOpinion(state, 'services', 'business', TUNING.absent.serviceConfidence * gap);
  let order = 0;
  // a security department cut to nothing is ruled by its own terms (content/ministries.json; author's ruling of
  // 2 December 2026 on cutting them: mild penalties) and adds nothing here
  for (const ministry of U.order.ministries) if (state.flags['budget.' + ministry] !== 'cut') order += U.order.perTurn * upkeepShortfall(state, ministry);
  if (order) applyEffect(state, { type: 'region', regions: 'all', index: 'stability', delta: -order, rv: true });
}
