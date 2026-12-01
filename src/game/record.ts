// What the record shows (chapters 7 and 8): the words the late scenes, the last address and the epilogue read.
// Nothing here changes the count. Every value is a plain word in a flag; none of them is shown as a number.
//   record.abroad            foreignStance(): bloc / federation / zharan / limited / dependent / balanced
//   record.abroad.stage      how far the regional partnership went (0 to 3); record.abroad.mondrath: the addendum
//   record.economy_direction state / mixed / market / none        record.economy_outcome  growth / stagnation / contraction
//   record.democracy         strengthened / held / eroded / crisis_survived
//   record.corruption        clean / mixed / scandal / captured   record.social  broad / limited / deteriorated
//   record.security          gains / mixed / persistent / severe  record.cartels both / one / dominance / won / war / accommodated / active
//   record.debt              less / same / more (against the balance she found)   record.debt_holder  who holds it
//   record.personal          lara_course_locked ?? lara_course
// Also here: the skip routes of chapter 7, the case lists' resolution, and the small engine rules of the last turns.
import crisisData from '../../content/crises.json';
import type { GameState } from '../core/types';
import { ELECTION_TUNING, corruptionUnits, exposure, submission, submissionParts, termRecord } from './election';

export type ForeignStance = 'bloc' | 'federation' | 'zharan' | 'limited' | 'dependent' | 'balanced';

export const RECORD_TUNING = {
  /** degrees of submission from which the country is `dependent` */
  dependentFrom: 7,
  /** one power's relation ahead of the other's by this much, with at least `alignedConcessions` degrees conceded to it */
  alignedLead: 4,
  alignedConcessions: 3,
  /** at most this much submission, and no foreign money on the works, is the quiet position (`limited`) */
  limitedMax: 1,
  /** the balance counts as `less` / `more` than the one she found beyond this share of it */
  debtBand: 0.1,
  /** what "pay down" at the late Treasury sitting takes off the principal (the scene charges the same amount) */
  paydown: 60,
  /** the case lists: cartel capacity below which a backed investigation dismantles its organisation */
  caseBoth: 40,
  caseOne: 55,
  /** informants kept in place, or a foreign power's cooperation, raise both bars by this much */
  caseHelp: 5,
  /** the Faith and Family Front favours Solano by default (author, 1 December 2026): when nobody settled an
   *  endorsement with it, its pastors read his name unless Lara actively allied with it. The Front starts the term
   *  at -2, so an opinion at or above this line means she dealt with it and gave it something. */
  faithAllied: 0,
};

const n = (value: unknown): number => (typeof value === 'number' ? value : value === true ? 1 : 0);
const done = (state: GameState, id: string) => state.completedScenes.includes(id);
const reached = (state: GameState, chapter: number, turn: number) => state.chapter > chapter || (state.chapter === chapter && state.turn >= turn);

/** How far the partnership with the neighbours went: 1 the commission with Arenza, 2 the charter in force, 3 Vassel inside. */
export function partnershipStage(state: GameState): number {
  const f = state.flags;
  if (typeof f.partnership_stage === 'number') return f.partnership_stage;
  return f.vassel_member ? 3 : f.arenza_charter_in_force ? 2 : f.arenza_terms === 'signed' ? 1 : 0;
}

/** Money or works a great power already has in the country (beyond the inherited Fund loan). */
function foreignMoney(state: GameState): boolean {
  const f = state.flags;
  return Boolean(f.zharan_financing || f.zharan_in_ibira || f.rail_equipment_loan_drawn || f.debt_creditor === 'zharan' || f.debt_creditor === 'federation'
    || f.tech_partner === 'federation' || f.tech_partner === 'zharan' || f['security_coop.federation'] || f['security_coop.zharan']
    || f.zharan_port === 'lease' || f.export_agreement === 'concession');
}

/**
 * The one foreign verdict of the term (great-powers dossier; draft 2 D). A position, not a grade: the quiet president
 * who signed nothing is `limited`, the one who dealt with both and belongs to neither is `balanced`.
 */
export function foreignStance(state: GameState): ForeignStance {
  const t = RECORD_TUNING;
  const parts = submissionParts(state);
  if (submission(state) >= t.dependentFrom) return 'dependent';
  const federation = state.countries.federation?.relation ?? 0, zharan = state.countries.zharan?.relation ?? 0;
  if (parts.zharan >= t.alignedConcessions && zharan - federation >= t.alignedLead) return 'zharan';
  if (parts.federation >= t.alignedConcessions && federation - zharan >= t.alignedLead) return 'federation';
  if (partnershipStage(state) >= 2) return 'bloc';
  return submission(state) <= t.limitedMax && !foreignMoney(state) ? 'limited' : 'balanced';
}

