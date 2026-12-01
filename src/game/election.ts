// Presidential election scoring and the term-long shift of the states' compasses (PROVISIONAL, Claude 2026-11-30).
//
// Each candidate's score in a state starts from how well their compass fits the state's compass (weighted by the
// state's relevance). On top of that structure the term is counted in five buckets, each written once here and each
// with one cap (mechanics-election.md, "Review of merged proposal", section 3):
//   1. local record, per state: the change in living conditions and in approval there, plus a `local` term
//      (an operating Great Project in its state, and the arcs' regional outcomes), capped at 3 either way;
//   2. national record: growth, one coalition list under one cap, and a `national` term capped at 2;
//   3. liability: one scandal formula; exposure is the largest of its sources, never their sum;
//   4. foreign: one submission() sum that enters Solano's tilt only, with its own cap;
//   5. rivals and campaign: each rival's popularity (clamped) plus the tilt the term's record gives him, capped
//      together; every writer of `campaign.<region>` summed and clamped, so the campaign tips races and never makes them.
// electionBreakdown() returns every term per state; regionScores() is its sum. The count itself (countVotes,
// decideElection) is pure and lives here too, so the game (src/game/term.ts) and the route tests use one rule.
//
// The states' compasses move during the term (compassResponse, at the end of this file): when a decision moves Lara
// on an axis, the states it affects move on that axis, toward her direction after a good result and away after a bad one.
import { alignmentPenalty } from '../core/alignment';
import { domesticRegions } from '../core/query';
import type { Compass, GameState, Region } from '../core/types';
import { AXES, TUNING, type Axis } from '../core/tuning';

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
  /** home base (package VF, R1): points per point of the state's authored starting approval above homeReference */
  home: 0.12,
  homeReference: 45,

  // ---- bucket 1: local record, per state
  /** points per CoL point gained in the state since the start of the term, capped */
  col: 0.8,
  colCap: 6,
  /** points per approval point above the state's starting approval, capped */
  approval: 0.4,
  approvalCap: 6,
  /** the `local` term (project in its state and the arcs' regional outcomes, see LOCAL_INPUTS): one cap either way */
  localCap: 3,
  /** an operating Great Project, in its own state (package VF, R3) */
  localProject: 2,

  // ---- bucket 2: national record
  /** points per percent of national output growth over the term (voters reward a growing economy), capped */
  economy: 0.3,
  economyCap: 8,
  /** the growth voters take for granted (%, src/game/growth.ts): only growth above it rewards Lara (a shrinking economy tilts to Lucas) */
  economyReference: 6,
  /** points per coalition concession or partnership (see coalitionEntries), capped at coalitionMax entries */
  coalition: 1.25,
  coalitionMax: 3,
  /** the `national` term (see NATIONAL_INPUTS): one cap either way */
  nationalCap: 2,

  // ---- bucket 3: liability
  /** points per unit of exposed corruption */
  scandalPerCorruption: 3,
  /** added once a case that implicates her reaches a public hearing */
  scandalPublic: 8,
  /** corruption units per unit of Lara's own gain (`lara_benefit`) */
  scandalBenefit: 2,
  /** corruption units for cartel dominance and for the cartel toll: like all corruption, they cost only what is exposed */
  scandalCartel: 1,
  /** exposure is multiplied by this when the anti-corruption department exists (it publishes what it finds), capped at 1 */
  exposureDepartment: 1.5,

  /** standing for a party outside the PM base */
  candidacy: { pm: 0, cv: -7, cp: -8 } as Record<string, number>,
  /** share of the Capital Party ticket penalty that remains when its platform was earned (`cp_nomination_platform`) */
  cpPlatformShare: 0.5,
  /** on a Capital Party run, how far voters read Lara through the CP's compass (the PM base stays behind) */
  cpBlend: 0.5,
  /** a CV run: voters read Lara's compass blended with the Vanguard's by this share */
  cvBlend: 0.3,
  /** the CV candidacy penalty shrinks with Lara's national record (CoL gain and approval gain), up to cvReliefCap */
  cvReliefCol: 0.6,
  cvReliefApproval: 0.4,
  cvReliefCap: 6,

  // ---- bucket 5: rivals and campaign
  /** campaign points are scaled down so they only tip close races; the sum of every writer of `campaign.<region>` is clamped first */
  campaign: 0.35,
  campaignMin: -4,
  campaignMax: 8,
  /** a campaign promise lands only where the state's living conditions rose by at least this much over the term (R8) */
  promiseCol: 3,
  /** "what is still pending", said where living conditions fell, cancels this share of the negative living-conditions term (R8) */
  honestRelief: 0.5,
  /** a rival who survives to a runoff against Lara gains this in every state: the votes against the incumbent consolidate (R2) */
  runoffRival: 2,
  /** when Lara is not on the ballot the term's record names her successor: each rival's tilt counts this many times (R5) */
  successorTilt: 2,
  /** rival party popularity: points per unit of 'popularity.<party>', itself clamped to popularityMin..popularityMax */
  popularity: 1.5,
  popularityMin: -2,
  popularityMax: 3,
  /** the Communion's endorsement of Solano (`fff_endorses == 'solano'`): points for him in Tapira and Mognagna */
  faithEndorsement: 1.5,
  /** popularity plus tilt (plus the endorsement) never gives a rival more than this in a state */
  rivalCap: 6,
  /** the term's record tilts which rival gains: a poor economy helps Lucas (Capital Party); poor living conditions or
   *  submission to the great powers help Solano (National Front). Points per unit. tiltCap caps Lucas's tilt and the
   *  living-conditions part of Solano's. */
  tiltEconomy: 1.2,
  tiltArrears: 0.08,
  tiltSocial: 1.5,
  tiltCap: 4,

  // ---- bucket 4: foreign
  /** per degree of submission to the great powers (see submission); enters Solano's tilt only, under its own cap */
  tiltForeign: 0.5,
  tiltForeignCap: 3,

  // ---- nomination (term-nomination reads the party opinions; the gate itself, opinion.pm >= 0, is in the scene)
  /** the Popular Movement's opinion (lasting) lost for each market measure enacted: the lower-and-simpler tax reform
   *  (half when it passed with amendments), the line-item veto, the revenue-retention clause (R9) */
  pmMarketOpinion: 2.5,

  // ---- the states answer results (compassResponse; author direction D5, point 4)
  /** turns after a decision during which the states it affects answer it */
  responseWindow: 4,
  /** a state's result since the decision: points per point of living conditions, and per percent of output beyond
   *  responseOutputReference percent a turn (the growth people take for granted, economyReference over the term) */
  responseCol: 1,
  responseOutput: 0.25,
  responseOutputReference: 0.25,
  /** a result no larger than this, either way, is flat: the state does not move */
  responseTolerance: 0.1,
  /** the result at which the answer is at full strength */
  responseResultCap: 1,
  /** share of her move a state follows (or reverses) per turn at full strength: all of it over the window at most */
  responseRate: 0.25,
  /** the most a state travels on one axis in a term under this rule: about a third of the axis (-10..+10) */
  responseBound: 6.5,
};

