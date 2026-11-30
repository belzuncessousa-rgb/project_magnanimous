// Presidential election scoring and the term-long shift of the states' compasses (PROVISIONAL, Claude 2026-11-29).
//
// Each candidate's score in a state comes from how well their compass fits the state's compass (weighted by the
// state's relevance), plus what the term did there. For Lara that means mainly the change in living conditions; her
// approval, economic growth, coalition breadth, exposed corruption and the party she stands for add or subtract; the campaign only tips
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
  laraOffset: -9,
  /** each rival's party machine, relative to the shared base (0 = compass fit alone decides) */
  lucasOffset: 2,
  solanoOffset: 0,
  /** points lost per unit of compass penalty (penalty ranges ~3–25); rivals get their own votes in every state */
  align: 1.2,
  /** points per CoL point gained in the state since the start of the term, capped */
  col: 0.8,
  colCap: 6,
  /** points per approval point above the state's starting approval, capped */
  approval: 0.4,
  approvalCap: 6,
  /** points per percent of national output growth over the term (voters reward a growing economy), capped */
  economy: 0.3,
  economyCap: 8,
  /** the growth voters take for granted (%, src/game/growth.ts): only growth above it rewards Lara (a shrinking economy tilts to Lucas) */
  economyReference: 6,
  /** points per coalition concession or partnership (see coalitionCount), capped at coalitionMax concessions */
  coalition: 1.25,
  coalitionMax: 3,
  /** public scandal */
  scandalPerCorruption: 3,
  scandalPublic: 8,
  /** standing for a party outside the PM base */
  candidacy: { pm: 0, cv: -7, cp: -8 } as Record<string, number>,
  /** on a Capital Party run, how far voters read Lara through the CP's compass (the PM base stays behind) */
  cpBlend: 0.5,
  /** a CV run: voters read Lara's compass blended with the Vanguard's by this share */
  cvBlend: 0.3,
  /** the CV candidacy penalty shrinks with Lara's national record (CoL gain and approval gain), up to cvReliefCap */
  cvReliefCol: 0.6,
  cvReliefApproval: 0.4,
  cvReliefCap: 6,
  /** campaign points are scaled down so they only tip close races */
  campaign: 0.35,
  /** rival party popularity: points per unit of 'popularity.<party>' */
  popularity: 1.5,
  /** the term's record tilts which rival gains: a poor economy helps Lucas (Capital Party); poor living conditions or
   *  submission to the great powers help Solano (National Front). Points per unit, each capped. */
  tiltEconomy: 1.2,
  tiltArrears: 0.08,
  tiltSocial: 1.5,
  /** per degree of submission to the great powers (see submission) */
  tiltForeign: 0.5,
  tiltCap: 4,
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

/**
 * How much of Lara's corruption the public can see (0 = hidden). Undiscovered corruption costs nothing at the ballot;
 * it matters because it opens the routes that expose it (the accountant's records at 2, the committee case at 3).
 */
export function exposure(state: GameState): number {
  const f = state.flags;
  // enacted presidential immunity (alone or with the senators'): while Lara is in office her own file cannot be
  // opened, so half as much of it reaches the public
  const immunity = f['constitution.immunity'] === 'president' || f['constitution.immunity'] === 'both' ? 0.5 : 1;
  if (f.crisis_avros && (f.hearing_requested || f.hearing_answered)) return 1 * immunity;
  if (f.avros_notice_public) return 0.5 * immunity;
  if (f.accountant_review === 'referral' || f.accountant_review === 'audit') return 0.25 * immunity;
  return 0;
}

/** Ballot cost of exposed corruption; a case that reached a hearing adds the public-scandal penalty. */
export function scandal(state: GameState, t: ElectionTuning = ELECTION_TUNING): number {
  const e = exposure(state);
  const corruption = num(state.flags.corruption);
  // a public case only sinks a president it implicates: a clean Lara whose own department exposed Avros is not punished
  return corruption * t.scandalPerCorruption * e + (e >= 1 && corruption > 0 ? t.scandalPublic : 0);
}

/**
 * Degrees of submission to the great powers (the Arennian Federation and Zharan). Deference and concessions count;
 * open defiance offsets them but never goes below zero.
 */
