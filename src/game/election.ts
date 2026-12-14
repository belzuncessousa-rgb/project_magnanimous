// Presidential election scoring and the term-long shift of the states' compasses (PROVISIONAL, Claude 2026-11-30).
//
// Each candidate's score in a state starts from how well their compass fits the state's compass (weighted by the
// state's relevance). On top of that structure the term is counted in five buckets. Since the simulation pass of
// December 2026 every term of every bucket reads a simulated quantity (a state's living conditions and approval,
// output, a party's opinion and capacity, a country's relation, her compass, graft and scandal); no term reads a
// flag that a scene wrote as a bonus. Flags remain where they say who is on the ballot and which count is in force.
//   1. local record, per state: the change in living conditions and in approval there (a project that opened, a
//      register that was opened, a campaign stop: each moved one of the two, lastingly or as a shock that fades),
//      and where the cartels rule, the votes they deliver to a government they are content with (`local`);
//   2. national record: growth, and the coalition: the opinion of the parties that field nobody against her,
//      weighted by their seats;
//   3. liability: the scandal (src/game/integrity.ts): graft that can be seen, and the shock of a public hearing;
//   4. foreign: Solano's charge of submission, from how much closer Kunasai stands to the great powers than on
//      inauguration day and from her identity axis;
//   5. rivals: each rival's party (its capacity against inauguration day, and how its opinion of her moved) plus
//      the tilt the term's record gives him, capped together.
// electionBreakdown() returns every term per state; regionScores() is its sum. The count itself (countVotes,
// decideElection) is pure and lives here too, so the game (src/game/term.ts) and the route tests use one rule.
//
// The states' compasses move during the term (compassResponse, at the end of this file): when a decision moves Lara
// on an axis, the states it affects move on that axis, toward her direction after a good result and away after a bad one.
import { alignmentPenalty } from '../core/alignment';
import { domesticRegions } from '../core/query';
import { PROJECT_SLOTS } from '../core/control';
import type { Compass, GameState, Region } from '../core/types';
import { AXES, TUNING, type Axis } from '../core/tuning';
import { exposure, exposureSources, scandal } from './integrity';

export { exposure, exposureSources, scandal };