export type ElectionTuning = typeof ELECTION_TUNING;
export type Candidate = 'lara' | 'lucas' | 'solano';
export const CANDIDATES: readonly Candidate[] = ['lara', 'lucas', 'solano'];
/** The five buckets, as they can be left out of a count (tests/routes/election-fairness.test.ts). */
export type Bucket = 'local' | 'national' | 'liability' | 'foreign' | 'rivals';

const num = (v: unknown) => (typeof v === 'number' ? v : 0);
/** a flag that may be written as a boolean or as a count */
const units = (v: unknown) => (typeof v === 'number' ? v : v ? 1 : 0);
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

/** Where each Great Project stands (the same table as advanceTermRecords in term.ts). */
export const PROJECT_SITES: Record<number, string> = { 1: 'ibira', 2: 'tekoku', 3: 'mognagna', 4: 'tapira', 5: 'ibira', 6: 'ibicui' };

/** The states in which a Great Project is operating. */
export function operatingProjectStates(state: GameState): string[] {
  return [state.flags.project1_operating, state.flags.project2_operating]
    .map(id => PROJECT_SITES[Number(id)]).filter((site): site is string => !!site);
}

// ---------------------------------------------------------------------------------------- bucket 2: coalition

/**
 * Concessions and partnerships that build a broad cluster with the other parties: ONE list under ONE cap
 * (coalitionMax entries). The last four entries are slots for flags later stages write; an absent flag adds nothing.
 */
