import type { GameState } from '../core/types';
import { applyEffect } from '../core/effects';
import { storyRoll } from '../core/rng';
import { deliveryTurn, finishDeliveryDecision } from './delivery';
import { exportTurn } from './exports';
import { conservationTurn } from './conservation';
import { growthTurn } from './growth';
import { absentTurn, upkeepTurn } from './upkeep';
import { chargeProjectUpkeep } from './term';
import { writeShortfallForecast } from './fiscal-forecast';
import { compassResponse, electionRead } from './election';
import { scheduledDebtPrincipal } from '../core/turn';
import { publicTurnover, stateProvision } from '../core/control';
import { finishCourseEncounter, prepareCourseTurn } from './course';
import { finishChapterFourEncounter, prepareChapterFourTurn } from './chapter-four';
import { recordPalaceAttempt, securityTurn } from './security';
import { finishChapterFive, prepareChapterFive } from './chapter-five';
import { debtCrisisFired, finishDebtCrisis } from './debt-crisis';
import { outputShock } from './chapter-five';
import { hold, holdOpinion } from './standing';
import { TUNING } from '../core/tuning';
import { finishChapterSixEncounter, prepareChapterSixTurn } from './chapter-six';
import { finishRecordEncounter, prepareRecordTurn } from './record';
import { benchesStep } from './benches';
import { rememberHighs, settleAchievements } from './achievements';
import { regionalBargains } from './bargaining';
import { finishPresidency, preparePresidency } from './presidency';
import { integrityStep, integrityTurn } from './integrity';
import type { Scene, Prose } from '../scene/types';

const terminalEpilogues: Record<string, string> = {
  fatal: 'term-memorial',
  war: 'term-strait-bulletin',
};

export function termEpilogue(ending: string): string {
  return terminalEpilogues[ending] ?? 'term-epilogue';
}

