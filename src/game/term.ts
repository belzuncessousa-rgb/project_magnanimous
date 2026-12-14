import { contestedReturn, preparePresidency } from './presidency';
import { CANDIDATES, ELECTION_TUNING, RUNOFF_STATEMENT, candidateOf, candidateWord, countVotes, electionField, needsRunoff, thirdCandidate, writeElectionReasons, type Candidate, type Tally } from './election';
import { arrears, availableFC, chargeObligation } from '../core/arrears';
import type { ContentBundle, Ministry, Tier } from '../content/schema';
import { alignmentPenalty } from '../core/alignment';
import { EXTRA_SLOTS, PROJECT_SLOTS, projectFactor, serviceAccessLevel, slotRound } from '../core/control';
import { applyEffects, applyEffect } from '../core/effects';
import { domesticRegions } from '../core/query';
import { TUNING } from '../core/tuning';
import { scheduledDebtPrincipal } from '../core/turn';
import type { GameState } from '../core/types';
import type { Choice, Scene } from '../scene/types';
import { budgetCostPerTurn, currentBudget, type BudgetChoice } from './politics';
import { FUND_REFUSAL_TEXT, fundConditionsBlock } from './fund';
import { hold, holdOpinion } from './standing';
import { HUB, hubDelivery, writeHubFlags } from './hub';

export function budgetSettlement(yes: number): 'reduced' | 'flat' | 'growth' | 'large' {
  // graded stances (politics.ts VOTE.yesShare) count part of every bench, so the names sit apart from a bare majority.
  // They are what characters say; the money follows the margin (ceilingAmount).
  const votes = TUNING.budget.ceilingVotes;
  if (yes < votes.flat) return 'reduced';
  if (yes < votes.growth) return 'flat';
  return yes < votes.large ? 'growth' : 'large';
}

/** The ceiling the Senate votes, per turn against the inherited totals: read from TUNING.budget.ceilingScale by the
 *  yes votes, linear between rows, flat beyond the ends, rounded to TUNING.budget.ceilingRounding. */
export function ceilingAmount(yes: number): number {
  const rows = TUNING.budget.ceilingScale, step = TUNING.budget.ceilingRounding;
  let amount = rows[rows.length - 1]![1];
  if (yes <= rows[0]![0]) amount = rows[0]![1];
  else for (let i = 1; i < rows.length; i++) {
    const [x0, y0] = rows[i - 1]!, [x1, y1] = rows[i]!;
    if (yes <= x1) { amount = y0 + (y1 - y0) * (yes - x0) / (x1 - x0); break; }
  }
  return Math.round(amount / step) * step + 0;
}

/** The Senate has voted the ceiling: the name for the scenes (`budget_outcome`) and the amount (`budget_ceiling`). */
export function recordCeiling(state: GameState, yes: number): void {
  state.flags.budget_outcome = budgetSettlement(yes);
  state.flags.budget_ceiling = ceilingAmount(yes);
}

export function inheritedBudget(content: ContentBundle): Record<string, BudgetChoice> {
  return Object.fromEntries(content.ministries.map(m => [m.id, { tier: m.tiers.low ? 'low' : 'cut' }]));
}

/** What the vote added to (or took from) the inherited totals, per turn: the recorded amount, or the typical amount of
 *  the named outcome where only the name is known. */
export function ceilingDelta(state: GameState): number {
  const amount = state.flags.budget_ceiling;
  return typeof amount === 'number' ? amount : TUNING.budget.ceiling[String(state.flags.budget_outcome)] ?? 0;
}

export function ministryCeiling(state: GameState, content: ContentBundle): number {
  const baseline = budgetCostPerTurn(content.ministries, inheritedBudget(content));
  return Math.max(0, baseline + ceilingDelta(state) + Number(state.flags.budget_credit ?? 0));
}

/** Turns still to be charged, the current one included: an addition signed now is paid at the end of this turn and of every later one. */
export function termTurnsLeft(state: GameState, content: ContentBundle): number {
  return Math.max(1, content.chapters.reduce((sum, chapter) => sum + chapter.turns.length, 0) - state.turnIndex + 1);
}

/** One Planning step (inherited to the next tier), the smallest raise the paydown debit always leaves open. */
export function planningStep(content: ContentBundle): number {
  const planning = content.ministries.find(m => m.id === 'planning');
  return Math.max(0, (planning?.tiers.regular?.fc ?? 0) - (planning?.tiers.low?.fc ?? 0));
}

/** Which green case is open: the first signature (2.3, or 3.1 after a deferral), the mid-term window (5.1) or the final one (6.2). */
export function allocationWindow(state: GameState, final: boolean): 'first' | 'mid' | 'final' {
  return !final ? 'first' : state.chapter < 6 ? 'mid' : 'final';
}

export interface AllocationRoom {
  /** the highest department total per turn a signature is accepted for */
  room: number;
  /** the total in force (inherited before the first signature); a window never signs below it */
  signed: number;
  /** what sets the room: the Senate's authority, or (at the windows) the cash on hand when that is lower */
  limit: 'ceiling' | 'cash';
  /** per turn, taken off a window's room while principal is being paid (already inside `room`) */
  paydownDebit: number;
}

/** The Senate's authority at a green case: the ceiling (inherited totals, the vote's outcome, borrowing and tax credit),
 *  plus a headroom at the 5.1 and 6.2 windows. The headroom adds up (budget review, round 2, M26; the author's rule
 *  "we shouldn't stop players from playing"): one step at 5.1 and two at 6.2, so on an unchanged ceiling the two reviews
 *  together can add 10.0 a turn and a balance kept at 5.1 is spendable at 6.2. Cash still limits the room (allocationRoom).
 *  Not re-measured: the economy-shape lines are for the balance pass. */
export function senateAuthority(state: GameState, content: ContentBundle, final: boolean): number {
  const windows = !final ? 0 : allocationWindow(state, true) === 'final' ? 2 : 1;
  return ministryCeiling(state, content) + windows * TUNING.budget.windowHeadroom;
}

