import { availableFC } from '../core/arrears';
import type { ContentBundle } from '../content/schema';
import { alignmentPenalty } from '../core/alignment';
import { applyEffects, applyEffect } from '../core/effects';
import { domesticRegions } from '../core/query';
import type { GameState } from '../core/types';
import { budgetCostPerTurn, type BudgetChoice } from './politics';

const CANDIDATES = ['lara', 'lucas', 'solano'] as const;
type Candidate = typeof CANDIDATES[number];

export function budgetSettlement(yes: number): 'reduced' | 'flat' | 'growth' | 'large' {
  if (yes < 44) return 'reduced';
  if (yes < 51) return 'flat';
  return yes < 65 ? 'growth' : 'large';
}

export function inheritedBudget(content: ContentBundle): Record<string, BudgetChoice> {
  return Object.fromEntries(content.ministries.map(m => [m.id, { tier: m.tiers.low ? 'low' : 'cut' }]));
}

export function ministryCeiling(state: GameState, content: ContentBundle): number {
  const baseline = budgetCostPerTurn(content.ministries, inheritedBudget(content));
  const outcome = state.flags.budget_outcome;
  return Math.max(0, baseline + (outcome === 'reduced' ? -3 : outcome === 'growth' ? 8 : outcome === 'large' ? 18 : 0)
    + Number(state.flags.budget_credit ?? 0));
}

export function commitMinistryTotals(state: GameState, content: ContentBundle, choices: Record<string, BudgetChoice>, final = false): boolean {
  const total = budgetCostPerTurn(content.ministries, choices);
  const base = budgetCostPerTurn(content.ministries, inheritedBudget(content));
  const previous = Number(state.flags.budget_signed_total ?? base);
  const extra = total - previous;
  // an addition is charged at the end of this turn and every remaining turn of the calendar
  const turnsLeft = Math.max(1, content.chapters.reduce((sum, chapter) => sum + chapter.turns.length, 0) - state.turnIndex + 1);
  if (final ? extra < 0 || extra * turnsLeft > availableFC(state) : total > ministryCeiling(state, content)) return false;
  for (const ministry of content.ministries) {
    const tier = choices[ministry.id]?.tier;
    if (!tier || !ministry.tiers[tier]) return false;
    const old = state.flags['budget.' + ministry.id];
    if (final && typeof old === 'string' && (ministry.tiers[tier]?.fc ?? 0) < (ministry.tiers[old as BudgetChoice['tier']]?.fc ?? 0)) return false;
  }
  for (const ministry of content.ministries) {
    const tier = choices[ministry.id]!.tier;
    state.flags['budget.' + ministry.id] = tier;
    state.flags['mandate_room.' + ministry.id] = tier === 'cut' ? 0 : tier === 'low' ? 1 : ministry.initiatives.length;
  }
  state.flags.budget_signed_total = total;
  state.flags[final ? 'second_budget_signed' : 'first_budget_signed'] = true;
  return true;
}

export function activateMandates(state: GameState, content: ContentBundle): void {
  for (const ministry of content.ministries) {
    let available = Number(state.flags['mandate_room.' + ministry.id] ?? 0);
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
    state.flags['mandate_open.' + ministry.id] = available > 0;
  }
}

function ranked(scores: Record<Candidate, number>, field: readonly Candidate[]): Candidate[] {
  return [...field].sort((a, b) => scores[b] - scores[a]);
}

function tally(state: GameState, field: readonly Candidate[]): Candidate[] {
  const totals = { lara: 0, lucas: 0, solano: 0 };
  for (const region of domesticRegions(state)) {
    const own = alignmentPenalty(state.compass, region.compass, region.relevance);
    const livingConditions = Math.min(8, Math.max(-8, (region.col - Number(state.flags['baseline.col.' + region.id] ?? region.col)) * .7));
    const output = Math.min(5, Math.max(-5, (region.output / Math.max(1, Number(state.flags['baseline.output.' + region.id] ?? region.output)) - 1) * 20));
    const campaign = Number(state.flags['campaign.' + region.id] ?? 0);
    const localReception = campaign > 0 ? Math.min(3, Math.max(-3, (livingConditions + output) * .4)) : 0;
    const lara = 28 + region.approval * .43 - own * .35 + livingConditions + output + campaign + localReception;
    const scores = {
      lara,
      lucas: 45 + (region.id === 'tapira' || region.id === 'ibicui' ? 6 : 0),
      solano: 43 + (region.id === 'tekoku' ? 16 : 0),
    };
    if (state.flags.pec_electoral_effective) totals[ranked(scores, field)[0]!] += 1;
    else for (const candidate of field) totals[candidate] += Math.max(1, scores[candidate]) ** 3 /
      field.reduce((sum, id) => sum + Math.max(1, scores[id]) ** 3, 0) * region.population;
  }
  for (const candidate of CANDIDATES) {
    const key = 'election.total.' + candidate;
    if (field.includes(candidate)) state.flags[key] = totals[candidate];
    else delete state.flags[key];
  }
  return ranked(totals, field);
}

