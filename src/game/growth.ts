// Term growth engine (author's targets: a regular good term about +20% GDP; a min-max economy term about 2x).
//
// Output has a rest value (core/turn.ts regionRV): a state's potential (schooling, health, people, technology)
// times how much of it is used (infrastructure and order). What a government builds, keeps, lets wear or breaks
// reaches output through that formula: department totals (src/game/upkeep.ts), Great Projects opening (term.ts),
// the cartels' order (security.ts), a strike nobody settled, a crisis. This engine adds only what the formula
// does not hold, as a rate in % per turn applied to each state's output and its rest value:
//   trend                         the economy's own momentum
//   + taxes                       lower domestic tax, more private investment (and the reverse)
//   +/- debt                      the debt meter (core/fiscal.ts): investment leaves above the inherited burden, returns below it
//   +/- federalism                per state, by its output per person against the nation's (core/fiscal.ts)
//   + confidence                  the business sector's opinion against where it stood at the start of the term
//                                 (the tax reform and every crisis move where that opinion rests)
//   + education and stability     relative to the state's start of term
//   + operating Great Project     in its own state, and a little everywhere
//   - arrears                     unpaid bills, as a share of a turn's receipts (core/fiscal.ts)
// A turn's positive growth is then multiplied by the private share of the economy (core/control.ts growthAmplifier),
// and a Great Project's own terms by its operating form (state company lowest, concession highest).
// The staged export channel (exports.ts) adds on top. Growth from tax cuts is "extractive": it does not reach
// ordinary households evenly, so household income (an input of living conditions) falls in proportion.
import { PROJECT_SLOTS, growthAmplifier, projectFactor } from '../core/control';
import { applyEffect } from '../core/effects';
import { arrearsGrowth, debtGrowth, federalGrowth, paidShare } from '../core/fiscal';
import { TUNING } from '../core/tuning';
import type { GameState } from '../core/types';
import { hold } from './standing';
import { HUB, hubDelivery } from './hub';

export const GROWTH_TUNING = {
  trend: 0.6,
  /** % per turn per point of education gained in the region this term */
  educationGain: 0.03,
  /** % per turn per point of stability above (or below) the region's start of term */
  stabilityGain: 0.03,
  /** % per turn per percentage point of domestic tax below the reference (negative above it) */
  taxPerPoint: 0.09,
  taxReference: 0.3,
  /** business confidence (economy-state T1): % per turn per point of the business sector's opinion above (or below)
   *  its value at the start of the term, capped either way. The sector has a compass (content/world.json), so its
   *  opinion rests where Lara's economic line puts it: a state-led government carries this cost for the whole term. */
  confidence: 0.12,
  confidenceCap: 0.5,
  /** the most a loss of confidence can take off growth (% per turn): fear runs further than hope */
  confidenceFloor: 0.45,
  /** the sector shrugs at a small change of mood: only the part of the change beyond this many points counts */
  confidenceTolerance: 1.5,
  /** Great Projects are different visions, not one ladder (author, 2026-11-29): % per turn in the host state (local) and
   *  nationally (spillover) while operating. Extraction and transport pay in output; water and sanitation pay in
   *  health and household income (term.ts PROJECT_PAYOFFS) and social peace (the strike meter), with little output
   *  of their own. */
  projects: {
    1: { local: 0.9, spillover: 0.3 },   // rare earths, Ibira
    2: { local: 0.4, spillover: 0.15 },  // technology hub, Tekoku (plus education)
    3: { local: 0.2, spillover: 0.1 },   // Mognagna water
    4: { local: 0.4, spillover: 0.2 },   // railway, Tapira (plus exports)
    5: { local: 0.6, spillover: 0.2 },   // Ibira river network
    6: { local: 0.1, spillover: 0.05 },  // housing and sanitation, Ibicuí
  } as Record<number, { local: number; spillover: number }>,
  /** % per turn nationally while a project is under construction */
  projectConstruction: 0.1,
  /** household income lost per turn, in every state, per % of extractive growth that turn (a point of household
   *  income is a quarter of a point of living conditions) */
  extractiveHousehold: 0.8,
} as const;

const SITES: Record<number, string> = { 1: 'ibira', 2: 'tekoku', 3: 'mognagna', 4: 'tapira', 5: 'ibira', 6: 'ibicui' };

/** BAL-03 area 2b: while bills are overdue, a Great Project runs on the share of its upkeep that is paid, as a
 *  programme delivers only its paid share (politics.ts delivered). The Treasury carries the upkeep in proportion to
 *  the operating form (TUNING.control.project.upkeepShare: a state company all of it, a partnership half, a
 *  concession none), so the shortfall reaches the project in that proportion. 1 when nothing is overdue. */