/**
 * The one rule for the green case, read by the screen (src/ui/term-budget.ts) and by commitMinistryTotals, so the
 * screen never shows room the signature refuses.
 * - First signature: the Senate ceiling (inherited totals, the vote's outcome, borrowing credit). Cash is not checked.
 * - Windows (5.1 and 6.2), budget dossier R5: the lower of
 *     cash:      the signed total plus what the cash on hand, after arrears, pays for every remaining turn, and
 *     authority: the same ceiling plus 5.0 at a window, with the credit borrowing and the tax reform wrote.
 *   Paying principal takes half the per-turn principal off that room, but never below the signed total plus one
 *   Planning step (or the room itself, when that is lower). Signing what is already in force is always accepted.
 */
export function allocationRoom(state: GameState, content: ContentBundle, final: boolean): AllocationRoom {
  const signed = Number(state.flags.budget_signed_total ?? budgetCostPerTurn(content.ministries, inheritedBudget(content), state));
  const authority = senateAuthority(state, content, final);
  if (!final) return { room: authority, signed, limit: 'ceiling', paydownDebit: 0 };
  const cash = signed + Math.max(0, availableFC(state)) / termTurnsLeft(state, content);
  const gross = Math.max(signed, Math.min(cash, authority));
  const debit = scheduledDebtPrincipal(state) * TUNING.budget.paydownDebitShare;
  const room = Math.max(signed, Math.min(gross, signed + planningStep(content)), gross - debit);
  return { room, signed, limit: cash <= authority ? 'cash' : 'ceiling', paydownDebit: gross - room };
}

export type AllocationRefusal = 'tier' | 'lowered' | 'ceiling' | 'cash' | 'fund';

/** Why the engine would refuse these totals, or null when the signature is accepted. */
export function allocationRefusal(state: GameState, content: ContentBundle, choices: Record<string, BudgetChoice | undefined>, final: boolean): AllocationRefusal | null {
  for (const ministry of content.ministries) {
    const tier = choices[ministry.id]?.tier;
    if (!tier || !ministry.tiers[tier]) return 'tier';
    const old = state.flags['budget.' + ministry.id];
    if (final && typeof old === 'string' && (ministry.tiers[tier]?.fc ?? 0) < (ministry.tiers[old as BudgetChoice['tier']]?.fc ?? 0)) return 'lowered';
  }
  // the Fund's conditions: no department is raised to an expanded total at a window while its loan runs (fund.ts)
  if (final && fundConditionsBlock(state, choices)) return 'fund';
  const { room, limit } = allocationRoom(state, content, final);
  // what the Treasury pays for these totals: the same tier costs it less where users pay for the service
  return budgetCostPerTurn(content.ministries, choices, state) > room + 1e-9 ? limit : null;
}

/** The refusal in the words the green case prints on its summary line (money only, no other numbers). */
export function allocationRefusalText(reason: AllocationRefusal, state: GameState, content: ContentBundle, final: boolean): string {
  if (reason === 'tier') return 'A department has no total on its page';
  if (reason === 'lowered') return 'A signed department total cannot be lowered';
  if (reason === 'fund') return FUND_REFUSAL_TEXT;
  const paying = allocationRoom(state, content, final).paydownDebit > 0;
  if (reason === 'ceiling') return paying ? 'Above the ceiling the Senate voted, with the principal payments set aside' : 'Above the ceiling the Senate voted';
  return paying ? 'The balance cannot pay this every remaining turn beside the principal payments'
    : arrears(state) > 0 ? 'The balance cannot pay this every remaining turn after the overdue payments'
    : 'The balance cannot pay this every remaining turn';
}

export function commitMinistryTotals(state: GameState, content: ContentBundle, choices: Record<string, BudgetChoice>, final = false): boolean {
  if (allocationRefusal(state, content, choices, final)) return false;
  const window = allocationWindow(state, final);
  for (const ministry of content.ministries) {
    const tier = choices[ministry.id]!.tier;
    state.flags['budget.' + ministry.id] = tier;
    // programmes never lapse: the room is never set below what is already running
    state.flags['mandate_room.' + ministry.id] = Math.max(mandateRoom(ministry, tier), runningProgrammes(state, ministry));
  }
  state.flags.budget_signed_total = budgetCostPerTurn(content.ministries, choices, state);
  state.flags[window === 'first' ? 'first_budget_signed' : window === 'mid' ? 'midterm_budget_signed' : 'second_budget_signed'] = true;
  refreshMandateRoom(state, content);
  // a signature that leaves a minister with room brings that minister back for instructions, also when the same
  // meeting was already held under an earlier signature (2.3 then 3.1 after a deferral; 5.1 then 6.2)
  for (const ministry of content.ministries) {
    if (!state.flags['mandate_open.' + ministry.id]) continue;
    const meeting = 'term-mandate-' + ministry.id + (window === 'first' ? '' : '-late');
    state.completedScenes = state.completedScenes.filter(id => id !== meeting);
  }
  return true;
}

/**
 * Programmes a department total pays for (budget dossier R1, canon "Two budget allocations"): a reduced total none;
 * the inherited total none, except Intelligence, which keeps one track at unchanged funding; an increased total one;
 * an expanded total all of them.
 */
export function mandateRoom(ministry: Ministry, tier: Tier): number {
  if (tier === 'high') return ministry.initiatives.length;
  if (tier === 'regular') return Math.min(1, ministry.initiatives.length);
  if (tier === 'low') return ministry.id === 'intelligence' ? Math.min(1, ministry.initiatives.length) : 0;
  return 0;
}

function runningProgrammes(state: GameState, ministry: Ministry): number {
  return ministry.initiatives.filter(i => state.flags['initiative.' + i.id]).length;
}

/**
 * Budget dossier R4 (canon "common entry cost"): starting a programme costs a one-time amount on top of the department
 * total, TUNING.budget.programmeStartCost. The mandate scenes carry no number of their own for the charge: every option
 * that gives a programme instruction (`[flag: mandate.<id> = true]`) gets the cost here, so the choice shows it, is
 * disabled when the Treasury cannot pay it, and charges it when taken.
 */
