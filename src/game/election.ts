// Presidential election scoring and the term-long shift of the states' compasses (PROVISIONAL, Claude 2026-11-29).
//
// Each candidate's score in a state comes from how well their compass fits the state's compass (weighted by the
// state's relevance), plus what the term did there. For Lara that means mainly the change in living conditions; her
// approval, coalition breadth, a public scandal and the party she stands for add or subtract; the campaign only tips
// close races. Lucas (Capital Party) and Solano (National Front) are scored on their parties' compasses plus their
// parties' popularity (flags 'popularity.cp' / 'popularity.nf', 0 by default; scenes can change them).
//
// The states' compasses move during the term (compassDrift): a state whose living conditions improve moves toward
// Lara's current compass; one whose living conditions fall moves toward the rival party that fits it best.
import { alignmentPenalty } from '../core/alignment';
import type { Compass, GameState, Region } from '../core/types';
import { AXES } from '../core/tuning';

// Calibrated 2026-11-29 against the author's targets (tests/routes/election-calibration.test.ts, CALIBRATE=1).
export const ELECTION_TUNING = {
  base: 30,
  /** Lara's base relative to the rivals' */
  laraOffset: -4,
  /** each rival's party machine, relative to the shared base (0 = compass fit alone decides) */
  lucasOffset: 0,
  solanoOffset: 0,
  /** points lost per unit of compass penalty (penalty ranges ~3–25); rivals get their own votes in every state */
  align: 1,
  /** points per CoL point gained in the state since the start of the term, capped */
  col: 0.7,
  colCap: 16,
  /** points per approval point above the state's starting approval, capped */
  approval: 0.4,
  approvalCap: 6,
  /** points per coalition concession or partnership (see coalitionCount), capped at coalitionMax concessions */
  coalition: 1.25,
  coalitionMax: 3,
  /** public scandal */
  scandalPerCorruption: 3,
  scandalPublic: 8,
  /** standing for a party outside the PM base */
  candidacy: { pm: 0, cv: -5, cp: -9 } as Record<string, number>,
  /** campaign points are scaled down so they only tip close races */
  campaign: 0.35,
  /** rival party popularity: points per unit of 'popularity.<party>' */
  popularity: 1.5,
  /** the term's record tilts which rival gains: a poor economy helps Lucas (Capital Party); poor living conditions or
   *  worse foreign relations help Solano (National Front). Points per unit of shortfall, each capped. */
  tiltEconomy: 1.2,
  tiltArrears: 0.08,
  tiltSocial: 1.5,
  tiltForeign: 1.5,
  tiltCap: 8,
  /** compass drift per turn: fraction of the gap closed per CoL point gained (or lost) that turn */
  drift: 0.06,
  driftMaxPerTurn: 0.05,
};

export type ElectionTuning = typeof ELECTION_TUNING;
const num = (v: unknown) => (typeof v === 'number' ? v : 0);
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

/** Concessions and partnerships that build a broad cluster with the other parties. */
export function coalitionCount(state: GameState): number {
  const f = state.flags;
  const a = state.actors;
  return [
    f.port_appointed === 'opp',
    f.term_districts === 'private' || f.term_districts === 'public',
    f['constitution.finance'] === 'retention' || f['constitution.authority'] === 'state',
    f['initiative.coalition_office'] === true,
    f.labor_compact === true,
    f['vote.term_pec'] === 'passed',
    (a.opp?.loyalty ?? -10) >= 2,
    (a.cp?.loyalty ?? -10) >= 0,
    (a.cv?.loyalty ?? -10) >= 4,
  ].filter(Boolean).length;
}

/** Public scandal: corruption the public can see, and an inquiry that reached a hearing. */
export function scandal(state: GameState, t: ElectionTuning = ELECTION_TUNING): number {
  const f = state.flags;
  const publicCase = !!f.crisis_avros && (!!f.hearing_requested || !!f.hearing_answered);
  return num(f.corruption) * t.scandalPerCorruption + (publicCase ? t.scandalPublic : 0);
}