export function prepareStoryTurn(state: GameState): void {
  const flags = state.flags;
  // Lara's course, the tone of the voice, the per-project state and the skip routes of chapter 3 (course.ts)
  prepareCourseTurn(state);
  prepareChapterFourTurn(state);
  // how much the state really provides (core/control.ts): read by the strike and vigil meters and by the household
  if (state.chapter >= 3 && !flags.term_ending) flags.state_provision = stateProvision(state);
  // what passes through the Treasury because the state owns and provides (core/control.ts publicTurnover), in whole
  // billions a turn: read by Fontes at the record review (7.1), who says why it is not money to spend
  if (state.chapter >= 3 && !flags.term_ending) flags.public_turnover = Math.round(publicTurnover(state));
  // the cash forecast at the flows already committed (fiscal-forecast.ts, BAL-02 experiment A): data for the scenes
  writeShortfallForecast(state);
  // the cartel arc: an open war, the cartels' order, the toll (security.ts)
  securityTurn(state);
  // graft drifts toward where it rests; a scandal above what is still in sight fades (integrity.ts)
  preparePresidency(state);
  integrityTurn(state);
  // chapter 5: the Tabernacle's reach, the skip routes, the partner's advance (chapter-five.ts)
  prepareChapterFive(state);
  prepareChapterSixTurn(state);
  // side-demands of the benches: a list left unanswered was just counted as broken (chapter-six.ts)
  benchesStep(state);
  // the Capital Party's platform, earned in office: a district settlement its members can cite (the private list or
  // the published one), the state revenue rule and the veto on separable lines
  if (state.chapter === 8 && state.turn === 1 && (flags.term_districts === 'private' || flags.term_districts === 'public') &&
      flags['constitution.finance'] === 'retention' && flags['constitution.veto'] === 'line_item') {
    flags.cp_nomination_platform = true;
  }
  // the read of the race, in words: from the second reading (5.2) to election night, and once more when the term
  // ends early so its epilogue does not read empty values. It includes what a campaign stop can claim in each state.
  if (state.chapter > 5 || (state.chapter === 5 && state.turn >= 2) || flags.term_ending) electionRead(state);
  // what the record shows, the skip routes of chapter 7 and the small rules of the last turns (record.ts)
  prepareRecordTurn(state);
  if (flags.tekoku_heritage_due === state.turnIndex && !flags.tekoku_external_jurisdiction &&
      (flags.tekoku_heritage === 'festival' || flags.tekoku_heritage === 'museum')) {
    flags.tekoku_heritage_delivered = flags.tekoku_heritage;
  }
  if (flags.celia_neighbour_due === state.turnIndex) flags.celia_neighbours = true;
  if (state.chapter === 4 && state.turn === 2 && flags.anticorruption_formed) flags.centre_audit_substantiated = true;
  if (flags.centre_audit_reply_due === state.turnIndex) flags.centre_audit_reply_ready = true;
  if (flags.communion_service_revision_due === state.turnIndex &&
      flags.communion_service_authorized && flags.communion_service_appropriated) {
    flags.communion_service_revised_ready = true;
  }
  if (flags.communion_service_start_due === state.turnIndex && flags.communion_service_scope !== undefined) {
    flags.communion_service_operating = flags.communion_service_scope;
  }
  // Sugar Bay. Count working kitchens, not invitations, votes or funding promises.
  // The two ledgers can describe the same parish lunch. Take the wider coverage
  // once. A delivery receipt extends the funded service to housebound residents.
  if (!flags.term_ending && (flags.communion_service_operating || flags.faith_table)) {
    const kitchens = flags.communion_service_operating;
    const parish = kitchens === 'two_kitchens' ? 1 : kitchens === 'market_kitchen' ? 0.5 : 0;
    const table = flags.faith_table;
    const paid = table === 'direct' || table === 'municipal';
    const deliveries = paid && (flags.meal_receipt === 'runner' || flags.meal_receipt === 'return');
    const coverage = paid ? 1.25 : table === 'common' ? 1 : table === 'open' ? 0.75 : 0;
    const boxes = flags.meal_route === 'bend' ? 0.9 : flags.meal_route === 'estate' ? 0.4 : 0;
    hold(state, 'meal_service', 'mognagna', 'health', Math.max(parish, coverage) + (deliveries ? 0.5 : boxes));
  }
  if ((state.chapter > 3 || (state.chapter === 3 && state.turn >= 2)) &&
      flags.civic_pilot_requested && !flags.civic_pilot_operating && !flags.civic_pilot_stalled) {
    if (storyRoll(state, 'municipal_transport_pilot') < 0.25) flags.civic_pilot_stalled = true;
    else flags.civic_pilot_operating = true;
  }
  if (flags.civic_commencement_due === state.turnIndex) flags.civic_right_in_force = true;
  if (flags.mognagna_arrivals_due === state.turnIndex) {
    if (flags.mognagna_arrivals === 'approved') {
      flags.mognagna_arrival_result = flags.tekoku_external_jurisdiction ? 'awaiting_authority' : 'confirmed';
      if (flags.mognagna_arrival_result === 'confirmed') {
        // the arrivals share Tekoku's clinics and its rents: the two inputs move, living conditions follow
        applyEffect(state, { type: 'region', regions: ['tekoku'], index: 'health', delta: -2 });
        applyEffect(state, { type: 'region', regions: ['tekoku'], index: 'household', delta: -2 });
      }
    }
    if (flags.mognagna_arrivals === 'repairs') flags.mognagna_repair_result = 'operating';
  }
  if (flags.fiscal_reimbursement === 'ordered' && flags.fiscal_reimbursement_due === state.turnIndex) {
    flags.fiscal_reimbursement = 'paid';
  }
  if (flags.rail_export_order === 'reserved' || flags.rail_export_order === 'shared') {
    // waiting for a berth is slow, not permanent: the port assigns one three turns after the decision
    if (flags.rail_export_port_decision === 'wait' && typeof flags.rail_export_berth_due !== 'number') flags.rail_export_berth_due = state.turnIndex + 3;
    if (typeof flags.rail_export_berth_due === 'number' && state.turnIndex >= flags.rail_export_berth_due) flags.rail_export_berth_assigned = true;
    flags.rail_export_suspended = Boolean(flags.strike_unresolved && !flags.rail_export_port_clearance && !flags.rail_export_berth_assigned);
    if (!flags.term_ending && !flags.rail_export_suspended && typeof flags.rail_export_dispatch_due === 'number' &&
        flags.rail_export_dispatch_due <= state.turnIndex) {
      flags.rail_export_dispatched = true;
    }
  }
  regionalBargains(state);
  conservationTurn(state);
  if (!flags.term_ending) { upkeepTurn(state); absentTurn(state); growthTurn(state); chargeProjectUpkeep(state); }
  if (!flags.term_ending) {
    exportTurn(state);
    deliveryTurn(state);
  }
  if (!flags.term_ending) compassResponse(state);
  if (state.chapter >= 2) flags.personal_balance ??= 6;
  if (flags.personal_sale_due === state.turnIndex && !flags.personal_sale_received) {
    flags.personal_balance = Number(flags.personal_balance ?? 0) + 8;
    flags.personal_sale_received = true;
  }
  if (state.chapter >= 4 && (flags.civic_pilot_operating || flags.civic_rules_published || flags.civic_right_in_force)) {
    flags.veldra_public_debate = true;
  }
  if (state.chapter >= 5 && flags.veldra_public_debate && !flags.veldra_council_result) {
    const publicPosition = flags.veldra_statement_published ? flags.veldra_name_position : undefined;
    const influence = publicPosition === 'support' ? 0.1 : publicPosition === 'oppose' ? -0.1 : 0;
    const result = storyRoll(state, 'veldra_council') + influence;
    if (result < 0.4) {
      flags.veldra_council_result = 'failed';
      flags.veldra_name_failed = true;
    } else if (result < 0.6) {
      flags.veldra_council_result = 'held';
      flags.veldra_name_held = true;
    } else {
      flags.veldra_council_result = 'passed';
      flags.veldra_registry_due = state.turnIndex + 1;
    }
  }
  if (flags.veldra_registry_due === state.turnIndex) flags.veldra_name_effective = true;
  if (state.chapter >= 2 && flags.mother_visit_next_month) {
    flags.mother_opening_visit ??= state.completedScenes.includes('p1-tamarin') ? 'kept' : 'missed';
  }
  if (flags.livia_departure_due === state.turnIndex) flags.acting_chief_of_staff = true;
  const liviaCivicRecord = flags.civic_pilot_operating || flags.civic_right_in_force;
  if (state.chapter >= 8 && !flags.livia_ballot_status && (state.actors.opp?.seats ?? 0) > 0 &&
      (liviaCivicRecord || flags['initiative.coalition_office'])) {
    const roll = storyRoll(state, 'opp_leadership');
    const support = (liviaCivicRecord ? 0.2 : 0) + (flags['initiative.coalition_office'] ? 0.2 : 0);
    flags.opp_ballot_result ??= roll < 0.1 ? 'withdrawn' : roll < 0.25 ? 'deferred' : roll < 0.45 + support ? 'livia' : 'other_candidate';
    flags.livia_ballot_status = flags.opp_ballot_result === 'livia' ? 'elected' : flags.opp_ballot_result;
    if (flags.opp_ballot_result === 'livia') {
      flags.opp_party_leader = 'livia';
      flags.livia_departure_signed = true;
      flags.livia_departure_due = state.turnIndex;
      flags.acting_chief_of_staff = true;
    }
  }
  if (flags.archive_military_release_due === state.turnIndex) {
    flags.archive_military_registers_open = true;
    flags.voss_resigned = true;
  }
  if ((state.chapter > 6 || (state.chapter === 6 && state.turn > 1)) &&
      flags.great_project2 === 1 && !flags.project2_awarded && !flags.taua_second_scope) {
    flags.taua_second_scope = 'unreviewed';
    flags.project2_held = true;
  }
  if (flags.tobacco_commencement === state.turnIndex) flags.tobacco_rules_effective = true;
  if (state.chapter >= 6 && !flags.cp_wing_record &&
      (flags.cp_agriculture_dispute || flags.tobacco_draft_action === 'seek_support') &&
      (state.actors.cp?.seats ?? 0) >= 2) {
    const roll = storyRoll(state, 'capital_wing');
    const consultation = flags.cp_agriculture_response;
    const stay = consultation === 'full_bench' ? 0.75 : consultation === 'signed_proposal' ? 0.55 : 0.35;
    const fffOffer = flags.fff_cp_offer && state.actors.fff;
    const destination = roll < stay ? undefined : fffOffer && roll >= 0.8 ? 'fff' : 'independents';
    flags.cp_wing_record = destination === 'independents' ? 'independent' : destination ?? 'stayed';
    if (destination && state.actors[destination]) {
      applyEffect(state, { type: 'actor', actor: 'cp', stat: 'seats', delta: -2 });
      applyEffect(state, { type: 'actor', actor: destination, stat: 'seats', delta: 2 });
      flags.cp_wing_registered = flags.cp_wing_record;
      // a party that lost a wing is a weaker party: its capacity rests lower (the vote reads it, election.ts)
      applyEffect(state, { type: 'actor', actor: 'cp', stat: 'capacity', delta: TUNING.wingLeft, rv: true });
    }
  }
  if (state.chapter >= 5 && flags.ibicui_port_rota === 'pending') flags.ibicui_port_rota = 'settled';
  if (state.chapter >= 8 && flags.amanda_lunch === 'agreed') flags.amanda_lunch = 'missed';
  if (state.chapter >= 7) {
    flags.arenza_election_certified ??= storyRoll(state, 'arenza_election') < 0.5 ? 'arguedas' : 'leiva';
    if (state.chapter > 7 || state.turn >= 2) flags.arenza_government = flags.arenza_election_certified;
  }
  if (flags.arenza_charter_exchange_due === state.turnIndex) flags.arenza_charter_in_force = true;
  if (flags.vassel_accession_due === state.turnIndex) flags.vassel_member = true;
  const tekoku = state.regions.tekoku;
  if (tekoku && state.chapter === 6 && state.turn === 1 && flags.tekoku_representation_answer === 'deferred' && tekoku.approval <= 20) {
    flags.tekoku_joint_board_suspended = true;
  }
  if (tekoku && state.chapter >= 7 && flags.tekoku_status_talks && !flags.tekoku_assembly_return) {
    const sustained = tekoku.approval <= 20 && (tekoku.stability <= 70 || flags.tekoku_joint_board_suspended);
    const { mondrath } = state.countries;
    if (flags.tekoku_status_talks === 'powers' && (tekoku.approval <= 30 || flags['constitution.authority'] === 'state')) {
      flags.tekoku_assembly_return = 'federal';
    } else if (flags.tekoku_status_talks === 'separation' && sustained) {
      const unionConsent = mondrath && mondrath.relation <= -6 && mondrath.military >= 40;
      flags.tekoku_assembly_return = unionConsent ? 'union' : 'independent';
    } else if (flags.tekoku_status_talks === 'rejected' && sustained) {
      flags.tekoku_assembly_return = 'contested';
    } else {
      flags.tekoku_assembly_return = 'services';
    }
  }
  if (flags.tekoku_agreement_due === state.turnIndex) {
    if (flags.tekoku_status_notice === 'federal_signed') {
      flags.tekoku_federal_settlement_effective = true;
      delete flags.tekoku_joint_board_suspended;
    }
    if (flags.tekoku_status_notice === 'separation_signed' &&
        (flags.tekoku_assembly_return === 'independent' || flags.tekoku_assembly_return === 'union')) {
      flags.tekoku_external_jurisdiction = flags.tekoku_assembly_return;
    }
  }
  if (flags.mognagna_title && !flags.mognagna_title_resolution &&
      (flags.mognagna_title_due === state.turnIndex ||
        (flags.mognagna_title_due === undefined && (state.chapter > 7 || (state.chapter === 7 && state.turn >= 3))))) {
    flags.mognagna_title_resolution = flags.mognagna_title === 'hearings' ? 'heard'
      : flags.mognagna_title === 'voluntary' ? 'registered' : 'held';
  }
  if (flags.mognagna_title_water_due === state.turnIndex && flags.mognagna_title_water === 'referred') {
    flags.mognagna_title_water = ['municipal', 'state', 'shared'].includes(String(flags.mognagna_route)) ? 'served' : 'waiting';
  }
  if (state.chapter === 6 && state.turn >= 2 && flags.fiscal_payment_instruction === 'revised_terms_requested') {
    flags.fund_deferral_offer ??= scheduledDebtPrincipal(state);
  }
  if (flags.regional_water === 'funded' && flags.regional_water_due === state.turnIndex) {
    flags.regional_water = 'delivered';
    // water in the taps of the forty towns is health
    applyEffect(state, { type: 'region', regions: ['mognagna'], index: 'health', delta: 8 });
  }
  if (flags.fiscal_relief_order === 'seed' && flags.fiscal_relief_due === state.turnIndex) {
    flags.fiscal_relief_delivered = 'seed'; // Crop only. No second round of food or its immediate relief.
  }
  if (!flags.fiscal_relief_delivered && flags.fiscal_relief_due === state.turnIndex &&
      (flags.fiscal_relief_order === 'food' || flags.fiscal_relief_order === 'food_and_seed')) {
    flags.fiscal_relief_delivered = flags.fiscal_relief_order;
    applyEffect(state, { type: 'region', regions: ['mognagna'], index: 'approval', delta: 1 });
    applyEffect(state, { type: 'region', regions: ['mognagna'], index: 'stability', delta: 1 });
  }
  if (state.chapter >= 6 && (flags.fiscal_relief_delivered === 'food_and_seed' || flags.fiscal_relief_delivered === 'seed') && !flags.fiscal_relief_seed_planted) {
    flags.fiscal_relief_seed_planted = true;
    // the seed is next season's harvest: household income
    applyEffect(state, { type: 'region', regions: ['mognagna'], index: 'household', delta: 4 });
  }
  if (flags.celia_call_status === 1 && (state.chapter > 5 || (state.chapter === 5 && state.turn > 1))) {
    flags.celia_call_status = 3;
  }
  regionalBargains(state); // late registration, water service and completed works
  rememberHighs(state);
}