export function withProgrammeStartCost(scene: Scene, cost = TUNING.budget.programmeStartCost): Scene {
  const starts = (choice: Choice) => choice.effects.some(e => e.effect.type === 'flag' && e.effect.name.startsWith('mandate.'));
  return {
    ...scene,
    beats: scene.beats.map(beat => ({ ...beat, steps: beat.steps.map(step => step.type !== 'choices' ? step : {
      ...step,
      choices: step.choices.map(choice => starts(choice) ? { ...choice, cost: { ...choice.cost, FC: (choice.cost.FC ?? 0) + cost } } : choice),
    }) })),
  };
}

/** "Let the existing authority stand" at 2.2: the ceiling vote is owed until it returns with the first results. */
export function budgetVotePending(state: GameState): boolean {
  return state.flags.budget_deferred === true && !state.flags.budget_vote_returned;
}

/**
 * The deferred ceiling vote, taken inside term-results (3.1): the outcome is set from the count, new programmes are
 * no longer blocked, and the first green case goes back on the desk that turn (term-first-allocation is offered
 * again; the ministers follow once it is signed).
 */
export function returnBudgetVote(state: GameState, content: ContentBundle): void {
  const margin = state.flags['vote.term_budget.margin'];
  if (!budgetVotePending(state) || typeof margin !== 'number') return;
  recordCeiling(state, margin + 50);
  state.flags.budget_vote_returned = true;
  state.completedScenes = state.completedScenes.filter(id => id !== 'term-first-allocation');
  refreshMandateRoom(state, content);
}

/** Derived flags the mandate scenes read: mandate_left.<m> (programmes the signed total still pays for) and
 *  mandate_open.<m> (any left). The scenes count mandate_left down as instructions are given within one sitting. */
export function refreshMandateRoom(state: GameState, content: ContentBundle): void {
  // a deferred ceiling vote blocks every new programme until the vote returns (3.1, inside term-results)
  const blocked = budgetVotePending(state);
  for (const ministry of content.ministries) {
    const left = blocked ? 0 : Math.max(0, Number(state.flags['mandate_room.' + ministry.id] ?? 0) - runningProgrammes(state, ministry));
    state.flags['mandate_left.' + ministry.id] = left;
    state.flags['mandate_open.' + ministry.id] = left > 0;
  }
}

/**
 * Who pays for Health and Education took effect (the "who pays" section of the minister's sitting, flags
 * `control.health` and `control.education`). It is a standing condition: while users pay, each state stands that
 * much lower in the input the charge falls on (the clinics' reach for Health, the household's money for school
 * fees; TUNING.control.service.access: a charge takes more from the poorer states), and living conditions follow by
 * their formula. Changing the form back returns it. What the Treasury pays for the signed totals is counted again.
 */
export function applyServiceForms(state: GameState, content: ContentBundle): void {
  for (const ministry of TUNING.control.service.ministries) {
    const index = TUNING.control.service.accessIndex[ministry];
    if (!index) continue;
    for (const region of domesticRegions(state)) hold(state, 'service.' + ministry, region.id, index, serviceAccessLevel(state, ministry, region));
  }
  if (typeof state.flags.budget_signed_total === 'number') {
    state.flags.budget_signed_total = budgetCostPerTurn(content.ministries, currentBudget(state, content.ministries), state);
  }
}

/** "Keep in reserve" at a window: the mid-term window and the final allocation each write their own flag. */
export function reserveAllocation(state: GameState): void {
  state.flags[allocationWindow(state, true) === 'mid' ? 'midterm_budget_reserved' : 'second_budget_reserved'] = true;
}

export function activateMandates(state: GameState, content: ContentBundle): void {
  for (const ministry of content.ministries) {
    let available = budgetVotePending(state) ? 0 : Number(state.flags['mandate_room.' + ministry.id] ?? 0);
    available -= ministry.initiatives.filter(i => state.flags['initiative.' + i.id]).length;
    for (const initiative of ministry.initiatives) {
      const id = initiative.id;
      if (!state.flags['mandate.' + id]) continue;
      delete state.flags['mandate.' + id];
      if (available <= 0 || state.flags['initiative.' + id]) continue;
      state.flags['initiative.' + id] = true;
      state.flags['initiative.' + id + '.started'] = true;
      applyEffects(state, initiative.once);
      available--;
    }
  }
  refreshMandateRoom(state, content);
}

/** One count by the rules in election.ts (countVotes), written to the flags the return screen and the scenes read. */
function tally(state: GameState, field: readonly Candidate[], runoff = false): Tally {
  const count = countVotes(state, field, { runoff });
  for (const candidate of CANDIDATES) {
    const key = 'election.total.' + candidate;
    if (field.includes(candidate)) state.flags[key] = count.totals[candidate];
    else delete state.flags[key];
  }
  // who carried each state and why, for the runoff scene, the return screen and the epilogue
  writeElectionReasons(state, field, count, { runoff });
  return count;
}

export function initializeTerm(state: GameState): void {
  for (const region of Object.values(state.regions)) {
    state.flags['baseline.col.' + region.id] ??= region.col;
    state.flags['baseline.infrastructure.' + region.id] ??= region.infrastructure;
    state.flags['baseline.household.' + region.id] ??= region.household;
    state.flags['baseline.health.' + region.id] ??= region.health;
    state.flags['baseline.output.' + region.id] ??= region.output;
    state.flags['baseline.approval.' + region.id] ??= region.approval;
  }
}

/** Turns the works of the project awarded in this slot take: three in round 1 and one in the smaller round 2, moved by the builder. */
function worksTurns(state: GameState, slot: number): number {
  const base = slotRound(slot) === 1 ? 3 : 1;
  // The mine reads its own table (great-projects dossier, defect 5): the scene says the Zharani partner builds the
  // road fast and the Arennian firm is slower to negotiate, so 3 is a turn faster there and 2 a turn slower.
  const mine = state.flags['project' + slot + '_awarded'] === 1;
  const builder = Number(state.flags.contractor);
  const pace = mine ? (builder === 2 ? 1 : builder === 1 || builder === 3 ? -1 : 0) : builder === 1 ? -1 : builder === 3 ? 1 : 0;
  const separateTrenches = slot === 1 && state.flags.project1_awarded === 6 && builder === 3 && state.flags.corvel_separate_lot;
  return Math.max(1, base + pace - (separateTrenches ? 1 : 0));
}