// Calibrated 2026-11-30, once, after the buckets, package VF and the per-axis response of the states were in place:
// against the route families (tests/routes/election-calibration.test.ts, CALIBRATE=1) and the 25 governments
// (tests/routes/election-fairness.test.ts). Changed in that pass: economyCap 8 -> 6, scandalPerCorruption 3 -> 1.5,
// tiltCap 4 -> 5.
// Retuned 2026-12-01, once, for review round 2 (author's decisions D5 and D7; M19, M20), against the same families:
//   candidacy.cv -7 -> -5  a coherent communist government on the Vanguard ticket wins clearly more often than not
//                          (cvStrong 67 %); its relief (living conditions and approval) is unchanged, so a careless
//                          Vanguard run still loses (cv and cvCuts 0 %);
//   tiltForeignCap 3 -> 4  the concessions of chapters 4 and 5 now count, so a government submissive to Zharan usually
//                          loses, and wins where its money visibly raised living conditions (submission 50 %: the
//                          terms with clinics and schools win, the inherited budgets lose);
//   movementOffset 0 -> 1  the Movement's grievance stopped being a constant 3 (it is the forum's charge sheet now and
//                          sits at 1 or 2 on the measured routes); the machine it keeps without its president makes up
//                          the difference, and the Capital Party family stays at 50 %.
// Rebuilt 2026-12-04 (simulation pass, the vote): the terms that read flags were replaced by terms that read the
// simulation; their constants are TUNING.vote (src/core/tuning.ts) and are spread into this table so the
// calibration can still override them.
export const ELECTION_TUNING = {
  ...TUNING.vote,
  base: 30,
  /** Lara's base relative to the rivals' */
  laraOffset: -9,
  /** each rival's party machine, relative to the shared base (0 = compass fit alone decides) */
  /** (2 until the simulation pass of December 2026: his party's opinion of her now gives him about half a point on
   *  an ordinary term, which this gives back) */
  lucasOffset: 1.5,
  solanoOffset: 0,
  /** points lost per unit of compass penalty (penalty ranges ~3–25); rivals get their own votes in every state */
  align: 1.2,
  /** home base (package VF, R1): points per point of the state's authored starting approval above homeReference */
  home: 0.12,
  homeReference: 45,

  // ---- bucket 1: local record, per state
  /** points per CoL point gained in the state since the start of the term, capped */
  col: 0.6,
  colCap: 6,
  /** points per approval point above the state's starting approval, capped */
  approval: 0.4,
  approvalCap: 6,

  // ---- bucket 2: national record
  /** points per percent of national output growth over the term (voters reward a growing economy), capped */
  economy: 0.3,
  economyCap: 6,
  /** the growth voters take for granted (%, src/game/growth.ts): only growth above it rewards Lara (a shrinking economy tilts to Lucas) */
  economyReference: 6,
  // (the coalition's figures are TUNING.vote; bucket 3, liability, is src/game/integrity.ts and TUNING.integrity)

  /** standing for a party outside the PM base. The Capital Party ticket has no price as such (author, 2026-12-01):
   *  she earned her place on it, and the base she left is counted as a real rival (see "the Movement's candidate") */
  candidacy: { pm: 0, cv: -5, cp: 0 } as Record<string, number>,
  /** on a Capital Party run, how far voters read Lara through the CP's compass (the PM base stays behind) */
  cpBlend: 0.5,
  // ---- the Movement's candidate (the middle slot on a Capital Party run; see thirdCandidate)
  /** the Popular Movement's machine without its president, relative to the shared base */
  movementOffset: 1,
  // (what the Movement's voters hold against her is the Movement's opinion of her: TUNING.vote, movementGrievance())
  /** a CV run: voters read Lara's compass blended with the Vanguard's by this share */
  cvBlend: 0.3,
  /** the CV candidacy penalty shrinks with Lara's national record (CoL gain and approval gain), up to cvReliefCap */
  cvReliefCol: 0.6,
  cvReliefApproval: 0.4,
  cvReliefCap: 6,

  // ---- bucket 5: rivals (the campaign is approval now: a stop is a shock to approval in its state, and it fades)
  /** a campaign promise lands only where the state's living conditions rose by at least this much over the term (R8) */
  promiseCol: 3,
  /** a rival who survives to a runoff against Lara gains this in every state: the votes against the incumbent consolidate (R2) */
  runoffRival: 2,
  /** when Lara is not on the ballot the term's record names her successor: each rival's tilt counts this many times (R5) */
  successorTilt: 2,
  /** the read of the race (electionRead): a state is `close` while her margin over her stronger rival is within this,
   *  about what a campaign can still move */
  readClose: 3,
  /** the read of a second round (`record.runoff_read`): `close` while her share of it is within this of one half */
  runoffReadClose: 0.03,
  /** his party's standing plus the tilt (plus the pulpits) never gives a rival more than this in a state */
  rivalCap: 6,
  /** the term's record tilts which rival gains: a poor economy helps Lucas (Capital Party); poor living conditions or
   *  submission to the great powers help Solano (National Front). Points per unit. tiltCap caps Lucas's tilt and the
   *  living-conditions part of Solano's. */
  tiltEconomy: 1.2,
  tiltArrears: 0.08,
  tiltSocial: 1.5,
  tiltCap: 5,

  // (bucket 4, foreign, is TUNING.vote: foreignCharge())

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

// ---------------------------------------------------------------------------------------- the Movement's candidate
//
// Author's decision, 2026-12-01. When Lara files on the Capital Party ticket, Lucas Belzens is her running mate
// (`running_mate = lucas`) and the Popular Movement runs its own candidate against her: Pelan Avros while he leads
// the bench, otherwise the bench's new leader. The candidate ids do not change: on that route the middle slot
// (`lucas`) IS the Movement's candidate, and everything written for scenes and screens calls that slot `pm`
// (candidateWord): `record.third_candidate`, `record.main_rival*`, `record.states_leader`, `election.leader.*`,
// `runoff_first` / `runoff_second`, `election_winner`, `election.runner_up`. His score (electionBreakdown):
//   - the shared base plus movementOffset, and the fit of the Popular Movement's compass with each state;
//   - nothing from the Capital Party's standing (Lucas is beside her: his party neither helps nor hurts her) and no
//     tilt from a poor economy or arrears (that charge was the Capital Party's, and the Capital Party is on her ticket);
//   - `grievance`: how far the Popular Movement's opinion of her fell since inauguration day (movementGrievance
//     below). The market measures its delegates hold against her, a broken list and the Avros day each lowered that
//     opinion for good where they happened, so the number moves with things the player did and heard about; capped
//     at movementCap and, like every rival's gain, inside rivalCap.
// Lara herself pays no flat penalty for the ticket; she is still read halfway to the Capital Party's compass (cpBlend).
// Leaving the ballot after filing (author's decision D3, review round 2): she decides whether to run BEFORE she
// files, so no scene offers a voluntary withdrawal any more. `withdrawn` is written only when a story event forces
// her name off the ballot while the term goes on (a hearing, a scandal); no scene writes it today, and the early
// endings (resignation, removal) end the term before the count. Where it is written on the Capital Party route, the
// field left behind is Lucas Belzens and Edvar Solano: the ticket is the Capital Party's and Lucas heads it in his own
// name; the Movement, which had filed against HER, withdraws its filing and endorses nobody. That is what
// thirdCandidate returns below (`cp` once she is off the ballot) and what tests/routes/election-rules.test.ts checks.

/** Who holds the middle slot of the field: Lucas Belzens for the Capital Party, or the Movement's candidate (`pm`). */
export function thirdCandidate(state: GameState): 'cp' | 'pm' {
  return state.flags.candidate === 'cp' && !state.flags.withdrawn ? 'pm' : 'cp';
}

/** The word scenes and flags use for a candidate: `lara`, `solano`, and `lucas` or `pm` for the middle slot. */
export function candidateWord(state: GameState, id: Candidate): string {
  if (id === 'lucas' && thirdCandidate(state) === 'pm') return 'pm';
  if (id === 'lucas' && state.flags.rival_dead === 'lucas') return 'vando';
  if (id === 'solano' && state.flags.rival_dead === 'solano') return 'daur';
  return id;
}

/** The slot a flag word names (the inverse of candidateWord). */
export function candidateOf(word: unknown): Candidate | undefined {
  if (word === 'pm' || word === 'vando') return 'lucas';
  if (word === 'daur') return 'solano';
  return CANDIDATES.find(id => id === word);
}

/**
 * What the Movement's voters hold against a president who left: how far the Popular Movement's opinion of her fell
 * since inauguration day (TUNING.vote.movementPerOpinion a point), never below zero, never above movementCap. The
 * forum's charge sheet (term-forum) still reads its lines from the flags the scenes wrote; the count reads the opinion.
 */
export function movementGrievance(state: GameState, t: ElectionTuning = ELECTION_TUNING): number {
  const pm = state.actors.pm;
  if (!pm) return 0;
  return clamp(((pm.opinionStart ?? pm.loyalty) - pm.loyalty) * t.movementPerOpinion, 0, t.movementCap);
}

/** The Movement's candidate is Pelan Avros while he leads the bench (the test the nomination scene uses). */
export function movementCandidate(state: GameState): 'avros' | 'bench_leader' {
  return state.flags.avros_charged || state.flags.avros_outcome === 3 ? 'bench_leader' : 'avros';
}

/** The name the return screen prints for a candidate. */
export function candidateName(state: GameState, id: Candidate): string {
  if (candidateWord(state, id) === 'vando') return 'Vando Trembolo';
  if (candidateWord(state, id) === 'daur') return 'Henrick Daur';
  if (id === 'lara') return 'Lara Vento';
  if (id === 'solano') return 'Edvar Solano';
  if (thirdCandidate(state) === 'cp') return 'Lucas Belzens';
  return movementCandidate(state) === 'avros' ? 'Pelan Avros' : "The Movement's bench leader";
}
/** The five buckets, as they can be left out of a count (tests/routes/election-fairness.test.ts). */
export type Bucket = 'local' | 'national' | 'liability' | 'foreign' | 'rivals';
/** What a measurement can leave out: a whole bucket, or only the cartels' votes (`machine`, the `local` term of
 *  bucket 1) or only the coalition, leaving living conditions, approval and growth in. */
export type Omitted = Bucket | 'machine' | 'coalition';

const num = (v: unknown) => (typeof v === 'number' ? v : 0);
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

/** Where each Great Project stands (the same table as advanceTermRecords in term.ts). */
export const PROJECT_SITES: Record<number, string> = { 1: 'ibira', 2: 'tekoku', 3: 'mognagna', 4: 'tapira', 5: 'ibira', 6: 'ibicui' };

/** The states in which a Great Project is operating. */
export function operatingProjectStates(state: GameState): string[] {
  // every slot counts, the extra order of each round included (review round 2)
  return PROJECT_SLOTS.map(slot => state.flags['project' + slot + '_operating'])
    .map(id => PROJECT_SITES[Number(id)]).filter((site): site is string => !!site);
}

// ---------------------------------------------------------------------------------------- bucket 2: coalition

/**
 * The parties that field nobody against her. The National Front always fields Solano; the Capital Party fields
 * Lucas unless he is her running mate, and then the Popular Movement fields its own candidate. The Movement she
 * was elected with is not a partner: that base is in her standing. A party whose ticket she heads instead (the
 * Vanguard, the Capital Party) is one: it campaigns for her as hard as it thinks well of her.
 */
export function coalitionPartners(state: GameState): string[] {
  const against = ['nf', thirdCandidate(state) === 'pm' ? 'pm' : 'cp'];
  return Object.values(state.actors)
    .filter(actor => actor.kind === 'party' && (actor.seats ?? 0) > 0 && actor.id !== 'pm' && !against.includes(actor.id))
    .map(actor => actor.id);
}

/** What each partner brings: its seats times its opinion of her above zero. A party that thinks ill of her brings
 *  nothing (its voters were never hers). */
export function coalitionSupport(state: GameState): Record<string, number> {
  return Object.fromEntries(coalitionPartners(state).map(id => {
    const party = state.actors[id]!;
    return [id, (party.seats ?? 0) * Math.max(0, party.loyalty)];
  }));
}

/** The coalition term: points for Lara in every state, capped. */
export function coalitionTerm(state: GameState, t: ElectionTuning = ELECTION_TUNING): number {
  const support = Object.values(coalitionSupport(state)).reduce((sum, value) => sum + value, 0);
  return Math.min(t.coalitionCap, support * t.coalitionPerSeatPoint);
}

// ---------------------------------------------------------------------------------------- bucket 4: foreign

export interface ForeignCharge {
  /** points of relation gained with the great powers since inauguration day, beyond the tolerance (summed) */
  closer: number;
  /** points of relation lost with them, beyond the tolerance (summed) */
  further: number;
  /** the part of the charge that comes from the relations, and the part from her identity axis */
  relations: number;
  sovereignty: number;
  /** what Solano gains (negative: she took the charge from him) */
  total: number;
}

/**
 * Solano's charge of submission, read from the simulation (author, 2 December 2026). Every concession to a power
 * raises Kunasai's relation with it in the scene where it is made, and every deference moves her identity axis
 * down; a refusal does the reverse. The charge is how much closer the country stands to each power than on
 * inauguration day, less how much further, plus where her identity axis stands. It enters Solano's score only.
 */
export function foreignCharge(state: GameState, t: ElectionTuning = ELECTION_TUNING): ForeignCharge {
  let closer = 0, further = 0;
  for (const id of t.foreignPowers) {
    const country = state.countries[id];
    if (!country) continue;
    const moved = country.relation - (country.relationStart ?? country.relation);
    closer += Math.max(0, moved - t.foreignTolerance);
    further += Math.max(0, -moved - t.foreignTolerance);
  }
  const relations = Math.min(t.foreignCap, closer * t.foreignPerRelation) - Math.min(t.foreignDefianceCap, further * t.foreignPerRelation);
  const sovereignty = clamp(-(state.compass.IDEN ?? 0) * t.foreignPerIden, -t.foreignIdenCap, t.foreignIdenCap);
  return { closer, further, relations, sovereignty, total: clamp(relations + sovereignty, -t.foreignDefianceCap, t.foreignCap) };
}

/**
 * Degrees of submission by power, signed, counted from what the scenes recorded: deference and concessions count up,
 * open defiance counts down. The vote no longer reads this table (foreignCharge does that from the relations and her
 * compass). It remains what the scenes and the record's words read: the epilogue's `record.abroad` and whether the
 * country is called dependent (src/game/record.ts).
 */
export function submissionParts(state: GameState): { federation: number; zharan: number } {
  const f = state.flags;
  const federation = [
    f.pryce_tone === 1 ? 1 : f.pryce_tone === 2 ? -1 : 0,          // deference to the Federation's ambassador (3.1)
    f.fund_tone === 1 ? 1 : f.fund_tone === 2 ? -1 : 0,            // accepting the Fund's plan as offered
    f.fiscal_bank_instruction === 'signed_deferral' || f.fund_deferral_turn ? 1 : 0,
    f.fund_privatisation ? 1 : 0,                                   // the Fund's sale list accepted (5.1)
    f.pryce_position === 'concede' ? 1 : f.pryce_position === 'refuse' ? -1 : 0, // Pryce's one position (4.2)
    f.export_agreement === 'concession' || f.ore_offtake === 'concession' ? 2 : 0, // the ore's first refusal, on their terms
    f['security_coop.federation'] === 'full' ? 1 : 0,               // the joint post and extradition
    f.tech_partner === 'federation' ? 1 : 0,
    f.debt_creditor === 'federation' ? 1 + (f.creditor_answer === 'granted' ? 1 : 0) : 0, // the creditor, and what it was granted at 7.1
  ];
  const zharan = [
    f.zharan_financing ? 1 : 0,                                     // a memorandum on Zharani terms
    f.zharan_in_ibira ? 2 : 0,                                      // a Zharani partner in the state mining company
    f.rail_equipment_loan_drawn ? 2 : 0,                            // the Zharani equipment loan, named supplier
    f.rail_export_order === 'reserved' ? 2 + (f.rail_export_review === 'retained' ? 1 : 0) : 0,
    f.zharan_port === 'lease' ? 2 : f.zharan_port === 'refused' ? -1 : 0, // thirty years and a terminal; the berth counts 0
    f['security_coop.zharan'] === 'full' ? 1 : 0,
    f.tech_partner === 'zharan' ? 1 : 0,
    f.zharan_trade === 'mognagna' ? 1 : 0,                          // the harvest sold on Zharan's order (B43)
    f.debt_creditor === 'zharan' ? 1 + (f.creditor_answer === 'granted' ? 1 : 0) : 0,
  ];
  const sum = (degrees: number[]) => degrees.reduce((total, d) => total + d, 0);
  return { federation: sum(federation), zharan: sum(zharan) };
}

/** Degrees of submission, as the scenes recorded them: one sum, never below zero, each power floored by itself.
 *  For the record's words only (see submissionParts). */
export function submission(state: GameState): number {
  const { federation, zharan } = submissionParts(state);
  return Math.max(0, federation) + Math.max(0, zharan);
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
  return { gdpPct: (output / output0 - 1) * 100, arrears: num(f.arrears), col };
}

export interface RivalTilt {
  lucas: number;
  solano: number;
  /** the parts, after their caps: a shrinking economy and arrears for Lucas; falling living conditions and the charge
   *  of submission (foreignCharge: negative when she took it from him) for Solano */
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
  const foreign = foreignCharge(state, t).total;
  return { lucas, solano: social + foreign, parts: { economy: economyRaw * share, arrears: arrearsRaw * share, social, foreign } };
}

// ---------------------------------------------------------------------------------------- bucket 1: where the cartels rule

/**
 * Bucket 1, the `local` term. It used to hold the arcs' regional outcomes as flat points (an operating project, the
 * files, a dismantled organisation, a survived crisis). Each of those now moves the state itself where it happens
 * (infrastructure, health and household income when a project opens; approval and order when the registers are
 * opened or an organisation falls), so living conditions and approval carry them and nothing is counted twice.
 * What is left is the one thing the state's own figures do not show: where the cartels rule, they deliver votes to
 * a government they are content with. It reads the cartels' opinion of the government and their capacity.
 */
export function machineTerm(state: GameState, regionId: string, t: ElectionTuning = ELECTION_TUNING): number {
  const cartels = state.actors.cartels;
  if (!cartels || !t.machineStates.includes(regionId)) return 0;
  return clamp(Math.max(0, cartels.loyalty) * (cartels.capacity / 100) * t.machinePerOpinion, 0, t.machineCap);
}

/** A rival's party, against inauguration day: its capacity to act, and how its opinion of her moved (points for him). */
export function partyStanding(state: GameState, partyId: string, t: ElectionTuning = ELECTION_TUNING): { capacity: number; opinion: number } {
  const party = state.actors[partyId];
  if (!party) return { capacity: 0, opinion: 0 };
  return {
    capacity: clamp((party.capacity - (party.capacityStart ?? party.capacity)) * t.rivalPerCapacity, t.rivalCapacityMin, t.rivalCapacityMax),
    opinion: clamp(((party.opinionStart ?? party.loyalty) - party.loyalty) * t.rivalPerOpinion, -t.rivalOpinionCap, t.rivalOpinionCap),
  };
}

// ---------------------------------------------------------------------------------------- the breakdown

export interface RegionScores { lara: number; lucas: number; solano: number }

/** Every term of the three scores in one state. Lara's terms are grouped by bucket; `standing` is the structure of
 *  the race (shared base, compass fit, the party she stands for), which no bucket holds. */
export interface StateBreakdown {
  region: string;
  lara: {
    /** `fit` is her own compass against the state's; `ticket` is what standing for another party's programme changes
     *  in that fit (the blend on a Capital Party or Vanguard run; 0 on the Movement's ticket) */
    standing: { base: number; fit: number; ticket: number; candidacy: number; home: number };
    /** `local` is the cartels' votes (machineTerm) */
    local: { col: number; approval: number; local: number };
    national: { growth: number; coalition: number };
    liability: { scandal: number };
  };
  /** the middle slot: Lucas Belzens, or on a Capital Party run the Movement's candidate (then `grievance` is his only
   *  gain). `capacity` and `opinion` are his party's standing against inauguration day (partyStanding) */
  lucas: { base: number; fit: number; capacity: number; opinion: number; economy: number; arrears: number; grievance: number };
  solano: { base: number; fit: number; capacity: number; opinion: number; social: number; foreign: number; faith: number };
}

const sumOf = (terms: Record<string, number>) => Object.values(terms).reduce((total, value) => total + value, 0);

/** The change in a state's living conditions since the start of the term. */
export function colGain(state: GameState, region: Region): number {
  return region.col - num(state.flags['baseline.col.' + region.id] ?? region.col);
}

/** The living-conditions term. */
function livingConditionsTerm(state: GameState, region: Region, t: ElectionTuning): number {
  return clamp(colGain(state, region) * t.col, -t.colCap, t.colCap);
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
  // the PM (author, 2026-11-29), so she is judged halfway to the CP compass; the base she lost is the Movement's
  // candidate, a real rival in the middle slot (author, 2026-12-01), and the ticket itself costs nothing.
  const movement = thirdCandidate(state) === 'pm';
  const laraCompass = runsCv && state.actors.cv?.compass ? blend(state.compass, state.actors.cv.compass, t.cvBlend)
    : runsCp && state.actors.cp?.compass ? blend(state.compass, state.actors.cp.compass, t.cpBlend) : state.compass;
  const approvalGain = region.approval - num(f['baseline.approval.' + region.id] ?? region.approval);
  const record = termRecord(state);
  const cvRelief = runsCv ? clamp(Math.max(0, record.col) * t.cvReliefCol + Math.max(0, nationalApprovalGain(state)) * t.cvReliefApproval, 0, t.cvReliefCap) : 0;
  const tilt = rivalTilt(state, t);
  const capital = partyStanding(state, 'cp', t), front = partyStanding(state, 'nf', t);
  const faith = state.actors.fff;
  // An endorsement lent to Lara cannot be used by Solano at the same time.
  // A cabinet betrayal releases it. The size of the effect still depends
  // entirely on the party's standing in the two southern states.
  const pledged = f.fff_endorsement_announced && f.fff_endorses !== 'solano' && !f['cabinet_betrayed.fff'];
  return {
    region: region.id,
    lara: {
      standing: {
        base: t.base + t.laraOffset,
        fit: fit(state.compass),
        ticket: fit(laraCompass) - fit(state.compass),
        candidacy: (t.candidacy[String(f.candidate ?? 'pm')] ?? 0) + cvRelief,
        // where she started: the states that were hers on inauguration day are still her base
        home: t.home * (num(f['baseline.approval.' + region.id] ?? t.homeReference) - t.homeReference),
      },
      local: {
        col: livingConditionsTerm(state, region, t),
        approval: clamp(approvalGain * t.approval, -t.approvalCap, t.approvalCap),
        local: machineTerm(state, region.id, t),
      },
      national: {
        // reward only: a shrinking economy already tilts votes to Lucas (rivalTilt), so it is not counted twice
        growth: clamp((record.gdpPct - t.economyReference) * t.economy, 0, t.economyCap),
        coalition: coalitionTerm(state, t),
      },
      liability: { scandal: -scandal(state) },
    },
    lucas: movement ? {
      // the Movement's candidate (see the comment block at thirdCandidate)
      base: t.base + t.movementOffset,
      fit: fit(state.actors.pm?.compass),
      capacity: 0,
      opinion: 0,
      economy: 0,
      arrears: 0,
      grievance: movementGrievance(state, t),
    } : {
      base: t.base + t.lucasOffset,
      fit: fit(state.actors.cp?.compass),
      // the Capital Party's own standing: a charge she handed it, a wing that left it, how it regards her
      capacity: capital.capacity,
      opinion: capital.opinion,
      economy: tilt.parts.economy,
      arrears: tilt.parts.arrears,
      grievance: 0,
    },
    solano: {
      base: t.base + t.solanoOffset,
      fit: fit(state.actors.nf?.compass),
      capacity: front.capacity,
      opinion: front.opinion,
      social: tilt.parts.social,
      foreign: tilt.parts.foreign,
      // the Faith and Family Front's pulpits speak for him where its churches are strong, by how ill it thinks of her
      faith: faith && !pledged && t.faithStates.includes(region.id) ? clamp(-faith.loyalty * t.faithPerOpinion, 0, t.faithCap) : 0,
    },
  };
}

/** The three scores from a breakdown, with whole buckets optionally left out (for measurement only). */
export function scoresOf(b: StateBreakdown, t: ElectionTuning = ELECTION_TUNING, omit: readonly Omitted[] = []): RegionScores {
  const on = (bucket: Omitted) => (omit.includes(bucket) ? 0 : 1);
  const lara = sumOf(b.lara.standing)
    + on('local') * (b.lara.local.col + b.lara.local.approval + on('machine') * b.lara.local.local)
    + on('national') * (b.lara.national.growth + on('coalition') * b.lara.national.coalition)
    + on('liability') * sumOf(b.lara.liability);
  // his party's standing plus the tilt is capped per rival
  const lucas = b.lucas.base + b.lucas.fit + Math.min(t.rivalCap, on('rivals') * (b.lucas.capacity + b.lucas.opinion + b.lucas.economy + b.lucas.arrears + b.lucas.grievance));
  const solano = b.solano.base + b.solano.fit
    + Math.min(t.rivalCap, on('rivals') * (b.solano.capacity + b.solano.opinion + b.solano.social + b.solano.faith) + on('foreign') * b.solano.foreign);
  return { lara, lucas, solano };
}

export function regionScores(state: GameState, region: Region, t: ElectionTuning = ELECTION_TUNING, omit: readonly Omitted[] = []): RegionScores {
  return scoresOf(electionBreakdown(state, region, t), t, omit);
}

// ---------------------------------------------------------------------------------------- the count

export interface CountOptions {
  t?: ElectionTuning;
  /** buckets or capped terms left out of every score (measurement only) */
  omit?: readonly Omitted[];
  /** this count is the second round */
  runoff?: boolean;
  /** decideElection only: between the rounds Lara stands on the programme (term-runoff): approval in the two
   *  states where the first round was closest takes the statement's shock (TUNING.campaign.statement) */
  statement?: boolean;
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

/** The candidates on the first ballot: without Lara when she is not standing. When she stands for the Capital Party
 *  the field is still three: the middle slot is the Movement's candidate (thirdCandidate). */
export function electionField(state: GameState): Candidate[] {
  const standing = Boolean(state.flags.candidate) && !state.flags.withdrawn;
  return standing ? [...CANDIDATES] : ['lucas', 'solano'];
}

// A party keeps its ballot position. Transfer of support varies by state and by
// the coalition the former candidate left. The original count stays intact if
// the replacement was chosen between rounds.
export function successionShift(state: GameState, region: Region, runoff: boolean): number {
  const f = state.flags;
  if (!f.rival_dead || (f.rival_round === 'second' && !runoff)) return 0;
  const repudiation = f.succession_response === 'defy' ? 2 : 0;
  if (f.rival_dead === 'lucas') {
    // Trembolo has the growers but loses some of Belzens's city vote.
    const land = f.farm_title === 'transfer' && f.farm_registered;
    const base = region.id === 'tapira' ? (land ? 5 : 3) : region.id === 'ibicui' ? -4 : -1;
    // Trembolo campaigns on the accounts of firms the Treasury owes money to.
    // In a recession the alternative economic programme travels beyond Tapira.
    const contraction = f['record.economy_outcome'] === 'contraction' ? 1.5 : 0;
    return base + contraction + (f['cabinet_betrayed.cp'] || f.lucas_breach ? 2 : 0) + repudiation;
  }
  // Daur founded the Front. A regional platform gives him a base at home
  // but costs him the voters Solano brought in elsewhere.
  const home = region.id === 'tekoku';
  const national = f.nf_line === 'powers' && f.nf_channel !== 'tekoku';
  // Pastors who personally endorsed Solano do not all follow his party west.
  const pulpit = f.fff_endorses === 'solano' && ELECTION_TUNING.faithStates.includes(region.id);
  const base = home ? (f.nf_line === 'south' ? 5 : 3) : national ? 0.5 : pulpit ? -1 : -2.5;
  return base + (f['cabinet_betrayed.nf'] || f.solano_breach ? 2 : 0) + repudiation;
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
  const lost = state.flags.rival_dead;
  if ((lost === 'solano' || (lost === 'lucas' && thirdCandidate(state) !== 'pm')) &&
      field.includes(lost) && !opts.omit?.includes('rivals')) {
    scores[lost] += successionShift(state, region, !!opts.runoff);
  }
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

/** Approval "stand on the programme" adds between the rounds, in each of the two closest states. */
export const RUNOFF_STATEMENT = TUNING.campaign.statement;

/** The two states where Lara's margin over her stronger rival in this field is smallest. */
export function closestStates(state: GameState, field: readonly Candidate[], opts: CountOptions = {}): string[] {
  if (!field.includes('lara')) return [];
  const rivals = field.filter(id => id !== 'lara');
  return domesticRegions(state)
    .map(region => { const scores = fieldScores(state, region, field, opts); return { id: region.id, margin: Math.abs(scores.lara - Math.max(...rivals.map(id => scores[id]))) }; })
    .sort((a, b) => a.margin - b.margin).slice(0, 2).map(row => row.id);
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
  let between = state;
  if (opts.statement && qualifiers.includes('lara') && !state.flags.campaign_stopped) {
    const regions = { ...state.regions };
    for (const id of closestStates(state, field, opts)) if (regions[id]) regions[id] = { ...regions[id]!, approval: Math.min(100, regions[id]!.approval + RUNOFF_STATEMENT) };
    between = { ...state, regions };
  }
  const second = countVotes(between, qualifiers, { ...opts, runoff: true });
  return { field, first, runoff: true, qualifiers, second, winner: second.order[0]!, laraShare: share(second, qualifiers) };
}

// ---------------------------------------------------------------------------------------- the read and the reasons

const rivalsOf = (field: readonly Candidate[]) => field.filter((id): id is 'lucas' | 'solano' => id !== 'lara');

/** Lara's margin over her stronger rival in one state, and who that rival is. */
function stateMargin(scores: RegionScores, field: readonly Candidate[]): { rival: 'lucas' | 'solano'; margin: number } {
  const rival = rivalsOf(field).sort((a, b) => scores[b] - scores[a])[0] ?? 'solano';
  return { rival, margin: scores.lara - scores[rival] };
}

/** The charge each rival brings to the forum when no scene recorded one: the larger part of his tilt (review, section 2). */
function derivedCharge(state: GameState, rival: 'lucas' | 'solano', t: ElectionTuning): string {
  const { parts } = rivalTilt(state, t);
  const record = termRecord(state);
  if (rival === 'lucas') {
    if (parts.arrears > 0 && parts.arrears >= parts.economy) return 'arrears';
    if (parts.economy > 0 || record.gdpPct < t.economyReference) return 'growth';
    return state.flags.tax_reformed === 1 ? 'taxes' : 'none';
  }
  if (parts.foreign > 0 && parts.foreign >= parts.social) return 'sovereignty';
  if (parts.social > 0 || domesticRegions(state).some(region => colGain(state, region) < 0)) return 'neglect';
  return 'tekoku';
}

/** Whether the record contradicts a rival's charge: only then can Lara "correct the factual error" at the forum. */
function chargeContradicted(state: GameState, charge: string, t: ElectionTuning): boolean {
  const f = state.flags;
  const record = termRecord(state);
  const tekoku = state.regions.tekoku;
  switch (charge) {
    // Lucas
    case 'taxes': return f['constitution.finance'] === 'retention' || f.tax_reformed === 2;
    case 'seats': return f['constitution.representation'] === 'output' || f['constitution.representation'] === 'population';
    case 'count': return !f.pec_electoral_effective;
    case 'arrears': return record.arrears <= 0;
    case 'growth': return record.gdpPct >= t.economyReference;
    case 'port_case': return exposure(state) === 0;
    // Solano
    case 'sovereignty': return foreignCharge(state, t).total <= 0;
    case 'neglect': return record.col >= 0 && domesticRegions(state).every(region => colGain(state, region) >= 0);
    case 'tekoku': return !!tekoku && !f.tekoku_external_jurisdiction && colGain(state, tekoku) >= t.promiseCol;
    default: return false;
  }
}

/**
 * The read of the race, in words only (election dossier 7.2 items 1 and 2). ONE function serves Livia at the second
 * reading (5.2) and at 8.1, the campaign office at 8.2 and the epilogue of an early ending, so they never disagree.
 * It assumes Lara stands (for the Popular Movement until she has filed for another party) and writes:
 *   record.read.<region>        ahead / close / behind: her margin over her stronger rival there, against readClose
 *   record.third_candidate      cp (Lucas Belzens) / pm (the Movement's candidate, on a Capital Party run)
 *   record.main_rival.<region>  lucas / solano, or pm for the Movement's candidate (candidateWord)
 *   record.main_rival           the rival ahead of the other nationally
 *   record.closest.<region>     true in the two states where the margin is smallest (where a visit can count)
 *   record.first_round_risk     true when she is third in the three-way count
 *   record.states_leader        who would carry most states today (lara / lucas or pm / solano / none), for one vote per state
 *   record.runoff_read          safe / close / at_risk: her standing in the second round today's count would need
 *   record.runoff_rival         whom she would meet in it (candidateWord); both absent when no second round is in sight
 *   record.col.<region>         rose / flat / fell (campaignRecord)
 *   rival.<id>.charge           only when no scene wrote one; record.charge_wrong.<id> when the record contradicts it
 */
export function electionRead(state: GameState, t: ElectionTuning = ELECTION_TUNING): void {
  const f = state.flags;
  const field: Candidate[] = [...CANDIDATES];
  const movement = thirdCandidate(state) === 'pm';
  f['record.third_candidate'] = thirdCandidate(state);
  const regions = domesticRegions(state);
  const margins = regions.map(region => ({ id: region.id, ...stateMargin(regionScores(state, region, t), field) }));
  for (const { id, rival, margin } of margins) {
    f['record.read.' + id] = margin > t.readClose ? 'ahead' : margin < -t.readClose ? 'behind' : 'close';
    f['record.main_rival.' + id] = candidateWord(state, rival);
  }
  const closest = [...margins].sort((a, b) => Math.abs(a.margin) - Math.abs(b.margin)).slice(0, 2).map(m => m.id);
  for (const region of Object.values(state.regions)) {
    if (closest.includes(region.id)) f['record.closest.' + region.id] = true;
    else delete f['record.closest.' + region.id];
    // a state that left the country is no longer read
    if (!regions.includes(region)) for (const key of ['read', 'main_rival', 'col']) delete f['record.' + key + '.' + region.id];
  }
  const count = countVotes({ ...state, flags: { ...f, pec_electoral_effective: false } }, field, { t });
  f['record.main_rival'] = candidateWord(state, rivalsOf(field).sort((a, b) => count.votes[b] - count.votes[a])[0] ?? 'solano');
  if (field.length === 3 && count.order[2] === 'lara') f['record.first_round_risk'] = true;
  else delete f['record.first_round_risk'];
  const carried: Record<Candidate, number> = { lara: 0, lucas: 0, solano: 0 };
  for (const leader of Object.values(count.leaders)) carried[leader] += 1;
  const ahead = field.find(id => carried[id] > regions.length / 2);
  f['record.states_leader'] = ahead ? candidateWord(state, ahead) : 'none';
  // the second round, read before it happens (review round 2, T28): when today's count would need one and she is in
  // it, how she stands once the other rival's voters consolidate (runoffRival), and against whom
  const today = countVotes(state, field, { t });
  delete f['record.runoff_read'];
  delete f['record.runoff_rival'];
  if (needsRunoff(field, today) && today.order.slice(0, 2).includes('lara')) {
    const pair = today.order.slice(0, 2);
    const second = countVotes(state, pair, { t, runoff: true });
    const share = second.totals.lara / ((second.totals[pair[0]!] + second.totals[pair[1]!]) || 1);
    f['record.runoff_read'] = share >= 0.5 + t.runoffReadClose ? 'safe' : share < 0.5 - t.runoffReadClose ? 'at_risk' : 'close';
    f['record.runoff_rival'] = candidateWord(state, pair.find(id => id !== 'lara') ?? 'solano');
  }
  campaignRecord(state, t);
  if (state.chapter >= 8) {
    for (const rival of ['lucas', 'solano'] as const) {
      // Lucas brings no charge from her own ticket; the Movement's candidate answers for flags the scenes read directly
      if (rival === 'lucas' && movement) { delete f['record.charge_wrong.lucas']; continue; }
      f['rival.' + rival + '.charge'] ??= derivedCharge(state, rival, t);
      const wrong = chargeContradicted(state, String(f['rival.' + rival + '.charge']), t);
      if (wrong) f['record.charge_wrong.' + rival] = true;
      else delete f['record.charge_wrong.' + rival];
    }
  }
}

/** The largest single term in Lara's margin over one rival in one state: the largest gain where she leads, the
 *  largest loss where she trails (election dossier 7.2 item 6). The shared base is not a reason. */
export function stateReason(b: StateBreakdown, rival: 'lucas' | 'solano', leads: boolean, runoffRival = 0): string {
  const other = b[rival];
  const terms: Record<string, number> = {
    fit: b.lara.standing.fit - other.fit,
    // the party she stands for: what its programme changes in the fit, and the standing of that ticket
    ticket: b.lara.standing.ticket + b.lara.standing.candidacy,
    home: b.lara.standing.home,
    col: b.lara.local.col,
    approval: b.lara.local.approval,
    local: b.lara.local.local,
    growth: b.lara.national.growth,
    coalition: b.lara.national.coalition,
    scandal: b.lara.liability.scandal,
    rival: -(other.capacity + other.opinion + (rival === 'lucas' ? b.lucas.economy + b.lucas.arrears : b.solano.social + b.solano.faith) + runoffRival),
    // what the Movement's voters hold against a president who left (the middle slot on a Capital Party run)
    movement: rival === 'lucas' ? -b.lucas.grievance : 0,
    foreign: rival === 'solano' ? -b.solano.foreign : 0,
  };
  const ranked = Object.entries(terms).sort((x, y) => (leads ? y[1] - x[1] : x[1] - y[1]));
  const [name, value] = ranked[0]!;
  return (leads ? value > 0 : value < 0) ? name : 'fit';
}

/**
 * Why each state voted as it did, for the runoff scene, the return screen and the epilogue. Written from one count:
 *   election.leader.<region>    who carried the state in that count (candidateWord: pm for the Movement's candidate)
 *   election.reason.<region>    the largest term in Lara's margin there (stateReason); only when she was in the count
 *   election.closest.<region>   true in the two states where her margin was smallest
 *   election.decisive.<region>  true in up to three states that weighed most in the result (population x margin of the vote)
 */
export function writeElectionReasons(state: GameState, field: readonly Candidate[], tally: Tally, opts: CountOptions = {}): void {
  const f = state.flags;
  const t = opts.t ?? ELECTION_TUNING;
  const rows: { id: string; margin: number; weight: number }[] = [];
  for (const region of Object.values(state.regions)) for (const key of ['leader', 'reason', 'closest', 'decisive']) delete f['election.' + key + '.' + region.id];
  for (const region of domesticRegions(state)) {
    const scores = fieldScores(state, region, field, opts);
    f['election.leader.' + region.id] = candidateWord(state, tally.leaders[region.id]!);
    const cubes = field.reduce((sum, id) => sum + Math.max(1, scores[id]) ** 3, 0);
    // Preserve the actual count for the return, including when it is reopened after a save.
    for (const id of CANDIDATES) {
      const key = `election.share.${region.id}.${id}`;
      if (field.includes(id)) f[key] = Math.max(1, scores[id]) ** 3 / cubes;
      else delete f[key];
    }
    const shares = [...field].map(id => Math.max(1, scores[id]) ** 3 / cubes).sort((a, b) => b - a);
    const weight = region.population * (shares[0]! - (shares[1] ?? 0));
    if (!field.includes('lara')) { rows.push({ id: region.id, margin: Infinity, weight }); continue; }
    const { rival, margin } = stateMargin(scores, field);
    f['election.reason.' + region.id] = stateReason(electionBreakdown(state, region, t), rival, margin >= 0, opts.runoff ? t.runoffRival : 0);
    rows.push({ id: region.id, margin, weight });
  }
  for (const id of closestStates(state, field, opts)) f['election.closest.' + id] = true;
  for (const row of [...rows].sort((a, b) => b.weight - a.weight).slice(0, 3)) f['election.decisive.' + row.id] = true;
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