/** The Mondrath addendum, a separate output: said after whichever stance applies. */
export function mondrathTension(state: GameState): boolean {
  const f = state.flags;
  return (state.countries.mondrath?.relation ?? 0) <= -5 || f.strait_outcome === 'standoff' || f.strait_outcome === 'conceded';
}

/** Who owns and who is taxed, counted from decisions (never from the compass). */
function economyDirection(state: GameState): 'state' | 'mixed' | 'market' | 'none' {
  const f = state.flags;
  let market = (f.tax_reformed === 2 ? 1 : 0) + (f.export_agreement === 'concession' ? 1 : 0);
  let statist = f.tax_reformed === 1 ? 1 : 0;
  for (const [key, value] of Object.entries(f)) {
    if (!/^control\.[a-z0-9_]+$/.test(key)) continue;
    if (value === 'private') market++;
    else if (value === 'state') statist++;
  }
  if (!market && !statist) return 'none';
  if (market >= 2 && market > statist) return 'market';
  if (statist >= 2 && statist > market) return 'state';
  return 'mixed';
}

/** The cartels' order stands: Lara left it ("Leave it as it is"), or its crisis fired and the town was not taken back
 *  (`dominance_retaken`, written by both "take it back" answers of `term-cartel-dominance`). */
export function cartelOrderStands(state: GameState): boolean {
  const f = state.flags;
  return Boolean(f.cartel_dominance || (f.crisis_cartel_dominance && !f.dominance_retaken));
}

function cartelsRecord(state: GameState): string {
  const f = state.flags;
  const gone = [f.rt_status, f.bp_status].filter(status => status === 'dismantled').length;
  if (gone === 2) return 'both';
  if (cartelOrderStands(state)) return 'dominance';
  if (gone === 1) return 'one';
  // the war's state is `cartel_war` (src/game/security.ts): true while it lasts, 'won', or 'truce' (an accommodation)
  if (f.cartel_war === 'won') return 'won';
  if (f.cartel_war === true || (f.crisis_cartel_war && f.cartel_war === undefined)) return 'war';
  if (f.rt_status === 'accommodated' || f.bp_status === 'accommodated' || n(f.cartel_accommodation) >= 1) return 'accommodated';
  return 'active';
}

/** Written from 7.1 on at the start of every turn, and whenever the term has ended, so no late scene reads an empty value. */
export function sphereRecord(state: GameState): void {
  const f = state.flags;
  const record = termRecord(state);
  f['record.abroad'] = foreignStance(state);
  f['record.abroad.stage'] = partnershipStage(state);
  if (mondrathTension(state)) f['record.abroad.mondrath'] = true; else delete f['record.abroad.mondrath'];
  f['record.economy_direction'] = economyDirection(state);
  f['record.economy_outcome'] = record.gdpPct >= ELECTION_TUNING.economyReference ? 'growth' : record.gdpPct >= 0 ? 'stagnation' : 'contraction';
  const eroded = f['constitution.immunity'] === 'president' || f['constitution.immunity'] === 'both' || f.press_pressured || f.files_outcome === 'sealed' || f.own_file === 'suppressed';
  const strengthened = f.civic_right_in_force || f.archive_military_registers_open || f.files_outcome === 'opened' || f['constitution.emergency'] === 'review'
    || f['constitution.emergency'] === 'restricted' || f['constitution.service'] === 'merit';
  f['record.democracy'] = f.authority_survived ? 'crisis_survived' : eroded && !strengthened ? 'eroded' : strengthened && !eroded ? 'strengthened' : 'held';
  f['record.corruption'] = n(f.corruption) >= 4 || cartelOrderStands(state) ? 'captured'
    : exposure(state) >= 0.5 && corruptionUnits(state) > 0 ? 'scandal'
    : n(f.corruption) === 0 && !n(f.lara_benefit) ? 'clean' : 'mixed';
  f['record.social'] = record.col >= ELECTION_TUNING.promiseCol ? 'broad' : record.col < 0 ? 'deteriorated' : 'limited';
  const cartels = cartelsRecord(state);
  f['record.cartels'] = cartels;
  f['record.security'] = cartels === 'dominance' || n(f.palace_attempts) >= 2 || f.tekoku_assembly_return === 'contested' ? 'severe'
    : cartels === 'war' ? 'persistent' : cartels === 'both' || cartels === 'one' || cartels === 'won' ? 'gains' : 'mixed';
  const found = n(f['baseline.debt']), balance = state.nation.debt ?? 0;
  f['record.debt'] = balance < found * (1 - RECORD_TUNING.debtBand) ? 'less' : balance > found * (1 + RECORD_TUNING.debtBand) ? 'more' : 'same';
  f['record.debt_holder'] = f.debt_default ? 'default' : f.debt_repudiated ? 'repudiated'
    : f.debt_creditor === 'zharan' || f.debt_creditor === 'federation' ? f.debt_creditor : f.debt_bonds ? 'savers' : 'fund';
  f['record.personal'] = typeof f.lara_course_locked === 'string' ? f.lara_course_locked : typeof f.lara_course === 'string' ? f.lara_course : 'open';
}