export function coalitionEntries(state: GameState): Record<string, boolean> {
  const f = state.flags;
  const a = state.actors;
  return {
    port_appointment: f.port_appointed === 'opp',
    district_funds: f.term_districts === 'private' || f.term_districts === 'public',
    state_powers: f['constitution.finance'] === 'retention' || f['constitution.authority'] === 'state',
    coalition_office: f['initiative.coalition_office'] === true,
    // the registered pay agreement, or (slot, labour arc) the port settlement reached at the table
    labour_settlement: f.labor_compact === true || f.port_settlement === 'compact' || f.port_settlement === 'strike_deal',
    package_passed: f['vote.term_pec'] === 'passed',
    opp_opinion: (a.opp?.loyalty ?? -10) >= 2,
    cp_opinion: (a.cp?.loyalty ?? -10) >= 0,
    cv_opinion: (a.cv?.loyalty ?? -10) >= 4,
    // slot (nationalism arc, party-nf-terms 6.3): a written pact with the National Front's benches
    nf_pact: Boolean(f.nf_pact),
    // slot (budget and representation arcs, party-coalition-calendar 6.2): the bench debts were paid as promised
    bench_debts: f.bench_debts === 'honoured',
    // slot (representation arc): any accepted coalition offer, `coalition_offer.<party> = accepted`
    coalition_offer: Object.entries(f).some(([key, value]) => key.startsWith('coalition_offer.') && value === 'accepted'),
    // slot (market economy arc): the concession terms were published
    concession_terms: f.concession_terms_public === true,
  };
}

export function coalitionCount(state: GameState): number {
  return Object.values(coalitionEntries(state)).filter(Boolean).length;
}

// ---------------------------------------------------------------------------------------- bucket 3: liability

/**
 * What the public can see of Lara's corruption, by source. Exposure is the LARGEST of these, never their sum.
 * `charged_ally` is keyed on Lara's complicity with the charged man (corruption.md review 2a): lifting Avros's
 * immunity is what charges him, so the charge alone exposes nothing; having shielded him does.
 * `own_file` and `press_story` are slots for the corruption arc (the department's file on the President once a
 * hearing exists; a published Ledger story).
 */
export function exposureSources(state: GameState): Record<string, number> {
  const f = state.flags;
  const hearing = Boolean(f.hearing_requested || f.hearing_answered);
  const complicit = f.amendments === 2 || Boolean(f.shielded_avros) || f.avros_envelope === 2 || Boolean(f.corvel_held) || f.impasse_outcome === 6;
  return {
    hearing: f.crisis_avros && hearing ? 1 : 0,
    own_file: f.own_file && hearing ? 1 : 0,
    press_story: f.press_story === 'published' ? 0.5 : 0,
    stayed_notice: f.avros_notice_public ? 0.5 : 0,
    charged_ally: f.avros_charged && complicit ? 0.5 : 0,
    accountant: f.accountant_review === 'referral' || f.accountant_review === 'audit' ? 0.25 : 0,
  };
}

/**
 * How much of Lara's corruption the public can see (0 = hidden). Undiscovered corruption costs nothing at the ballot;
 * it matters because it opens the routes that expose it (the accountant's records at 2, the committee case at 3).
 */
export function exposure(state: GameState, t: ElectionTuning = ELECTION_TUNING): number {
  const f = state.flags;
  const seen = Math.max(0, ...Object.values(exposureSources(state)));
  // the anti-corruption department publishes what it finds: every source below a hearing weighs more with it
  const department = f.anticorruption_formed || f['initiative.anticorruption'] ? t.exposureDepartment : 1;
  // enacted presidential immunity (alone or with the senators'): while Lara is in office her own file cannot be
  // opened, so half as much of it reaches the public
  const immunity = f['constitution.immunity'] === 'president' || f['constitution.immunity'] === 'both' ? 0.5 : 1;
  return Math.min(1, seen * department) * immunity;
}

/** Corruption units the scandal formula counts: the government's corruption, Lara's own gain, and (slots, cartels
 *  arc) cartel dominance and the cartel toll. All of them are multiplied by exposure: a hidden toll costs nothing. */
export function corruptionUnits(state: GameState, t: ElectionTuning = ELECTION_TUNING): number {
  const f = state.flags;
  return num(f.corruption) + t.scandalBenefit * units(f.lara_benefit)
    + (f.cartel_dominance ? t.scandalCartel : 0) + (f.cartel_toll ? t.scandalCartel : 0);
}

/** Ballot cost of exposed corruption; a case that reached a hearing adds the public-scandal penalty. One formula. */
export function scandal(state: GameState, t: ElectionTuning = ELECTION_TUNING): number {
  const e = exposure(state, t);
  const corruption = corruptionUnits(state, t);
  // a public case only sinks a president it implicates: a clean Lara whose own department exposed Avros is not punished
  return corruption * t.scandalPerCorruption * e + (e >= 1 && corruption > 0 ? t.scandalPublic : 0);
}

// ---------------------------------------------------------------------------------------- bucket 4: foreign