function recordPackagePassage(state: GameState) {
  const f = state.flags;
  f.pec_passed = true;
  f.pec_due = state.turnIndex + 1;
  if (f.pec_immunity !== 'president' && f.pec_immunity !== 'both') return;
  f.immunity_vote_turn = state.turnIndex;
  // Snapshot the open case at passage. Two scenes can share a turn in either
  // order. Evidence arriving later, even before commencement, cannot qualify.
  if (typeof f.personal_inquiry_turn === 'number' && f.personal_inquiry_turn <= state.turnIndex &&
      f.personal_inquiry_source && !f.hearing_closed &&
      !(f.personal_inquiry_source === 'department' && f.own_file === 'suppressed')) {
    f.inquiry_at_immunity = f.personal_inquiry_source;
  }
}

export function recordTermDecision(state: GameState, id: string): void {
  const award = /^term-award-(1|2)-\d+$/.exec(id);
  if (award && state.flags['project' + award[1] + '_awarded']) {
    // works take three turns in round 1 and one in the smaller round 2. Two independent levers set the pace: the
    // contractor (national consortium = 1 turn faster, open tender = 1 slower) and the Great Project works office, a
    // Planning programme (1 faster, applied in advanceTermRecords). project_progress counts funded works every turn, so it is a story flag, not a pace signal.
    state.flags['project' + award[1] + '_due'] = state.turnIndex + worksTurns(state, Number(award[1]));
  }
  // Waiving the ponds removes a construction stage on the disputed full yard.
  // The permit follows the award. Preserve the builder's schedule, the one-turn
  // minimum, Planning holds and the independent works-office acceleration.
  if (id === 'env-permit' && state.flags.taua_award_scope === 'full' && state.flags.ibira_consent_breach &&
      state.flags.taua_water === 'waiver' && state.flags.project1_awarded === 1 && !state.flags.project1_operating &&
      typeof state.flags.project1_due === 'number' && state.flags.project1_due > state.turnIndex + 1) {
    state.flags.project1_due--;
  }
  // an extra order (slots 3 and 4, core/control.ts PROJECT_SLOTS) is signed inside another meeting: its works start
  // the moment the flag is written, at the pace of its round
  for (const slot of EXTRA_SLOTS) {
    const key = 'project' + slot;
    if (state.flags[key + '_awarded'] && state.flags[key + '_due'] === undefined) state.flags[key + '_due'] = state.turnIndex + worksTurns(state, slot);
  }
  if ((id === 'term-award-1-4' || id === 'term-award-2-4') &&
      state.flags.rail_equipment_loan_signed && !state.flags.rail_equipment_loan_drawn &&
      (state.flags.project1_awarded === 4 || state.flags.project2_awarded === 4)) {
    // The bank pays the equipment supplier directly when the order takes effect.
    state.nation.debt = (state.nation.debt ?? 0) + 12;
    state.flags.rail_equipment_loan_drawn = true;
  }
  if (id === 'p3-tax-reform' && state.flags.tax_reformed && state.flags.tax_credit === undefined) {
    // budget dossier R5 (economy-state T6): the reform moves the spending authority of the next green case.
    // A reform passed with amendments applied half the rates and writes half the credit.
    const whole = TUNING.budget.taxCredit[Number(state.flags.tax_reformed)] ?? 0;
    const credit = state.flags['vote.tax_reform'] === 'watered' ? whole / 2 : whole;
    state.flags.tax_credit = credit;
    state.flags.budget_credit = Number(state.flags.budget_credit ?? 0) + credit;
    state.flags.tax_reform_turn = state.turnIndex;
    // what the reform does beyond its rates: where the business sector's opinion rests from now on (half when
    // amended). Private investment answers through confidence (growth.ts), not through a growth figure of its own
    const mood = TUNING.taxReform.confidence[Number(state.flags.tax_reformed)] ?? 0;
    holdOpinion(state, 'tax_reform', 'business', state.flags['vote.tax_reform'] === 'watered' ? mood / 2 : mood);
    // the lower-and-simpler reform is held against her by her own party until the nomination (half when watered)
    if (state.flags.tax_reformed === 2) marketMeasure(state, 'tax', state.flags['vote.tax_reform'] === 'watered' ? 0.5 : 1);
  }
  if (state.flags.pec_redraft && (id === 'term-pec-vote' || id === 'term-lessa-return')) {
    // "Back to the draft" on the vote screen (politics.ts returnToDraft): no vote was taken. The drafting table and
    // the sitting play again this turn; at the second reading the one scene holds both.
    delete state.flags.pec_redraft;
    const reopened = id === 'term-pec-vote' ? ['term-pec-draft', 'term-pec-vote'] : [id];
    state.completedScenes = state.completedScenes.filter(scene => !reopened.includes(scene));
    return;
  }
  const packageVote = id === 'term-pec-vote' || (id === 'term-lessa-return' && state.flags.pec_second_reading);
  if (packageVote && state.flags['vote.term_pec'] === 'passed' && !state.flags.pec_passed) {
    recordPackagePassage(state);
  }
  if (id === 'term-pec-vote' && state.flags['vote.term_lessa'] === 'passed') {
    state.flags.lessa_motion_due = state.turnIndex + 1;
  }
  if (id === 'term-lessa-return' && state.flags['vote.term_lessa_return'] === 'passed') {
    state.flags.lessa_motion_due = state.turnIndex + 1;
  }
}

/**
 * Nomination tension (election dossier R9): each market measure Lara enacts costs her the Popular Movement's opinion
 * for the rest of the term (its resting value moves, so the loss does not fade). The measures are the lower-and-simpler
 * tax reform, the line-item veto and the revenue-retention clause; term-nomination refuses her below opinion 0.
 */
export function marketMeasure(state: GameState, measure: 'tax' | 'veto' | 'retention', share = 1): void {
  const key = 'pm_market.' + measure;
  if (state.flags[key] || !state.actors.pm) return;
  state.flags[key] = true;
  applyEffect(state, { type: 'actor', actor: 'pm', stat: 'loyalty', delta: -ELECTION_TUNING.pmMarketOpinion * share, rv: true });
}