/**
 * Which paper opens the committee's request at 7.3 (`term-case`), written once at the start of that turn:
 * `bench` (the Avros bargain), `department` (Salgado's own file, handed over or still pending) or `press` (a published
 * story about Lara's own gain). Unset: no case. One fact, one flag: the scene's gate and its opening lines read it.
 */
export function caseSource(state: GameState): 'bench' | 'department' | 'press' | undefined {
  const f = state.flags;
  if (f.crisis_avros && (f.avros_outcome === 3 || n(f.corruption) >= 3)) return 'bench';
  if (f.own_file === 'cooperate' || f.own_file === 'pending') return 'department';
  if (f.press_story === 'published' && n(f.lara_benefit) > 0) return 'press';
  return undefined;
}

/**
 * The case lists (7.2, `term-case-lists`), resolved once: what became of the Red Tree (`rt_status`) and the Piranhas
 * (`bp_status`): dismantled / active / stronger / accommodated. An organisation falls only when its investigation was
 * backed and the cartels are weak enough; one that was backed by the government, or that rules where it stands, ends
 * the term stronger; a deal that continues is an accommodation. Doing nothing leaves both active.
 */
export function resolveCaseLists(state: GameState): void {
  const f = state.flags, t = RECORD_TUNING;
  if (f.rt_status || f.bp_status) return;
  const choice = String(f.case_lists ?? 'hold');
  const capacity = state.actors.cartels?.capacity ?? 100;
  // what makes a file stand or fall by the same margin (`caseHelp`): informants kept in place or a foreign liaison,
  // and Kesht's eleven names from Porto Jari (`cartel_order_names`), raise the bar; a first year of thin files after an
  // understanding was withdrawn at 3.3 (`cartel_cases_late`) lowers it. Salgado and Kesht say each one in the scene.
  const help = (f.informants === 2 || f['security_coop.federation'] || f['security_coop.zharan'] ? t.caseHelp : 0)
    + (f.cartel_order_names ? t.caseHelp : 0) - (f.cartel_cases_late ? t.caseHelp : 0);
  const dominance = cartelOrderStands(state);
  const status = (id: 'tree' | 'piranhas'): string => {
    if (choice === 'accommodation') return 'accommodated';
    if (dominance || f.cartel_backed === id) return 'stronger';
    const targeted = choice === 'both' || choice === id;
    const bar = (choice === 'both' ? t.caseBoth : t.caseOne) + help;
    // a war that was won leaves nothing standing behind a backed investigation (cartels dossier, review round 2)
    if (targeted && (capacity < bar || f.cartel_war === 'won')) return 'dismantled';
    return 'active';
  };
  f.rt_status = status('tree');
  f.bp_status = status('piranhas');
}

