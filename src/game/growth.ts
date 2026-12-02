// Term growth engine (PROVISIONAL, Claude 2026-11-29; author's targets in memory project-gdp-target):
//   a regular good term ≈ +20% GDP; a min-max economy term (cares about nothing else, leans on loans) ≈ 2×.
//
// Every term turn each region's output (and its rest value) grows by a rate in % per turn:
//   trend                         the economy's own momentum
//   + Planning tier               public works (cut pauses them, high accelerates)
//   + Health / Education tiers    human capital (cuts hurt)
//   + education and stability     relative to the region's start of term
//   + taxes                       lower domestic tax → more private investment (and the reverse)
//   + borrowing                   new loans, spent: a boom for a few turns after each one, then gone
//   + confidence                  the business sector's opinion against where it stood at the start of the term
//   + tax reform                  the lower-and-simpler reform: private investment answers, a little more every turn
//   + operating Great Project     in its own region
//   − crises                      a one-off shock when one fires, then a drag for a few turns; an unresolved strike drags
//   − arrears                     unpaid bills: suppliers and departments wait, in proportion to the overdue balance
// A turn's positive growth is then multiplied by the private share of the economy (core/control.ts growthAmplifier),
// and a Great Project's own terms by its operating form (state company lowest, concession highest).
// The staged export channel (exports.ts) adds on top. Growth from tax cuts, borrowing and concession exports is
// "extractive": it does not reach ordinary households evenly, so it costs living conditions in proportion.
import { PROJECT_SLOTS, growthAmplifier, projectFactor } from '../core/control';
import { applyEffect } from '../core/effects';
import type { GameState } from '../core/types';

export const GROWTH_TUNING = {
  trend: 0.6,
  planning: { cut: -0.25, low: 0, regular: 0.3, high: 0.45 } as Record<string, number>,
  /** the high tiers (budget dossier R2, economy-state T3) are the state-led line's sink: 12.0 and 9.0 a turn */
  health: { cut: -0.1, low: 0, regular: 0.03, high: 0.08 } as Record<string, number>,
  education: { cut: -0.1, low: 0, regular: 0.05, high: 0.1 } as Record<string, number>,
  /** % per turn per point of education gained in the region this term */
  educationGain: 0.03,
  /** % per turn per point of stability above (or below) the region's start of term */
  stabilityGain: 0.03,
  /** % per turn per percentage point of domestic tax below the reference (negative above it) */
  taxPerPoint: 0.09,
  taxReference: 0.3,
  /** % per turn per 1% of the inherited debt borrowed in the last `borrowingTurns` turns, capped. The boom lasts while
   *  the money is being spent and then stops (economy-market T10): the debt and its interest stay. */
  borrowing: 0.035,
  borrowingCap: 1.0,
  borrowingTurns: 6,
  /** The lower-and-simpler tax reform (tax_reformed = 2; author's direction D4): lower rates collect less at first and
   *  about the same once the economy has grown. Private investment answers over time: % per turn added for every turn
   *  since enactment, up to the cap; half of both when the reform passed with amendments. Counted as extractive. */
  reformStep: 0.1,
  reformCap: 0.5,
  /** business confidence (economy-state T1): % per turn per point of the business sector's opinion above (or below)
   *  its value at the start of the term, capped either way. The sector has a compass (content/world.json), so its
   *  opinion rests where Lara's economic line puts it: a state-led government carries this cost for the whole term. */
  confidence: 0.12,
  confidenceCap: 0.3,
  /** the sector shrugs at a small change of mood: only the part of the change beyond this many points counts */
  confidenceTolerance: 1.5,
  /** Great Projects are different visions, not one ladder (author, 2026-11-29): % per turn in the host state (local) and
   *  nationally (spillover) while operating. Extraction and transport pay in output; water and sanitation pay in living
   *  conditions (term.ts PROJECT_PAYOFFS) and social peace (the strike meter), with little output of their own. */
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
  /** crisis shock (% once, national) and drag (% per turn for dragTurns turns) */
  crisisShock: 2,
  crisisDrag: 0.3,
  crisisDragTurns: 4,
  strikeUnresolvedDrag: 0.2,
  /** % per turn per bn of overdue payments, capped (economy-market T9, endorsed by budget rule R8): the overdue list
   *  is a warning light with a cost, so a government that lives in it grows less than one that pays its bills */
  arrearsDrag: 0.003,
  arrearsDragCap: 0.6,
  /** CoL lost per turn, nationally, per % of extractive growth that turn */
  extractiveCol: 0.2,
} as const;