/** Chief of Staff (budget dossier R7), once per chapter, called at the start of every turn: an increased total gives
 *  one more IPI at the start of each chapter; a cut total takes one (never below the resource's floor). */
export function chapterStartStaff(state: GameState): void {
  const flags = state.flags;
  if (state.turn !== 1 || flags.staff_ipi_chapter === state.chapter) return;
  if (!flags.first_budget_signed) return;
  const tier = String(flags['budget.chief_of_staff']);
  const delta = ['regular', 'high'].includes(tier) ? TUNING.budget.chiefOfStaffIPI : tier === 'cut' ? -TUNING.budget.chiefOfStaffCutIPI : 0;
  if (!delta) return;
  flags.staff_ipi_chapter = state.chapter;
  state.resources.IPI = Math.max(Math.min(state.resources.IPI, TUNING.resources.IPI.min), Math.min(TUNING.resources.IPI.max * 2, state.resources.IPI + delta));
}

/** The seat schedule Lessa's motion enacts (term_lessa and term_lessa_return): seats by each state's output. */
export const LESSA_SCHEDULE = 'output';

export type SeatSchedule = 'equal' | 'output' | 'population';

/**
 * The three Senate seat schedules and what enacting each one does (_MERGED-PROPOSAL.md section A).
 * - `states`: seats per state, 100 in all.
 * - `parties`: the change in each bench's seats against the equal schedule (mechanics-pec.md R2), applied through the
 *   ordinary seats effect so every later vote counts the new Senate. Each row sums to zero.
 * - `approval` / `stability`: the states' answer the day the schedule takes effect (representation-parties.md R3;
 *   small 2, medium 4, large 6): a shock, which fades. A schedule that changes the seats is also a standing
 *   arrangement: for as long as it is in force each state's approval and order rest higher or lower by
 *   STANDING_SHARE of the same figures (the rest value moves; a later schedule replaces it). The equal schedule
 *   confirmed by a passed package changes nothing that stands: it has the day's reaction only.
 * - `drift`: the states that lose federal money when it follows the new weights. Without a transfer safeguard or
 *   equalization their roads and clinics get less of it every chapter for the rest of the term
 *   (CLAUSE_EFFECTS.scheduleMoney), and their living conditions follow by the formula.
 */
export const SEAT_SCHEDULES: Record<SeatSchedule, {
  states: Record<string, number>; parties: Record<string, number>; approval: Record<string, number>;
  stability: Record<string, number>; drift: string[];
}> = {
  equal: {
    states: { ibicui: 20, mognagna: 20, tekoku: 20, tapira: 20, ibira: 20 },
    parties: {},
    // the current schedule confirmed by a passed package: the day's reaction, not a standing change
    approval: { tapira: 2, ibira: 2, ibicui: -2 },
    stability: {},
    drift: [],
  },
  output: {
    states: { ibicui: 48, tapira: 20, tekoku: 19, mognagna: 9, ibira: 4 },
    parties: { pm: -3, opp: 1, cp: 2, fff: -2, ca: 3, cv: -2, independents: 1 },
    approval: { ibicui: 4, mognagna: -4, ibira: -6 },
    stability: { ibira: -2 },
    drift: ['mognagna', 'ibira'],
  },
  population: {
    states: { ibicui: 35, mognagna: 25, tekoku: 18, tapira: 11, ibira: 11 },
    parties: { pm: 3, cp: -3, fff: -1, independents: 1 },
    approval: { ibicui: 4, mognagna: 2, tekoku: -2, tapira: -4, ibira: -4 },
    stability: {},
    drift: ['tapira', 'ibira'],
  },
};

/** The part of a clause's figures that stands for as long as the clause is in force, as a share of the day's
 *  reaction. Half: a reaction of four points fades in four turns; two points that stay to the election weigh more
 *  than that already. */
export const STANDING_SHARE = 0.5;

/** What the other enacted clauses do in the states and to the benches: the day's reaction (a shock), and
 *  STANDING_SHARE of the same figures held on the rest value for as long as the clause is in force
 *  (mechanics-pec.md section 7.1, last column; the money side of state finance is in core/turn.ts formulaFC). */
export const CLAUSE_EFFECTS = {
  /** one vote per state (representation-parties.md R3); replaces the "current schedule confirmed" answer */
  countApproval: { tapira: 2, ibira: 2, ibicui: -4 } as Record<string, number>,
  /** state finance */
  retentionApproval: { tekoku: 1, ibicui: 1, tapira: 1 } as Record<string, number>,
  equalizationApproval: { tekoku: -1 } as Record<string, number>,
  // state finance moves living conditions through the money each state keeps or receives and through each state's
  // growth (core/fiscal.ts federalCol, federalGrowth), not through an amount per chapter
  /** a seat schedule without a transfer safeguard or equalization: federal works and clinics follow the votes. In
   *  its `drift` states, per chapter since it took effect and up to `chapters` chapters: infrastructure and health
   *  (together about half a point of living conditions a chapter, by the formula; output follows the roads). A
   *  safeguard, equalization or a schedule that restores their weight gives it back. */
  scheduleMoney: { infrastructure: -0.5, health: -1.4, chapters: 5 },
  /** presidential immunity (alone or with the senators'): where the Civic Alliance's opinion rests while it stands */
  presidentImmunityCa: -1,
};

function seatSchedule(value: unknown): SeatSchedule | undefined {
  return value === 'equal' || value === 'output' || value === 'population' ? value : undefined;
}

function regionDeltas(state: GameState, index: 'approval' | 'stability', deltas: Record<string, number>): void {
  for (const [region, delta] of Object.entries(deltas)) {
    if (state.regions[region] && delta) applyEffect(state, { type: 'region', regions: [region], index, delta });
  }
}

/** A standing arrangement holds these levels on the states' rest values (and gives back what an earlier one held). */
function holdLevels(state: GameState, key: string, index: 'approval' | 'stability' | 'infrastructure' | 'health', levels: Record<string, number>, share = 1): void {
  for (const region of Object.keys(state.regions)) hold(state, key, region, index, (levels[region] ?? 0) * share);
}