export function initializeTerm(state: GameState): void {
  for (const region of Object.values(state.regions)) {
    state.flags['baseline.col.' + region.id] ??= region.col;
    state.flags['baseline.output.' + region.id] ??= region.output;
  }
}

export function recordTermDecision(state: GameState, id: string): void {
  const award = /^term-award-(1|2)-\d+$/.exec(id);
  if (award && state.flags['project' + award[1] + '_awarded']) {
    state.flags['project' + award[1] + '_due'] = state.turnIndex + 2;
  }
  if ((id === 'term-award-1-4' || id === 'term-award-2-4') &&
      state.flags.rail_equipment_loan_signed && !state.flags.rail_equipment_loan_drawn) {
    // The bank pays the equipment supplier directly when the order takes effect.
    state.nation.debt = (state.nation.debt ?? 0) + 12;
    state.flags.rail_equipment_loan_drawn = true;
  }
  if (id === 'term-pec-vote' && state.flags['vote.term_pec'] === 'passed') {
    state.flags.pec_passed = true;
    state.flags.pec_due = state.turnIndex + 1;
  }
  if (id === 'term-pec-vote' && state.flags['vote.term_lessa'] === 'passed') {
    state.flags.lessa_motion_due = state.turnIndex + 1;
  }
  if (id === 'p3-crisis-impasse' && state.flags.reform_second_vote) {
    state.flags.lessa_second_sitting_due = state.turnIndex + 1;
  }
  if (id === 'term-lessa-return' && state.flags['vote.term_lessa_return'] === 'passed') {
    state.flags.lessa_motion_due = state.turnIndex + 1;
  }
}

export function advanceTermRecords(state: GameState): void {
  const flags = state.flags;
  if (flags.lessa_motion_due === state.turnIndex) flags['constitution.representation'] = 'population';
  if (flags.pec_due === state.turnIndex) {
    flags.pec_electoral_effective = flags.pec_electoral_proposed === true;
    for (const key of ['representation', 'authority', 'finance', 'veto', 'emergency', 'immunity']) {
      const value = flags['pec_' + key];
      if (typeof value === 'string') flags['constitution.' + key] = value;
    }
  }
  if (flags.project_inspection_requested) {
    for (const round of [1, 2]) {
      if (flags['project' + round + '_awarded'] && !flags['project' + round + '_operating']) {
        flags['project' + round + '_inspection'] = state.turnIndex;
      }
    }
    delete flags.project_inspection_requested;
  }
  const sites = [null, 'ibira', 'tekoku', 'mognagna', 'tapira', 'ibira', 'ibicui'];
  for (const round of [1, 2]) {
    const project = 'project' + round;
    if (flags[project + '_due'] !== state.turnIndex) continue;
    if (round === 1 && flags.project_delayed && !flags[project + '_schedule_revised']) {
      flags[project + '_schedule_revised'] = true;
      flags[project + '_due'] = state.turnIndex + 2;
      continue;
    }
    const id = Number(flags[project + '_awarded']);
    const region = sites[id];
    if (!region) continue;
    flags[project + '_operating'] = id;
    if (id === 6) flags.luz_works_resumed = true;
    applyEffect(state, { type: 'region', regions: [region], index: 'infrastructure', delta: 3 });
    applyEffect(state, { type: 'region', regions: [region], index: 'approval', delta: 2 });
  }
}

export function resolveElection(state: GameState): void {
  if (state.flags.election_winner) return;
  const isCandidate = Boolean(state.flags.candidate) && !state.flags.withdrawn;
  const field: readonly Candidate[] = !isCandidate ? ['lucas', 'solano']
    : state.flags.candidate === 'cp' ? ['lara', 'solano'] : CANDIDATES;
  const order = tally(state, field);
  const total = field.reduce<number>((sum, id) => sum + Number(state.flags['election.total.' + id]), 0);
  if (field.length === 3 && Number(state.flags['election.total.' + order[0]!]) <= total / 2) {
    state.flags.runoff = true;
    state.flags.runoff_lara = order.slice(0, 2).includes('lara');
    state.flags.runoff_first = order[0]!;
    state.flags.runoff_second = order[1]!;
    return;
  }
  finishElection(state, order[0]!, isCandidate);
}

export function resolveRunoff(state: GameState): void {
  if (state.flags.election_winner || !state.flags.runoff) return;
  const field = CANDIDATES.filter(id => id === state.flags.runoff_first || id === state.flags.runoff_second);
  finishElection(state, tally(state, field)[0]!, Boolean(state.flags.candidate));
}

function finishElection(state: GameState, winner: Candidate, contested: boolean): void {
  state.flags.election_winner = winner;
  state.flags.term_ending = winner === 'lara' ? 'reelected' : contested ? 'defeated' : 'handover';
}