export function submission(state: GameState): number {
  const f = state.flags;
  const degrees = [
    f.pryce_tone === 1 ? 1 : f.pryce_tone === 2 ? -1 : 0,          // deference to the Federation's ambassador
    f.fund_tone === 1 ? 1 : f.fund_tone === 2 ? -1 : 0,            // accepting the Fund's plan as offered
    f.zharan_financing ? 1 : 0,                                     // a memorandum on Zharani terms
    f.fiscal_bank_instruction === 'signed_deferral' || f.fund_deferral_turn ? 1 : 0,
    f.zharan_in_ibira ? 2 : 0,                                      // a Zharani partner in the state mining company
    f.rail_equipment_loan_drawn ? 2 : 0,                            // the Zharani equipment loan, named supplier
    f.rail_export_order === 'reserved' ? 2 + (f.rail_export_review === 'retained' ? 1 : 0) : 0,
  ];
  return Math.max(0, degrees.reduce((sum, d) => sum + d, 0));
}

function blend(a: Compass, b: Compass, share: number): Compass {
  const out = { ...a };
  for (const ax of AXES) out[ax] = (a[ax] ?? 0) * (1 - share) + (b[ax] ?? 0) * share;
  return out;
}

/** Population-weighted approval gain over the term. */
function nationalApprovalGain(state: GameState): number {
  const regions = Object.values(state.regions);
  const pop = regions.reduce((sum, r) => sum + r.population, 0) || 1;
  return regions.reduce((sum, r) => sum + (r.approval - num(state.flags['baseline.approval.' + r.id] ?? r.approval)) * r.population, 0) / pop;
}

/** How the term went, nationally, for the rival tilt. */
export function termRecord(state: GameState) {
  const f = state.flags;
  const regions = Object.values(state.regions);
  const pop = regions.reduce((sum, r) => sum + r.population, 0) || 1;
  const output = regions.reduce((sum, r) => sum + r.output, 0);
  const output0 = regions.reduce((sum, r) => sum + num(f['baseline.output.' + r.id] ?? r.output), 0) || 1;
  const col = regions.reduce((sum, r) => sum + (r.col - num(f['baseline.col.' + r.id] ?? r.col)) * r.population, 0) / pop;
  return { gdpPct: (output / output0 - 1) * 100, arrears: num(f.arrears), col, submission: submission(state) };
}

/** Flat tilt toward each rival from the term's record (only shortfalls count). */
export function rivalTilt(state: GameState, t: ElectionTuning = ELECTION_TUNING): { lucas: number; solano: number } {
  const r = termRecord(state);
  return {
    lucas: clamp(Math.max(0, -r.gdpPct) * t.tiltEconomy + r.arrears * t.tiltArrears, 0, t.tiltCap),
    solano: clamp(Math.max(0, -r.col) * t.tiltSocial + r.submission * t.tiltForeign, 0, t.tiltCap),
  };
}

export interface RegionScores { lara: number; lucas: number; solano: number }

export function regionScores(state: GameState, region: Region, t: ElectionTuning = ELECTION_TUNING): RegionScores {
  const f = state.flags;
  const fit = (compass: Compass | undefined) => -t.align * alignmentPenalty(compass ?? state.compass, region.compass, region.relevance);
  const runsCv = f.candidate === 'cv';
  const runsCp = f.candidate === 'cp';
  // a party switch: voters read Lara partly through her new party's programme. On a CP run most of the PM stays with
  // the PM (author, 2026-11-29), so she is judged halfway to the CP compass and pays the candidacy penalty for the lost base.
  const laraCompass = runsCv && state.actors.cv?.compass ? blend(state.compass, state.actors.cv.compass, t.cvBlend)
    : runsCp && state.actors.cp?.compass ? blend(state.compass, state.actors.cp.compass, t.cpBlend) : state.compass;
  const colGain = region.col - num(f['baseline.col.' + region.id] ?? region.col);
  const approvalGain = region.approval - num(f['baseline.approval.' + region.id] ?? region.approval);
  const campaign = num(f['campaign.' + region.id]);
  const record = termRecord(state);
  const cvRelief = runsCv ? clamp(Math.max(0, record.col) * t.cvReliefCol + Math.max(0, nationalApprovalGain(state)) * t.cvReliefApproval, 0, t.cvReliefCap) : 0;
  const candidacy = (t.candidacy[String(f.candidate ?? 'pm')] ?? 0) + cvRelief;
  // reward only: a shrinking economy already tilts votes to Lucas (rivalTilt), so it is not counted twice
  const growth = clamp((record.gdpPct - t.economyReference) * t.economy, 0, t.economyCap);
  const lara = t.base + t.laraOffset + fit(laraCompass)
    + clamp(colGain * t.col, -t.colCap, t.colCap)
    + clamp(approvalGain * t.approval, -t.approvalCap, t.approvalCap)
    + growth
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