/**
 * A seat schedule takes effect: the benches' seats move to it (from whichever schedule was in force), and the regions
 * answer once. `confirmed` is false when a package that keeps equal seats carries another rule that the regions
 * answer instead (one vote per state).
 */
export function enactSeatSchedule(state: GameState, schedule: SeatSchedule, answer = true): void {
  const flags = state.flags;
  const before = seatSchedule(flags['constitution.seats_applied']) ?? 'equal';
  const parties = new Set([...Object.keys(SEAT_SCHEDULES[before].parties), ...Object.keys(SEAT_SCHEDULES[schedule].parties)]);
  for (const party of parties) {
    const delta = (SEAT_SCHEDULES[schedule].parties[party] ?? 0) - (SEAT_SCHEDULES[before].parties[party] ?? 0);
    if (delta && state.actors[party]) applyEffect(state, { type: 'actor', actor: party, stat: 'seats', delta });
  }
  flags['constitution.representation'] = schedule;
  flags['constitution.seats_applied'] = schedule;
  // a schedule that moved the seats stands: it holds part of its figures on the rest values, in place of the one before
  const stands = schedule !== 'equal';
  holdLevels(state, 'seats', 'approval', stands ? SEAT_SCHEDULES[schedule].approval : {}, STANDING_SHARE);
  holdLevels(state, 'seats', 'stability', stands ? SEAT_SCHEDULES[schedule].stability : {}, STANDING_SHARE);
  // the day's reaction
  if (answer) {
    regionDeltas(state, 'approval', SEAT_SCHEDULES[schedule].approval);
    regionDeltas(state, 'stability', SEAT_SCHEDULES[schedule].stability);
  }
}

/** The constitutional package takes effect: every filed clause is copied to `constitution.<name>` and does its work. */
function commencePackage(state: GameState): void {
  const flags = state.flags;
  flags.pec_electoral_effective = flags.pec_electoral_proposed === true;
  // draft flag pec_<name> -> constitution.<name>; 'emergency' is the decrees area (content/bills.json term_pec)
  // "keep the current rule" (federal / current) files nothing: the rule in force stays as it is
  for (const key of ['authority', 'finance', 'veto', 'emergency', 'immunity', 'religion', 'service']) {
    const value = flags['pec_' + key];
    if (typeof value === 'string' && value !== 'current' && value !== 'federal') flags['constitution.' + key] = value;
  }
  // 'independent' means the government filed no seat clause: the schedule in force stays as it is
  const schedule = seatSchedule(flags.pec_representation);
  if (schedule) enactSeatSchedule(state, schedule, !(schedule === 'equal' && flags.pec_electoral_effective));
  // the other clauses: the day's reaction, and part of it held on the rest value for as long as they are in force
  const finance = flags['constitution.finance'];
  const financeAnswer = finance === 'retention' ? CLAUSE_EFFECTS.retentionApproval : finance === 'equalization' ? CLAUSE_EFFECTS.equalizationApproval : {};
  if (flags.pec_electoral_effective) regionDeltas(state, 'approval', CLAUSE_EFFECTS.countApproval);
  regionDeltas(state, 'approval', financeAnswer);
  holdLevels(state, 'count', 'approval', flags.pec_electoral_effective ? CLAUSE_EFFECTS.countApproval : {}, STANDING_SHARE);
  holdLevels(state, 'finance', 'approval', financeAnswer, STANDING_SHARE);
  if (flags['constitution.veto'] === 'line_item') marketMeasure(state, 'veto');
  if (flags['constitution.finance'] === 'retention') marketMeasure(state, 'retention');
  // A hearing belongs to the church, never to the party. The Senate's choice
  // moves both institutions' standing, including the Front's role in a vigil.
  const church = flags['constitution.religion'];
  if (church === 'communion' || church === 'tabernacle' || church === 'secular') {
    holdOpinion(state, 'religion', 'communion', church === 'communion' ? 2 : church === 'tabernacle' ? -2 : -0.5);
    holdOpinion(state, 'religion', 'fff', church === 'tabernacle' ? 2 : church === 'communion' ? -2 : -1);
    holdOpinion(state, 'religion', 'ca', church === 'secular' ? 1.5 : -1.5);
    // The second reading can follow the schools dispute. A minister who
    // resigned stays out, and a separate decision about history still stands.
    if (church === 'secular' && flags.faith_concession === 'curriculum') {
      flags.faith_concession = 'after_school';
      flags.family_hour_moved = true;
      holdOpinion(state, 'school_hours', 'fff', -1);
    }
  }
  const immune = flags['constitution.immunity'] === 'president' || flags['constitution.immunity'] === 'both';
  holdOpinion(state, 'immunity', 'ca', immune ? CLAUSE_EFFECTS.presidentImmunityCa : 0);
}

/**
 * Federal money follows the enacted seats. Counted once per chapter, at the start of its second turn, in every
 * chapter that begins after a commencement (the second turn leaves time for the transfer safeguard, decided in the
 * sitting that passed the text: the `result` beat of term-pec-vote, the `safeguard` beat of term-lessa-return).
 * The states that lost weight stand lower in infrastructure and health by the chapters counted so far; a safeguard,
 * equalization or a schedule that restores their weight gives it back.
 */
function constitutionChapterEffects(state: GameState): void {
  const flags = state.flags, M = CLAUSE_EFFECTS.scheduleMoney;
  const since = flags['constitution.commenced_chapter'];
  if (typeof since !== 'number') return;
  const schedule = seatSchedule(flags['constitution.seats_applied']);
  const losing = schedule && !flags.transfer_safeguard && flags['constitution.finance'] !== 'equalization' ? SEAT_SCHEDULES[schedule].drift : [];
  if (state.turn === 2 && state.chapter > since && flags['constitution.drift_chapter'] !== state.chapter) {
    flags['constitution.drift_chapter'] = state.chapter;
    if (losing.length) flags['constitution.drift_chapters'] = Math.min(M.chapters, Number(flags['constitution.drift_chapters'] ?? 0) + 1);
  }
  const depth = Number(flags['constitution.drift_chapters'] ?? 0);
  const level = (perChapter: number) => Object.fromEntries(losing.map(region => [region, perChapter * depth]));
  holdLevels(state, 'seats_money', 'infrastructure', level(M.infrastructure));
  holdLevels(state, 'seats_money', 'health', level(M.health));
}