/** Degrees of submission by power. The two sub-sums exist for the foreign verdict (foreignStance, a later stage);
 *  the ballot reads only their total, submission(). Deference and concessions count; open defiance offsets them. */
export function submissionParts(state: GameState): { federation: number; zharan: number } {
  const f = state.flags;
  const federation = [
    f.pryce_tone === 1 ? 1 : f.pryce_tone === 2 ? -1 : 0,          // deference to the Federation's ambassador
    f.fund_tone === 1 ? 1 : f.fund_tone === 2 ? -1 : 0,            // accepting the Fund's plan as offered
    f.fiscal_bank_instruction === 'signed_deferral' || f.fund_deferral_turn ? 1 : 0,
  ];
  const zharan = [
    f.zharan_financing ? 1 : 0,                                     // a memorandum on Zharani terms
    f.zharan_in_ibira ? 2 : 0,                                      // a Zharani partner in the state mining company
    f.rail_equipment_loan_drawn ? 2 : 0,                            // the Zharani equipment loan, named supplier
    f.rail_export_order === 'reserved' ? 2 + (f.rail_export_review === 'retained' ? 1 : 0) : 0,
  ];
  const sum = (degrees: number[]) => degrees.reduce((total, d) => total + d, 0);
  return { federation: sum(federation), zharan: sum(zharan) };
}

/**
 * Degrees of submission to the great powers (the Arennian Federation and Zharan): ONE sum, never below zero. It
 * enters Solano's tilt only (rivalTilt), never Lara's own score: one deference line would otherwise cost twice.
 */
export function submission(state: GameState): number {
  const { federation, zharan } = submissionParts(state);
  return Math.max(0, federation + zharan);
}

function blend(a: Compass, b: Compass, share: number): Compass {
  const out = { ...a };
  for (const ax of AXES) out[ax] = (a[ax] ?? 0) * (1 - share) + (b[ax] ?? 0) * share;
  return out;
}

/** Population-weighted approval gain over the term. */
function nationalApprovalGain(state: GameState): number {
  const regions = domesticRegions(state);
  const pop = regions.reduce((sum, r) => sum + r.population, 0) || 1;
  return regions.reduce((sum, r) => sum + (r.approval - num(state.flags['baseline.approval.' + r.id] ?? r.approval)) * r.population, 0) / pop;
}

/** How the term went, nationally, for the rival tilt. */
export function termRecord(state: GameState) {
  const f = state.flags;
  // the states still in Kunasai: a departed Tekoku is not part of the record the voters judge (R10)
  const regions = domesticRegions(state);
  const pop = regions.reduce((sum, r) => sum + r.population, 0) || 1;
  const output = regions.reduce((sum, r) => sum + r.output, 0);
  const output0 = regions.reduce((sum, r) => sum + num(f['baseline.output.' + r.id] ?? r.output), 0) || 1;
  const col = regions.reduce((sum, r) => sum + (r.col - num(f['baseline.col.' + r.id] ?? r.col)) * r.population, 0) / pop;
  return { gdpPct: (output / output0 - 1) * 100, arrears: num(f.arrears), col, submission: submission(state) };
}

export interface RivalTilt {
  lucas: number;
  solano: number;
  /** the parts, after their caps: a shrinking economy and arrears for Lucas; falling living conditions and submission for Solano */
  parts: { economy: number; arrears: number; social: number; foreign: number };
}

/** Flat tilt toward each rival from the term's record (only shortfalls count). */
export function rivalTilt(state: GameState, t: ElectionTuning = ELECTION_TUNING): RivalTilt {
  const r = termRecord(state);
  const economyRaw = Math.max(0, -r.gdpPct) * t.tiltEconomy;
  const arrearsRaw = Math.max(0, r.arrears) * t.tiltArrears;
  const lucas = clamp(economyRaw + arrearsRaw, 0, t.tiltCap);
  const share = economyRaw + arrearsRaw > 0 ? lucas / (economyRaw + arrearsRaw) : 0;
  const social = clamp(Math.max(0, -r.col) * t.tiltSocial, 0, t.tiltCap);
  const foreign = clamp(r.submission * t.tiltForeign, 0, t.tiltForeignCap);
  return { lucas, solano: social + foreign, parts: { economy: economyRaw * share, arrears: arrearsRaw * share, social, foreign } };
}

// ---------------------------------------------------------------------------------------- buckets 1 and 2: the capped terms

const NOWHERE: Record<string, number> = {};

/**
 * Bucket 1, the `local` term: what the term left in ONE state beyond living conditions and approval. Every entry is
 * points for Lara in the named states; the sum is clamped to ±localCap per state. `project` is live; the others are
 * slots for outcomes later stages write, and add nothing while their flag is absent.
 */