const SITES: Record<number, string> = { 1: 'ibira', 2: 'tekoku', 3: 'mognagna', 4: 'tapira', 5: 'ibira', 6: 'ibicui' };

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
  const tier = (m: string, table: Record<string, number>) => table[String(f['budget.' + m] ?? 'low')] ?? 0;
  const parts: Record<string, number> = {
    trend: G.trend,
    planning: tier('planning', G.planning),
    health: tier('health', G.health),
    education: tier('education', G.education),
    taxes: (G.taxReference - state.taxes.domestic) * 100 * G.taxPerPoint,
  };
  // each rise of the balance is a loan drawn that turn; it feeds the boom for G.borrowingTurns turns
  const debt = state.nation.debt ?? 0;
  const debt0 = baseline(state, 'debt', debt);
  const seen = baseline(state, 'debt_seen', debt);
  if (debt > seen + 1e-9) f['growth.loan.' + state.turnIndex] = Number(f['growth.loan.' + state.turnIndex] ?? 0) + debt - seen;
  f['baseline.debt_seen'] = debt;
  let recent = 0;
  for (let t = state.turnIndex; t > state.turnIndex - G.borrowingTurns; t--) recent += Number(f['growth.loan.' + t] ?? 0);
  parts.borrowing = debt0 > 0 ? Math.min(G.borrowingCap, recent / debt0 * 100 * G.borrowing) : 0;
  const business = state.actors.business;
  const mood = business ? business.loyalty - baseline(state, 'opinion.business', business.loyalty) : 0;
  const felt = Math.sign(mood) * Math.max(0, Math.abs(mood) - G.confidenceTolerance);
  parts.confidence = Math.max(-G.confidenceCap, Math.min(G.confidenceCap, felt * G.confidence));
  const since = f.tax_reformed === 2 && typeof f.tax_reform_turn === 'number' ? state.turnIndex - f.tax_reform_turn : 0;
  parts.reform = Math.min(G.reformCap, Math.max(0, since) * G.reformStep) * (f['vote.tax_reform'] === 'watered' ? 0.5 : 1);
  const building = PROJECT_SLOTS.some(round => f['project' + round + '_awarded'] && !f['project' + round + '_operating']) && f['budget.planning'] !== 'cut';
  parts.construction = building ? G.projectConstruction : 0;
  // crises: shock on the turn the flag first appears, then a drag
  let crisis = 0;
  for (const id of Object.keys(state.crisis)) {
    if (!state.crisis[id]!.fired) continue;
    const k = 'growth.crisis_turn.' + id;
    if (typeof f[k] !== 'number') { f[k] = state.turnIndex; crisis -= G.crisisShock; }
    const since = state.turnIndex - Number(f[k]);
    if (since < G.crisisDragTurns) crisis -= G.crisisDrag;
  }
  if (f.strike_unresolved) crisis -= G.strikeUnresolvedDrag;
  parts.crises = crisis;
  parts.arrears = -Math.min(G.arrearsDragCap, Math.max(0, Number(f.arrears ?? 0)) * G.arrearsDrag);
  const rate = Object.values(parts).reduce((s, v) => s + v, 0);
  const extractive = Math.max(0, parts.taxes!) + parts.borrowing! + parts.reform!;
  return { rate, extractive, parts };
}

/** Called at the start of every term turn (before the export channel). */
export function growthTurn(state: GameState): void {
  const G = GROWTH_TUNING, f = state.flags;
  // tests of unrelated fiscal or electoral arithmetic can hold the economy still
  if (f['growth.paused']) return;
  const { rate, extractive } = nationalGrowth(state);
  const amplifier = growthAmplifier(state);
  const localBonus: Record<string, number> = {};
  let spillover = 0;
  for (const round of PROJECT_SLOTS) {
    const pid = Number(f['project' + round + '_operating']);
    const site = SITES[pid], p = G.projects[pid];
    const form = projectFactor(state, round, 'growth');
    if (site && p) { localBonus[site] = (localBonus[site] ?? 0) + p.local * form; spillover += p.spillover * form; }
  }
  for (const [id, r] of Object.entries(state.regions)) {
    const edu0 = baseline(state, 'education.' + id, r.education);
    const stab0 = baseline(state, 'stability.' + id, r.stability);
    const local = Math.max(0, r.education - edu0) * G.educationGain + (r.stability - stab0) * G.stabilityGain
      + (localBonus[id] ?? 0);
    const total = rate + local + spillover;
    scale(state, id, total > 0 ? total * amplifier : total);
  }
  if (extractive > 0) applyEffect(state, { type: 'region', regions: 'all', index: 'col', delta: -G.extractiveCol * extractive });
  f['growth.turns'] = Number(f['growth.turns'] ?? 0) + 1;
}