export function advanceTermRecords(state: GameState): void {
  const flags = state.flags;
  chapterStartStaff(state);
  // second-term inheritance of the unfinished second project (term-delivery-late): owed payments, a running service, or a pending appraisal
  const handover = { finance: 'owed', operations: 'running', appraisal: 'pending' }[String(flags.project_handover)];
  if (handover) flags['legacy.handover'] = handover;
  // Lessa's motion is the schedule by GDP (content/bills.json term_lessa). Readers test the enacted value.
  if (flags.lessa_motion_due === state.turnIndex) {
    enactSeatSchedule(state, LESSA_SCHEDULE);
    flags['constitution.commenced_chapter'] = state.chapter;
  }
  if (flags.pec_due === state.turnIndex) {
    commencePackage(state);
    flags['constitution.commenced_chapter'] = state.chapter;
  }
  constitutionChapterEffects(state);
  if (flags.project_inspection_requested) {
    for (const round of PROJECT_SLOTS) {
      if (flags['project' + round + '_awarded'] && !flags['project' + round + '_operating']) {
        flags['project' + round + '_inspection'] = state.turnIndex;
      }
    }
    delete flags.project_inspection_requested;
  }
  const sites = [null, 'ibira', 'tekoku', 'mognagna', 'tapira', 'ibira', 'ibicui'];
  for (const round of PROJECT_SLOTS) {
    const project = 'project' + round;
    // pace: the Great Project works office (a Planning programme, initiative.great_project_works) opens an awarded
    // project one turn early; a cut Planning total pauses the works. The Planning tier itself no longer sets the pace.
    if (flags[project + '_awarded'] && !flags[project + '_operating'] && flags['initiative.great_project_works'] &&
        flags[project + '_due'] === state.turnIndex + 1 && !flags[project + '_accelerated']) {
      flags[project + '_accelerated'] = true;
      flags[project + '_due'] = state.turnIndex;
    }
    if (flags[project + '_due'] !== state.turnIndex) continue;
    if (flags[project + '_awarded'] && flags['budget.planning'] === 'cut') {
      flags[project + '_due'] = state.turnIndex + 1;
      flags.project_paused = true;
      continue;
    }
    if (round === 1 && flags.project_delayed && !flags[project + '_schedule_revised']) {
      flags[project + '_schedule_revised'] = true;
      flags[project + '_due'] = state.turnIndex + 2;
      continue;
    }
    const id = Number(flags[project + '_awarded']);
    const region = sites[id];
    if (!region) continue;
    flags[project + '_operating'] = id;
    // second-term inheritance: what the next office takes over
    flags['legacy.project' + id] = true;
    if (id === 6) flags.luz_works_resumed = true;
    openProject(state, round, id, region);
  }
  hubPayoffTurn(state);
}

/** What every Great Project gives its state the day it opens: what was built, and the day's welcome. */
export const PROJECT_OPENING = {
  /** infrastructure: it stays, and output and living conditions follow by their formulas */
  infrastructure: 3,
  /** approval in its state that day: a reaction, which fades */
  approval: 2,
};

/** A Great Project opens. Nothing is added to living conditions directly: the works are infrastructure, the water
 *  and the sewers are health, cheaper freight and rent are household income, jobs are order that lasts
 *  (a rest value), and living conditions and output follow by their formulas. The welcome is a shock that fades. */
export function openProject(state: GameState, round: number, id: number, region: string): void {
  applyEffect(state, { type: 'region', regions: [region], index: 'infrastructure', delta: PROJECT_OPENING.infrastructure });
  applyEffect(state, { type: 'region', regions: [region], index: 'approval', delta: PROJECT_OPENING.approval });
  // the hub's teaching payoffs reach only the share its inputs support today; the rest waits (hub.ts, BAL-03)
  const share = id === HUB ? hubDelivery(state) : 1;
  if (id === HUB) state.flags.hub_payoff_delivered = share;
  for (const e of PROJECT_PAYOFFS[id] ?? []) {
    // a concession charges its users: what reaches households and their health is smaller (TUNING.control.project.payoff)
    const delta = e.delta * (e.charged ? projectFactor(state, round, 'payoff') : 1) * share;
    if (e.index === 'technology') applyEffect(state, { type: 'nation', stat: 'technology', delta });
    else applyEffect(state, { type: 'region', regions: [e.region], index: e.index, delta, rv: e.index === 'stability' });
  }
}

/** BAL-03: at every turn start, the hub's teaching payoffs still owed are delivered as far as its inputs now allow
 *  (never taken back, never more than the whole). */
export function hubPayoffTurn(state: GameState): void {
  const f = state.flags;
  const slot = PROJECT_SLOTS.find(s => Number(f['project' + s + '_operating']) === HUB);
  if (slot === undefined) return;
  writeHubFlags(state);
  const delivered = Number(f.hub_payoff_delivered ?? 1);
  const now = Math.min(1, hubDelivery(state));
  if (now <= delivered) return;
  for (const e of PROJECT_PAYOFFS[HUB] ?? []) {
    const delta = e.delta * (now - delivered);
    if (e.index === 'technology') applyEffect(state, { type: 'nation', stat: 'technology', delta });
    else applyEffect(state, { type: 'region', regions: [e.region], index: e.index, delta });
  }
  f.hub_payoff_delivered = now;
}

/** Upkeep per turn of each operating Great Project (FC), charged through the arrears ledger (PROVISIONAL). */
export const PROJECT_UPKEEP: Record<number, number> = { 1: 2, 2: 1, 3: 1, 4: 2, 5: 1, 6: 1 };