export const LOCAL_INPUTS: Record<string, (state: GameState, t: ElectionTuning) => Record<string, number>> = {
  /** an operating Great Project counts in its own state */
  project: (state, t) => Object.fromEntries(operatingProjectStates(state).map(site => [site, t.localProject])),
  /** corruption arc: Avros charged on a clean route (p3-crisis-avros outcome 1) */
  clean_case: state => (state.flags.clean_case ? { tekoku: 1, ibicui: 1, mognagna: -1 } : NOWHERE),
  /** armed-forces arc: what became of the military files (term-files-reckoning) */
  files_outcome: state => ({
    opened: { ibicui: 1, tekoku: 1, mognagna: 1, tapira: -1 },
    compact: { mognagna: 1 },
    sealed: { mognagna: -1 },
  } as Record<string, Record<string, number>>)[String(state.flags.files_outcome)] ?? {},
  /** cartels arc: dominance delivers votes where the organisations rule (the cap keeps it at what an honest state can earn) */
  cartel_dominance: state => (state.flags.cartel_dominance ? { ibira: 3, ibicui: 3 } : NOWHERE),
  /** cartels arc: the organisation based in the state was dismantled (Red Tree in Ibira, the Piranhas in Ibicuí) */
  cartels_dismantled: state => ({
    ...(state.flags.rt_status === 'dismantled' ? { ibira: 1.5 } : {}),
    ...(state.flags.bp_status === 'dismantled' ? { ibicui: 1.5 } : {}),
  }),
  /** cartels arc: an open war in the last chapter */
  cartel_war: state => (state.flags.cartel_war === true && state.chapter >= 8 ? { ibira: -1 } : NOWHERE),
};

/** Bucket 2, the `national` term: the same points in every state, clamped to ±nationalCap. Slots for later stages. */
export const NATIONAL_INPUTS: Record<string, (state: GameState) => number> = {
  /** armed-forces arc: the civilian authority crisis was survived */
  authority_survived: state => (state.flags.authority_survived ? 2 : 0),
  /** quiet-government arc: a minister's departure handled as a coalition opening */
  cabinet_departure: state => (state.flags.cabinet_departure === 'coalition' ? 1 : 0),
};

function localTerm(state: GameState, regionId: string, t: ElectionTuning): number {
  let sum = 0;
  for (const input of Object.values(LOCAL_INPUTS)) sum += input(state, t)[regionId] ?? 0;
  return clamp(sum, -t.localCap, t.localCap);
}

function nationalTerm(state: GameState, t: ElectionTuning): number {
  let sum = 0;
  for (const input of Object.values(NATIONAL_INPUTS)) sum += input(state);
  return clamp(sum, -t.nationalCap, t.nationalCap);
}

// ---------------------------------------------------------------------------------------- the breakdown

export interface RegionScores { lara: number; lucas: number; solano: number }

/** Every term of the three scores in one state. Lara's terms are grouped by bucket; `standing` is the structure of
 *  the race (shared base, compass fit, the party she stands for), which no bucket holds. */
export interface StateBreakdown {
  region: string;
  lara: {
    standing: { base: number; fit: number; candidacy: number; home: number };
    local: { col: number; approval: number; local: number };
    national: { growth: number; coalition: number; national: number };
    liability: { scandal: number };
    campaign: { campaign: number };
  };
  lucas: { base: number; fit: number; popularity: number; economy: number; arrears: number };
  solano: { base: number; fit: number; popularity: number; social: number; foreign: number; faith: number };
}

const sumOf = (terms: Record<string, number>) => Object.values(terms).reduce((total, value) => total + value, 0);

/** The change in a state's living conditions since the start of the term. */
export function colGain(state: GameState, region: Region): number {
  return region.col - num(state.flags['baseline.col.' + region.id] ?? region.col);
}

/** The living-conditions term. Where conditions fell and Lara said at her stop there what is still pending
 *  (`campaign.honest.<region>`), the honest answer limits the damage (R8). */
function livingConditionsTerm(state: GameState, region: Region, t: ElectionTuning): number {
  const term = clamp(colGain(state, region) * t.col, -t.colCap, t.colCap);
  return term < 0 && state.flags['campaign.honest.' + region.id] ? term * (1 - t.honestRelief) : term;
}

/**
 * What a campaign stop can claim in each state, in words (R8): `record.col.<region>` = rose / flat / fell. The stops
 * read it: "promise what is coming" lands only where conditions rose, and backfires elsewhere.
 */