export function projectRunShare(state: GameState, slot: number): number {
  if (!TUNING.projectInputs.enabled || !TUNING.projectInputs.paidUpkeep) return 1;
  return 1 - projectFactor(state, slot, 'upkeepShare') * (1 - paidShare(state));
}

/** Total output, for the fiscal cost index and reports. */
export function nationalOutput(state: GameState): number {
  return Object.values(state.regions).reduce((s, r) => s + r.output, 0);
}

function baseline(state: GameState, key: string, value: number): number {
  const k = 'baseline.' + key;
  if (typeof state.flags[k] !== 'number') state.flags[k] = value;
  return Number(state.flags[k]);
}

function scale(state: GameState, regionId: string, pct: number): void {
  const r = state.regions[regionId];
  if (!r || pct === 0) return;
  const k = Math.max(0.5, 1 + pct / 100);
  r.output *= k;
  r.base.output *= k;
}

/** National component (%) and its extractive share, for this turn. */
export function nationalGrowth(state: GameState): { rate: number; extractive: number; parts: Record<string, number> } {
  const G = GROWTH_TUNING, f = state.flags;
  const parts: Record<string, number> = {
    trend: G.trend,
    taxes: (G.taxReference - state.taxes.domestic) * 100 * G.taxPerPoint,
  };
  // borrowed money gives no growth of its own: it helps only through what it is spent on. What the debt does by
  // itself is the meter's (core/fiscal.ts): investment leaves as the interest takes more of the receipts than it did
  // on inauguration day, and returns as it takes less
  parts.debt = debtGrowth(state);
  const business = state.actors.business;
  const mood = business ? business.loyalty - baseline(state, 'opinion.business', business.loyalty) : 0;
  const felt = Math.sign(mood) * Math.max(0, Math.abs(mood) - G.confidenceTolerance);
  parts.confidence = Math.max(-G.confidenceFloor, Math.min(G.confidenceCap, felt * G.confidence));
  const building = PROJECT_SLOTS.some(round => f['project' + round + '_awarded'] && !f['project' + round + '_operating']) && f['budget.planning'] !== 'cut';
  parts.construction = building ? G.projectConstruction : 0;
  // unpaid bills, as a share of a turn's receipts: suppliers stop delivering and staff stop coming (core/fiscal.ts)
  parts.arrears = arrearsGrowth(state);
  const rate = Object.values(parts).reduce((s, v) => s + v, 0);
  const extractive = Math.max(0, parts.taxes!);
  return { rate, extractive, parts };
}

/** Called at the start of every term turn (before the export channel). */
export function growthTurn(state: GameState): void {
  const G = GROWTH_TUNING, f = state.flags;
  // tests of unrelated fiscal or electoral arithmetic can hold the economy still
  if (f['growth.paused']) return;
  // a strike nobody settled: the port's state rests lower in order for as long as it stands, and its output follows
  hold(state, 'strike', TUNING.strike.region, 'stability', f.strike_unresolved ? TUNING.strike.stability : 0);
  const { rate, extractive } = nationalGrowth(state);
  const amplifier = growthAmplifier(state);
  const localBonus: Record<string, number> = {};
  let spillover = 0;
  for (const round of PROJECT_SLOTS) {
    const pid = Number(f['project' + round + '_operating']);
    const site = SITES[pid], p = G.projects[pid];
    // the hub's own terms follow what it can teach and research with today's inputs (hub.ts, BAL-03)
    const form = projectFactor(state, round, 'growth') * (pid === HUB ? hubDelivery(state) : 1) * projectRunShare(state, round);
    if (site && p) { localBonus[site] = (localBonus[site] ?? 0) + p.local * form; spillover += p.spillover * form; }
  }
  for (const [id, r] of Object.entries(state.regions)) {
    const edu0 = baseline(state, 'education.' + id, r.education);
    const stab0 = baseline(state, 'stability.' + id, r.stability);
    const local = Math.max(0, r.education - edu0) * G.educationGain + (r.stability - stab0) * G.stabilityGain
      + (localBonus[id] ?? 0)
      // the constitution in force: left to themselves the richer states pull ahead and the poorer fall behind, as a
      // share of each one's own output; equalization does the reverse (core/fiscal.ts federalGrowth)
      + federalGrowth(state, r);
    const total = rate + local + spillover;
    scale(state, id, total > 0 ? total * amplifier : total);
  }
  if (extractive > 0) applyEffect(state, { type: 'region', regions: 'all', index: 'household', delta: -G.extractiveHousehold * extractive });
  f['growth.turns'] = Number(f['growth.turns'] ?? 0) + 1;
}