export function chargeProjectUpkeep(state: GameState): void {
  let due = 0;
  // the operator carries the upkeep: all of it under a state company, none of it under a concession
  for (const round of PROJECT_SLOTS) due += (PROJECT_UPKEEP[Number(state.flags['project' + round + '_operating'])] ?? 0) * projectFactor(state, round, 'upkeepShare');
  if (due <= 0) return;
  state.flags['projects.upkeep_total'] = Number(state.flags['projects.upkeep_total'] ?? 0) + due;
  chargeObligation(state, due, 'projects');
}

/** What each Great Project gives on opening, beyond the works themselves (PROJECT_OPENING). Each entry moves the
 *  thing the project really changes. `stability` is a standing gain (jobs and order: the rest value moves); the
 *  others are stocks. `charged` entries are halved under a concession. Growth while operating is separate
 *  (src/game/growth.ts `projects`, and the export scenes). In living-conditions points, by the formula: the water
 *  about 3.4 in Mognagna, the river network about 2.9 in Ibira, the sanitation works about 2.9 in Ibicui. */
export const PROJECT_PAYOFFS: Record<number, { region: string; index: 'stability' | 'education' | 'infrastructure' | 'health' | 'household' | 'technology'; delta: number; charged?: boolean }[]> = {
  1: [{ region: 'ibira', index: 'stability', delta: 4 }],                                         // rare earths: jobs and order
  2: [{ region: 'tekoku', index: 'education', delta: 3 }, { region: 'ibicui', index: 'education', delta: 1 },
      { region: 'tekoku', index: 'technology', delta: 1 }],                                       // technology hub: schooling there, know-how everywhere
  3: [{ region: 'mognagna', index: 'health', delta: 10, charged: true }, { region: 'mognagna', index: 'stability', delta: 3 }], // water
  4: [{ region: 'tapira', index: 'stability', delta: 2 }],                                        // railway (exports via scenes)
  5: [{ region: 'ibira', index: 'infrastructure', delta: 4 }, { region: 'ibira', index: 'household', delta: 3, charged: true }], // river network: landings, cheaper freight
  6: [{ region: 'ibicui', index: 'health', delta: 5, charged: true }, { region: 'ibicui', index: 'household', delta: 3, charged: true }], // housing and sanitation
};

export function resolveElection(state: GameState): void {
  if (state.flags.election_winner) return;
  const field = electionField(state);
  const contested = field.includes('lara');
  // the middle slot is the Movement's candidate on a Capital Party run: the flags below call him `pm` (candidateWord)
  state.flags['record.third_candidate'] = thirdCandidate(state);
  const first = tally(state, field);
  if (needsRunoff(field, first)) {
    state.flags.runoff = true;
    state.flags.runoff_lara = first.order.slice(0, 2).includes('lara');
    // Preserve the actual qualifiers and their totals, even if a party later sends a successor.
    for (const id of field) state.flags['first.total.' + candidateWord(state, id)] = first.totals[id];
    state.flags.runoff_first = candidateWord(state, first.order[0]!);
    state.flags.runoff_second = candidateWord(state, first.order[1]!);
    return;
  }
  finishElection(state, first, contested);
}

export function resolveRunoff(state: GameState): void {
  if (state.flags.election_winner || !state.flags.runoff) return;
  // A changed mandate inside the runoff scene takes effect before the ballots are counted.
  if (state.flags.rival_round === 'second' || state.flags.rival_order === 'debate') preparePresidency(state);
  const qualified = [candidateOf(state.flags.runoff_first), candidateOf(state.flags.runoff_second)];
  const field = CANDIDATES.filter(id => qualified.includes(id));
  // "Stand on the programme" between the rounds counts in the two states where the first round was closest
  if (state.flags.runoff_statement === 'programme' && field.includes('lara') && !state.flags.campaign_stopped && !state.flags.runoff_statement_counted) {
    state.flags.runoff_statement_counted = true;
    for (const region of Object.values(state.regions)) {
      if (state.flags['election.closest.' + region.id]) applyEffect(state, { type: 'region', regions: [region.id], index: 'approval', delta: RUNOFF_STATEMENT });
    }
  }
  finishElection(state, tally(state, field, true), Boolean(state.flags.candidate));
}

function finishElection(state: GameState, count: Tally, contested: boolean): void {
  const winner = count.order[0]!;
  state.flags.election_winner = candidateWord(state, winner);
  // the candidate who came second in the deciding count: the other end of the election-night call
  if (count.order[1]) state.flags['election.runner_up'] = candidateWord(state, count.order[1]);
  if (contested && contestedReturn(state, count)) return;
  state.flags.term_ending = winner === 'lara' ? 'reelected' : contested ? 'defeated' : 'handover';
}

/** The commission counts while a scene is still open (`[open: election-count]` in term-election and term-runoff): the
 *  first round, or the second when one is owed. The scene can then show the return and play what follows from it. */
export function countElection(state: GameState): void {
  if (state.flags.runoff) resolveRunoff(state);
  else resolveElection(state);
}

/** The forum answer (term-forum, 8.2) lands in the closest state where the rival addressed is the main rival, as a
 *  shock to approval there (TUNING.campaign.forum): correcting a charge the record contradicts, standing on the
 *  programme, conceding the point. */
export function applyForumAnswer(state: GameState): void {
  const flags = state.flags;
  const answer = String(flags.forum_answer ?? '');
  if (!answer || flags.forum_answer_counted) return;
  flags.forum_answer_counted = true;
  // `record.main_rival` may be `pm` (the Movement's candidate on a Capital Party run); the per-state flags use the same word
  const rival = answer === 'correct_lucas' ? 'lucas' : answer === 'correct_solano' ? 'solano' : String(flags['record.main_rival'] ?? 'solano');
  const F = TUNING.campaign.forum;
  const points = answer.startsWith('correct_') ? F.correct : answer === 'programme' ? F.programme : answer === 'concede' ? F.concede : 0;
  const closest = Object.values(state.regions).filter(region => flags['record.closest.' + region.id]);
  const target = closest.find(region => flags['record.main_rival.' + region.id] === rival) ?? closest[0];
  if (!target || !points) return;
  applyEffect(state, { type: 'region', regions: [target.id], index: 'approval', delta: points });
  flags.forum_state = target.id;
}