export function campaignRecord(state: GameState, t: ElectionTuning = ELECTION_TUNING): void {
  for (const region of domesticRegions(state)) {
    const gain = colGain(state, region);
    state.flags['record.col.' + region.id] = gain >= t.promiseCol ? 'rose' : gain < 0 ? 'fell' : 'flat';
  }
}

/** The per-state breakdown by bucket: the one place where the score is written. */
export function electionBreakdown(state: GameState, region: Region, t: ElectionTuning = ELECTION_TUNING): StateBreakdown {
  const f = state.flags;
  const fit = (compass: Compass | undefined) => -t.align * alignmentPenalty(compass ?? state.compass, region.compass, region.relevance);
  const runsCv = f.candidate === 'cv';
  const runsCp = f.candidate === 'cp';
  // a party switch: voters read Lara partly through her new party's programme. On a CP run most of the PM stays with
  // the PM (author, 2026-11-29), so she is judged halfway to the CP compass and pays the candidacy penalty for the lost base.
  const laraCompass = runsCv && state.actors.cv?.compass ? blend(state.compass, state.actors.cv.compass, t.cvBlend)
    : runsCp && state.actors.cp?.compass ? blend(state.compass, state.actors.cp.compass, t.cpBlend) : state.compass;
  const approvalGain = region.approval - num(f['baseline.approval.' + region.id] ?? region.approval);
  const record = termRecord(state);
  const cvRelief = runsCv ? clamp(Math.max(0, record.col) * t.cvReliefCol + Math.max(0, nationalApprovalGain(state)) * t.cvReliefApproval, 0, t.cvReliefCap) : 0;
  const tilt = rivalTilt(state, t);
  const popularity = (value: number) => clamp(value, t.popularityMin, t.popularityMax) * t.popularity;
  return {
    region: region.id,
    lara: {
      standing: {
        base: t.base + t.laraOffset,
        fit: fit(laraCompass),
        // the Capital Party ticket costs half when she earned its platform in office: its members chose her on her record
        candidacy: (t.candidacy[String(f.candidate ?? 'pm')] ?? 0) * (runsCp && f.cp_nomination_platform ? t.cpPlatformShare : 1) + cvRelief,
        // where she started: the states that were hers on inauguration day are still her base
        home: t.home * (num(f['baseline.approval.' + region.id] ?? t.homeReference) - t.homeReference),
      },
      local: {
        col: livingConditionsTerm(state, region, t),
        approval: clamp(approvalGain * t.approval, -t.approvalCap, t.approvalCap),
        local: localTerm(state, region.id, t),
      },
      national: {
        // reward only: a shrinking economy already tilts votes to Lucas (rivalTilt), so it is not counted twice
        growth: clamp((record.gdpPct - t.economyReference) * t.economy, 0, t.economyCap),
        coalition: Math.min(coalitionCount(state), t.coalitionMax) * t.coalition,
        national: nationalTerm(state, t),
      },
      liability: { scandal: -scandal(state, t) },
      campaign: { campaign: clamp(num(f['campaign.' + region.id]), t.campaignMin, t.campaignMax) * t.campaign },
    },
    lucas: {
      base: t.base + t.lucasOffset,
      fit: fit(state.actors.cp?.compass),
      // the rural wing leaving the Capital Party is one of the writers of his standing, inside the same clamp
      popularity: popularity(num(f['popularity.cp']) - (f.cp_wing_registered ? 2 : 0)),
      economy: tilt.parts.economy,
      arrears: tilt.parts.arrears,
    },
    solano: {
      base: t.base + t.solanoOffset,
      fit: fit(state.actors.nf?.compass),
      popularity: popularity(num(f['popularity.nf'])),
      social: tilt.parts.social,
      foreign: tilt.parts.foreign,
      // slot (religion arc): the Communion endorses Solano where the churches are strong
      faith: f.fff_endorses === 'solano' && (region.id === 'tapira' || region.id === 'mognagna') ? t.faithEndorsement : 0,
    },
  };
}

/** The three scores from a breakdown, with whole buckets optionally left out (for measurement only). */
export function scoresOf(b: StateBreakdown, t: ElectionTuning = ELECTION_TUNING, omit: readonly Bucket[] = []): RegionScores {
  const on = (bucket: Bucket) => (omit.includes(bucket) ? 0 : 1);
  const lara = sumOf(b.lara.standing) + on('local') * sumOf(b.lara.local) + on('national') * sumOf(b.lara.national)
    + on('liability') * sumOf(b.lara.liability) + on('rivals') * sumOf(b.lara.campaign);
  // tilt plus popularity is capped per rival
  const lucas = b.lucas.base + b.lucas.fit + Math.min(t.rivalCap, on('rivals') * (b.lucas.popularity + b.lucas.economy + b.lucas.arrears));
  const solano = b.solano.base + b.solano.fit
    + Math.min(t.rivalCap, on('rivals') * (b.solano.popularity + b.solano.social + b.solano.faith) + on('foreign') * b.solano.foreign);
  return { lara, lucas, solano };
}