/** At the start of every turn (one line in prepareStoryTurn). `crises`: the crisis table, for the brain-drain threshold. */
export function prepareRecordTurn(state: GameState, crises: readonly { id: string; threshold: number }[] = crisisData as { id: string; threshold: number }[]): void {
  const f = state.flags;
  f['baseline.debt'] ??= state.nation.debt ?? 0;
  if (f.term_ending) { sphereRecord(state); return; }
  // 7.2: what the unplayed meetings of 7.1 leave behind
  if (reached(state, 7, 2)) {
    // the hub's first class opens in borrowed rooms when nobody decided otherwise (education dossier)
    if ((f['project.2'] === 'awarded' || f['project.2'] === 'operating') && !f.hub_intake) f.hub_intake = 'reduced';
    // the creditor acts on its own terms when Lara did not receive it (great-powers dossier)
    if (creditorCollects(state) && !done(state, 'term-treasury-late') && !f.creditor_answer) f.creditor_answer = 'default';
  }
  // 7.3: the committee's request, if any paper opens one
  if (state.chapter === 7 && state.turn === 3 && !f.case_source) {
    const source = caseSource(state);
    if (source) f.case_source = source;
  }
  if (reached(state, 8, 1)) {
    // an unanswered request does not make the case vanish: the hearing goes ahead without the government's records
    if (f.case_source && !done(state, 'term-case') && !f.hearing_requested) {
      f.hearing_requested = true;
      f.hearing_records = 'withheld';
    }
    // the families' petition was never answered (armed-forces dossier): the file is still waiting
    f.files_outcome ??= 'waiting';
    // Strawberry: the brain-drain meter stood over its threshold and its scene never came (draft 2 B)
    const drain = crises.find(crisis => crisis.id === 'brain_drain');
    const meter = state.crisis.brain_drain;
    if (drain && meter && !meter.fired && meter.meter >= drain.threshold && !f.strawberry_status) f.strawberry_status = 'leaving';
  }
  // 8.3: the Faith and Family Front's endorsement was never settled at 8.2: it favours Solano unless she allied with it (author, 1 December)
  if (reached(state, 8, 3) && !f.fff_endorses && !f.fff_endorsement_announced && !f.fff_endorsement_counteroffer
      && (state.actors.fff?.seats ?? 0) > 0 && (state.actors.fff?.loyalty ?? 0) < RECORD_TUNING.faithAllied) {
    f.fff_endorses = 'solano';
  }
  if (state.chapter >= 7) sphereRecord(state);
}

/** Whether a creditor comes to collect at 7.1 (the creditor face of `term-treasury-late`): the debt was refinanced,
 *  issued at home, repudiated or suspended at 5.1, or the Fund's sale list was accepted. */
export function creditorCollects(state: GameState): boolean {
  const f = state.flags;
  return Boolean(f.debt_creditor || f.fund_privatisation || f.debt_bonds || f.debt_repudiated || f.debt_default);
}

/** After every scene (one line in finishStoryEncounter). */
export function finishRecordEncounter(state: GameState, id: string): void {
  const f = state.flags;
  if (id === 'term-treasury-late' && f.treasury_kept === 'paydown' && !f.treasury_paydown_done) {
    // "pay down" pays whoever holds the debt; the scene has already taken the money from the Treasury
    f.treasury_paydown_done = true;
    state.nation.debt = Math.max(0, (state.nation.debt ?? 0) - RECORD_TUNING.paydown);
  }
  if (id === 'term-case-lists') resolveCaseLists(state);
  if (id === 'term-other-lectern' && !f.lectern_counted) {
    f.lectern_counted = true;
    // on the Capital Party ticket the third lectern is the Movement's candidate (`pm`): a correction is heard where he
    // is the one to beat, and a charge left unanswered feeds nobody's party popularity
    const main = f['record.main_rival'];
    const rival = main === 'lucas' || main === 'pm' ? main : 'solano';
    if (f.lectern_answer === 'correct') {
      // a correction is heard in the closest state where that rival is the one to beat (as the forum answer is)
      const closest = Object.values(state.regions).filter(region => f['record.closest.' + region.id]);
      const target = closest.find(region => f['record.main_rival.' + region.id] === rival) ?? closest[0];
      if (target) f['campaign.' + target.id] = n(f['campaign.' + target.id]) + 1;
    }
    if (f.lectern_answer === 'unanswered' && rival !== 'pm') {
      const key = 'popularity.' + (rival === 'lucas' ? 'cp' : 'nf');
      f[key] = n(f[key]) + 0.5;
    }
  }
  if (id === 'term-final-address' && f.address_asked && !f.address_counted) {
    // asking for the vote on a stated position is a modest campaign act, the same in every state
    f.address_counted = true;
    for (const region of Object.values(state.regions)) f['campaign.' + region.id] = n(f['campaign.' + region.id]) + 1;
  }
  if (id === 'term-delivery-late' && f.project_handover === 'unbuilt') f['legacy.handover'] = 'unbuilt';
  if (f.term_ending || state.chapter >= 7) sphereRecord(state);
}