export function finishStoryEncounter(state: GameState, id: string): void {
  const flags = state.flags;
  finishPresidency(state, id);
  // what a scene spent shows in the forecast the same turn (fiscal-forecast.ts, BAL-03)
  writeShortfallForecast(state);
  finishDeliveryDecision(state, id);
  finishCourseEncounter(state, id);
  finishChapterFourEncounter(state, id);
  finishChapterFive(state, id);
  finishDebtCrisis(state, id);
  finishChapterSixEncounter(state, id);
  regionalBargains(state);
  // side-demands accepted in the benches' rooms become debts; an answered list settles each of them (benches.ts)
  benchesStep(state);
  // a deed recorded in the scene counts at once; a new exposure is an event (integrity.ts)
  integrityStep(state);
  if (id === 'region-tekoku-library' && (flags.tekoku_heritage === 'festival' || flags.tekoku_heritage === 'museum')) {
    flags.tekoku_heritage_due = state.turnIndex + 1;
  }
  if (id === 'p3-celia-ill' && flags.celia_neighbour_request) flags.celia_neighbour_due = state.turnIndex + 1;
  if (id === 'party-fff-centre' &&
      (flags.centre_audit_referral === 'referred' || flags.centre_audit_referral === 'evidence_requested')) {
    flags.centre_audit_reply_due = state.turnIndex + 1;
  }
  if (id === 'party-fff-centre' && flags.communion_service_decision === 3) {
    flags.communion_service_revision_due = state.turnIndex + 1;
  }
  if ((id === 'party-fff-centre' || id === 'party-fff-service-reply') && flags.communion_service_scope) {
    flags.communion_service_start_due = state.turnIndex + 1;
  }
  if (id === 'party-civic-record' && flags.civic_commencement_notice && flags['vote.civic_submissions'] === 'passed') {
    flags.civic_commencement_due = state.turnIndex + 1;
  }
  if (id === 'region-mognagna-arrivals' && (flags.mognagna_arrivals === 'approved' || flags.mognagna_arrivals === 'repairs')) {
    flags.mognagna_arrivals_due = state.turnIndex + 1;
  }
  if (id === 'fiscal-senate-correction' && flags.fiscal_reimbursement === 'ordered') {
    flags.fiscal_reimbursement_due = state.turnIndex + 1;
  }
  if (id === 'term-export-order' && (flags.rail_export_order === 'reserved' || flags.rail_export_order === 'shared')) {
    flags.rail_export_dispatch_due = state.turnIndex + 1;
  }
  if (id === 'personal-declaration' && flags.personal_sale_authorized) flags.personal_sale_due = state.turnIndex + 1;
  if (id === 'institution-archive-reply' && flags.archive_military_release_ordered) {
    flags.archive_military_release_due = state.turnIndex + 1;
  }
  if (id === 'term-epilogue' && flags.celia_clinic_commitment === 'promised') flags.celia_clinic_commitment = 'missed';
  if (flags.livia_departure_signed && flags.livia_departure_due === undefined) {
    flags.livia_departure_due = state.turnIndex + 1;
  }
  if (id === 'term-hearing' && flags.hearing_answered && !flags.term_ending) flags.hearing_review_due = state.turnIndex + 1;
  finishRecordEncounter(state, id);
  if (flags.term_ending) settleAchievements(state);
  else rememberHighs(state);
  if (id === 'term-regional-water' && flags.regional_water === 'funded') flags.regional_water_due = state.turnIndex + 1;
  if (id === 'fiscal-relief-order' && (flags.fiscal_relief_order === 'seed' || flags.fiscal_relief_order === 'food' || flags.fiscal_relief_order === 'food_and_seed')) {
    flags.fiscal_relief_due = state.turnIndex + 1;
  }
  if (id === 'fiscal-bank-reply' && flags.fiscal_bank_instruction === 'signed_deferral') {
    flags.fund_deferral_turn = state.turnIndex;
    flags.fund_deferred_principal = flags.fund_deferral_offer ?? 0;
    state.nation.debt = (state.nation.debt ?? 0) + 1;
  }
  if (id === 'diplomacy-arenza-charter' && flags.arenza_charter_decision === 'ratified') {
    flags.arenza_charter_exchange_due = state.turnIndex + 1;
  }
  if (id === 'diplomacy-vassel-accession' && flags.vassel_accession_decision === 'consent') {
    flags.vassel_accession_due = state.turnIndex + 1;
  }
  if (id === 'region-tekoku-office-notice' &&
      (flags.tekoku_status_notice === 'federal_signed' || flags.tekoku_status_notice === 'separation_signed')) {
    flags.tekoku_agreement_due = state.turnIndex + 1;
  }
  if (id === 'region-mognagna-land-register' && flags.mognagna_title) flags.mognagna_title_due = state.turnIndex + 2;
  if (id === 'region-mognagna-title-report' && flags.mognagna_title_water === 'referred') {
    flags.mognagna_title_water_due = state.turnIndex + 1;
  }
  if (id === 'institution-tobacco-vote' && flags['vote.tobacco_public_health'] === 'passed') {
    flags.tobacco_commencement = state.turnIndex + (flags.tobacco_draft_action === 'cost_transition' ? 2 : 1);
  }
}