export function regionScores(state: GameState, region: Region, t: ElectionTuning = ELECTION_TUNING, omit: readonly Bucket[] = []): RegionScores {
  return scoresOf(electionBreakdown(state, region, t), t, omit);
}

// ---------------------------------------------------------------------------------------- the count

export interface CountOptions {
  t?: ElectionTuning;
  /** buckets left out of every score (measurement only) */
  omit?: readonly Bucket[];
  /** this count is the second round */
  runoff?: boolean;
}

export interface Tally {
  /** what the commission counts: population-weighted votes, or states when one vote per state is in force */
  totals: Record<Candidate, number>;
  /** the population-weighted votes, whatever the commission counts */
  votes: Record<Candidate, number>;
  /** who leads each state among the candidates in this count */
  leaders: Record<string, Candidate>;
  /** the candidates of this count, first to last */
  order: Candidate[];
}

/** The candidates on the first ballot: without Lara when she is not standing; without Lucas when she stands for his party. */
export function electionField(state: GameState): Candidate[] {
  const standing = Boolean(state.flags.candidate) && !state.flags.withdrawn;
  return !standing ? ['lucas', 'solano'] : state.flags.candidate === 'cp' ? ['lara', 'solano'] : [...CANDIDATES];
}

/**
 * Each candidate's score in a state for one count. Two rules depend on who is in it:
 * - a runoff against Lara: the surviving rival gains runoffRival in every state (R2);
 * - Lara not on the ballot: each rival's tilt from the term's record counts successorTilt times, so the economy
 *   (Lucas) or living conditions and submission (Solano) name the successor (R5).
 */
export function fieldScores(state: GameState, region: Region, field: readonly Candidate[], opts: CountOptions = {}): RegionScores {
  const t = opts.t ?? ELECTION_TUNING;
  const b = electionBreakdown(state, region, t);
  const scores = scoresOf(b, t, opts.omit);
  if (opts.runoff && field.includes('lara')) for (const rival of field) if (rival !== 'lara') scores[rival] += t.runoffRival;
  if (!field.includes('lara') && !opts.omit?.includes('rivals')) {
    scores.lucas += (t.successorTilt - 1) * (b.lucas.economy + b.lucas.arrears);
    scores.solano += (t.successorTilt - 1) * (b.solano.social + (opts.omit?.includes('foreign') ? 0 : b.solano.foreign));
  }
  return scores;
}

/** One count over the states still in Kunasai. Each candidate's share in a state is score³ over the field's sum. */
export function countVotes(state: GameState, field: readonly Candidate[], opts: CountOptions = {}): Tally {
  const totals: Record<Candidate, number> = { lara: 0, lucas: 0, solano: 0 };
  const votes: Record<Candidate, number> = { lara: 0, lucas: 0, solano: 0 };
  const leaders: Record<string, Candidate> = {};
  const byState = Boolean(state.flags.pec_electoral_effective);
  for (const region of domesticRegions(state)) {
    const scores = fieldScores(state, region, field, opts);
    const leader = [...field].sort((a, b) => scores[b] - scores[a])[0]!;
    leaders[region.id] = leader;
    const cubes = field.reduce((sum, id) => sum + Math.max(1, scores[id]) ** 3, 0);
    for (const candidate of field) votes[candidate] += Math.max(1, scores[candidate]) ** 3 / cubes * region.population;
    if (byState) totals[leader] += 1;
  }
  if (!byState) for (const candidate of field) totals[candidate] = votes[candidate];
  // a tie in what is counted (states) is broken by the population-weighted vote, never by the order of the names (R6)
  const order = [...field].sort((a, b) => totals[b] - totals[a] || votes[b] - votes[a]);
  return { totals, votes, leaders, order };
}

export interface ElectionResult {
  field: Candidate[];
  first: Tally;
  runoff: boolean;
  /** the two who go to the second round, first-round leader first */
  qualifiers?: [Candidate, Candidate];
  second?: Tally;
  winner: Candidate;
  /** Lara's share of the count that decided it (0 when she was not in it) */
  laraShare: number;
}