/** How the term went, nationally, for the rival tilt. */
export function termRecord(state: GameState) {
  const f = state.flags;
  const regions = Object.values(state.regions);
  const pop = regions.reduce((sum, r) => sum + r.population, 0) || 1;
  const output = regions.reduce((sum, r) => sum + r.output, 0);
  const output0 = regions.reduce((sum, r) => sum + num(f['baseline.output.' + r.id] ?? r.output), 0) || 1;
  const col = regions.reduce((sum, r) => sum + (r.col - num(f['baseline.col.' + r.id] ?? r.col)) * r.population, 0) / pop;
  const countries = Object.values(state.countries).filter(c => !c.context && typeof f['baseline.relation.' + c.id] === 'number');
  const relation = countries.length ? countries.reduce((sum, c) => sum + c.relation - num(f['baseline.relation.' + c.id]), 0) / countries.length : 0;
  return { gdpPct: (output / output0 - 1) * 100, arrears: num(f.arrears), col, relation };
}

/** Flat tilt toward each rival from the term's record (only shortfalls count). */
export function rivalTilt(state: GameState, t: ElectionTuning = ELECTION_TUNING): { lucas: number; solano: number } {
  const r = termRecord(state);
  return {
    lucas: clamp(Math.max(0, -r.gdpPct) * t.tiltEconomy + r.arrears * t.tiltArrears, 0, t.tiltCap),
    solano: clamp(Math.max(0, -r.col) * t.tiltSocial + Math.max(0, -r.relation) * t.tiltForeign, 0, t.tiltCap),
  };
}

export interface RegionScores { lara: number; lucas: number; solano: number }

export function regionScores(state: GameState, region: Region, t: ElectionTuning = ELECTION_TUNING): RegionScores {
  const f = state.flags;
  const fit = (compass: Compass | undefined) => -t.align * alignmentPenalty(compass ?? state.compass, region.compass, region.relevance);
  const colGain = region.col - num(f['baseline.col.' + region.id] ?? region.col);
  const approvalGain = region.approval - num(f['baseline.approval.' + region.id] ?? region.approval);
  const campaign = num(f['campaign.' + region.id]);
  const candidacy = t.candidacy[String(f.candidate ?? 'pm')] ?? 0;
  const lara = t.base + t.laraOffset + fit(state.compass)
    + clamp(colGain * t.col, -t.colCap, t.colCap)
    + clamp(approvalGain * t.approval, -t.approvalCap, t.approvalCap)
    + Math.min(coalitionCount(state), t.coalitionMax) * t.coalition
    - scandal(state, t)
    + candidacy
    + campaign * t.campaign;
  const cpPopularity = num(f['popularity.cp']) - (f.cp_wing_registered ? 2 : 0);
  const tilt = rivalTilt(state, t);
  const lucas = t.base + t.lucasOffset + fit(state.actors.cp?.compass) + cpPopularity * t.popularity + tilt.lucas;
  const solano = t.base + t.solanoOffset + fit(state.actors.nf?.compass) + num(f['popularity.nf']) * t.popularity + tilt.solano;
  return { lara, lucas, solano };
}

/**
 * Once per turn in the full term: each state's compass moves toward Lara's when its living conditions rose this turn,
 * and toward the rival party that fits it best when they fell. Uses flags 'drift.col.<region>' to remember last turn.
 */
export function compassDrift(state: GameState, t: ElectionTuning = ELECTION_TUNING): void {
  const f = state.flags;
  for (const region of Object.values(state.regions)) {
    if (!region.compass) continue;
    const key = 'drift.col.' + region.id;
    const previous = f[key];
    f[key] = region.col;
    if (typeof previous !== 'number') continue;
    const change = region.col - previous;
    const pull = clamp(Math.abs(change) * t.drift, 0, t.driftMaxPerTurn);
    if (pull <= 0) continue;
    let target: Compass = state.compass;
    if (change < 0) {
      const rivals = [state.actors.cp?.compass, state.actors.nf?.compass].filter((c): c is Compass => !!c);
      target = rivals.sort((a, b) => alignmentPenalty(a, region.compass, region.relevance) - alignmentPenalty(b, region.compass, region.relevance))[0] ?? state.compass;
    }
    const next = { ...region.compass };
    for (const ax of AXES) next[ax] = (next[ax] ?? 0) + pull * ((target[ax] ?? 0) - (next[ax] ?? 0));
    region.compass = next;
  }
}