export function recordStoryCrises(state: GameState, fired: readonly string[]): void {
  // the debt crisis: its one shock (debt-crisis.ts); what lasts is the debt meter's
  debtCrisisFired(state, fired);
  // the palace chain: one survival counter (security.ts; the armed-forces dossier owns the rule)
  if (fired.some(id => id.startsWith('palace_incident'))) recordPalaceAttempt(state);
  // how many crises the term has met: the Senate reads the newspapers (content/crises.json, `legitimacy`)
  const counted = fired.filter(id => !id.startsWith('palace_incident') && id !== 'legitimacy' && id !== 'civilian_authority');
  if (counted.length) state.flags.crises_met = Number(state.flags.crises_met ?? 0) + counted.length;
  // the day a crisis fires (TUNING.crisisDay): output and order take a shock in every state and come back; what
  // stays is that the business sector's opinion rests a little lower for each crisis the term has met
  const C = TUNING.crisisDay;
  for (const id of counted) {
    outputShock(state, C.output);
    // the debt crisis carries its own shock to order (debt-crisis.ts)
    if (id !== 'debt_crisis') applyEffect(state, { type: 'region', regions: 'all', index: 'stability', delta: C.stability });
  }
  if (counted.length) {
    const met = Number(state.flags.crises_met ?? 0);
    holdOpinion(state, 'crises', 'business', C.confidence * met);
    for (const region of Object.keys(state.regions)) hold(state, 'crises', region, 'stability', Math.max(-C.orderCap, C.order * met));
  }
  settleAchievements(state);
}

export function withCurrentOfficeholders(scene: Scene, actingChief: boolean, actingDefense: boolean): Scene {
  const speech = (prose: Prose): Prose => {
    if (actingChief && (prose.speaker === 'Livia Harvan' || prose.speaker === 'Livia')) {
      return { ...prose, speaker: 'Acting Chief of Staff' };
    }
    if (actingDefense && prose.speaker === 'Aldric Voss') {
      return { ...prose, speaker: 'Acting Defense Minister' };
    }
    return prose;
  };
  return {
    ...scene,
    meta: {
      ...scene.meta,
      portraits: scene.meta.portraits.filter(id => !(actingChief && id === 'livia') && !(actingDefense && id === 'voss')),
    },
    beats: scene.beats.map(beat => ({ ...beat, steps: beat.steps.map(step => {
      if (step.type === 'prose') return { ...step, prose: speech(step.prose) };
      if (step.type === 'choices') return { ...step, choices: step.choices.map(choice => ({ ...choice, after: choice.after.map(speech) })) };
      return step;
    }) })),
  };
}