/** A first round needs a second when three candidates stood and none has more than half of what is counted. */
export function needsRunoff(field: readonly Candidate[], first: Tally): boolean {
  const total = field.reduce((sum, id) => sum + first.totals[id], 0);
  return field.length === 3 && first.totals[first.order[0]!] <= total / 2;
}

/** The whole election from one state of the game: first round and, when needed, the second. Writes nothing. */
export function decideElection(state: GameState, opts: CountOptions = {}): ElectionResult {
  const field = electionField(state);
  const first = countVotes(state, field, opts);
  const share = (tally: Tally, among: readonly Candidate[]) => (among.includes('lara')
    ? tally.totals.lara / (among.reduce((sum, id) => sum + tally.totals[id], 0) || 1) : 0);
  if (!needsRunoff(field, first)) return { field, first, runoff: false, winner: first.order[0]!, laraShare: share(first, field) };
  const qualifiers: [Candidate, Candidate] = [first.order[0]!, first.order[1]!];
  const second = countVotes(state, qualifiers, { ...opts, runoff: true });
  return { field, first, runoff: true, qualifiers, second, winner: second.order[0]!, laraShare: share(second, qualifiers) };
}

// ---------------------------------------------------------------------------------------- the states answer results

/** How much of the axis a state has travelled under this rule since the start of the term (signed). */
export function compassTravel(state: GameState, regionId: string, axis: Axis): number {
  return num(state.flags['response.' + regionId + '.' + axis]);
}

/**
 * A state's result since a decision, in one number: the change in its living conditions (points) and in its output
 * (percent, beyond the growth people take for granted), weighted. Positive is a good result.
 */
export function stateResult(region: Region, start: { col: number; output: number }, turns: number, t: ElectionTuning = ELECTION_TUNING): number {
  const output = start.output > 0 ? (region.output / start.output - 1) * 100 : 0;
  return t.responseCol * (region.col - start.col) + t.responseOutput * (output - t.responseOutputReference * turns);
}

/**
 * The states answer results, per axis (author direction D5, points 3 and 4). Once per turn in the full term.
 *
 * Every move of Lara's compass is a pending impulse on its axis (recorded in core/effects.ts when a choice is taken).
 * For responseWindow turns after the decision each state it affects compares its own result since the decision
 * (stateResult) with a small tolerance: a good result moves the state's compass on THAT axis toward her (in the
 * direction she moved, never past where she stands), a bad result moves it the opposite way, a flat one does nothing.
 * The step is proportional to the size of her move and to the size of the result (full at responseResultCap). A
 * state never travels more than responseBound on one axis in a term under this rule, so no single decision flips a
 * region. Direction is not effectiveness: an axis she never moved on does not drift.
 */
export function compassResponse(state: GameState, t: ElectionTuning = ELECTION_TUNING): void {
  const pending = state.compassImpulses;
  if (!pending?.length) return;
  const domestic = new Set(domesticRegions(state).map(region => region.id));
  const keep: typeof pending = [];
  for (const impulse of pending) {
    const age = state.turnIndex - impulse.turn;
    if (age > t.responseWindow) continue;
    if (age < t.responseWindow) keep.push(impulse);
    if (age <= 0) continue;
    for (const id of impulse.regions) {
      const region = state.regions[id];
      const start = impulse.start[id];
      if (!region?.compass || !start || !domestic.has(id)) continue;
      const result = stateResult(region, start, age, t);
      if (Math.abs(result) <= t.responseTolerance) continue;
      const strength = Math.min(Math.abs(result), t.responseResultCap) / t.responseResultCap;
      const key = 'response.' + id + '.' + impulse.axis;
      const travelled = num(state.flags[key]);
      const before = region.compass[impulse.axis] ?? 0;
      let wanted = Math.sign(result) * impulse.delta * strength * t.responseRate;
      if (result > 0) {
        // a good result brings the state toward her: in the direction she moved, and no further than where she
        // stands now. A state already beyond her on that axis stays where it is.
        const room = (state.compass[impulse.axis] - before) * Math.sign(impulse.delta);
        wanted = Math.sign(impulse.delta) * Math.min(Math.abs(wanted), Math.max(0, room));
      }
      // a bad result moves it the opposite way, wherever it stands; either way the travel is bounded over the term
      const step = clamp(travelled + wanted, -t.responseBound, t.responseBound) - travelled;
      if (!step) continue;
      const after = clamp(before + step, TUNING.compass.min, TUNING.compass.max);
      region.compass = { ...region.compass, [impulse.axis]: after };
      state.flags[key] = travelled + (after - before);
    }
  }
  state.compassImpulses = keep;
}
