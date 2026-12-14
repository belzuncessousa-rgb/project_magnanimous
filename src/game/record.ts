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
//   record.vanguard          true when she governed as the Communist Vanguard asks (vanguardRecord); read by its selection
//   record.country           vanguard / welfare / market / balance: the kind of country she leaves (epilogue, `legacy.course`)
//   record.incoherent        true: who owns and who pays were decided in opposite directions, or bills are unpaid at the end
//   nf_line                  powers / south: which Front speaks in chapter 8 (from `nf_course`, written once at 8.1)
// Also here: the skip routes of chapter 7, the case lists' resolution, and the small engine rules of the last turns.
import crisisData from '../../content/crises.json';
import type { GameState } from '../core/types';
import { applyEffect } from '../core/effects';
import { TUNING } from '../core/tuning';
import { ELECTION_TUNING, submission, submissionParts, termRecord } from './election';
import { exposure, graft, graftSeen, paymentOnRecord } from './integrity';

export type ForeignStance = 'bloc' | 'federation' | 'zharan' | 'limited' | 'dependent' | 'balanced';

export const RECORD_TUNING = {
  /** degrees of submission from which the country is `dependent` */
  dependentFrom: 7,
  /** A damaged relationship needs an explicit rebuff as well as a negative score. */
  estrangedAt: -2,
  /** one power's relation ahead of the other's by this much, with at least `alignedConcessions` degrees conceded to it */
  alignedLead: 4,
  alignedConcessions: 3,
  /** at most this much submission, and no foreign money on the works, is the quiet position (`limited`) */
  limitedMax: 1,
  /** the balance counts as `less` / `more` than the one she found beyond this share of it */
  debtBand: 0.1,
  /** schooling: the country's average education against inauguration day (weighted by people). From `rose` points
   *  up the epilogue says the schools are better; from `fell` points down, that they are worse */
  education: { rose: 2, fell: 1 },
  /** what "pay down" at the late Treasury sitting takes off the principal (the scene charges the same amount) */
  paydown: 60,
  /** the case lists: cartel capacity below which a backed investigation dismantles its organisation */
  caseBoth: 40,
  caseOne: 55,
  /** informants kept in place, or a foreign power's cooperation, raise both bars by this much */
  caseHelp: 5,
  /** the Communist Vanguard's opinion from which "she empowered us" holds without a signature (the invitation's own line) */
  vanguardOpinion: 3,
};

/**
 * Whether Lara allied with the Faith and Family Front (author's decision D4, review round 2: an alliance is an ACT
 * inside the faith arc, not an opinion level; religion dossier, round 2, change 1). The Front favours Solano by
 * default: when no endorsement was settled, its pastors read his name at 8.3 unless one of these acts stands:
 * the endorsement announced (8.2), its coalition offer accepted (7.1), the pulpit tour with Pastor Baal (6.2), the
 * door kept open to Pastor Muul at the vigil (`muul_bridge`), the donations clause withdrawn for its votes
 * (`fff_deal`, 5.3), or a concession to the churches that was not withdrawn afterwards (`faith_concession`).
 * Its opinion of her is not read: Celia's photograph and a festival speech are not an alliance.
 */
export function faithAllied(state: GameState): boolean {
  const f = state.flags;
  const concession = Boolean(f.faith_concession) && f.faith_concession !== 'withdrawn';
  return Boolean(f.fff_endorsement_announced || f['coalition_offer.fff'] === 'accepted' || f.muul_bridge || f.fff_deal
    || concession || (f.pulpit_tour && f.faith_concession !== 'withdrawn'));
}

/**
 * Did she govern as the Communist Vanguard asks (author's decision D5, review round 2)? Counted from decisions that
 * already exist, in three kinds; `acted` needs one of each:
 *   economy  a project or an inherited asset kept in public hands (`control.* = state`), the progressive tax reform
 *   social   the registered labour compact, the wage decree (`minimum_wage` raised or indexed), national districts
 *   power    what empowered the Vanguard itself: its clauses signed in Marco's kitchen (`cv_price = signed`), its
 *            coalition offer accepted, or its opinion of her at the invitation's own line
 * A president who acted the part is not refused by its conference (`record.vanguard`, read by `term-nomination`).
 */
export function vanguardRecord(state: GameState): { economy: number; social: number; power: number; acted: boolean } {
  const f = state.flags;
  const economy = Object.entries(f).filter(([key, value]) => /^control\.[a-z0-9_]+$/.test(key) && value === 'state').length + (f.tax_reformed === 1 ? 1 : 0);
  const social = (f.labor_compact === true ? 1 : 0) + (f.minimum_wage === 'raised' || f.minimum_wage === 'indexed' ? 1 : 0) + (f.term_districts === 'national' ? 1 : 0);
  const power = (f.cv_price === 'signed' ? 1 : 0) + (f['coalition_offer.cv'] === 'accepted' ? 1 : 0)
    + ((state.actors.cv?.loyalty ?? -10) >= RECORD_TUNING.vanguardOpinion ? 1 : 0);
  return { economy, social, power, acted: economy > 0 && social > 0 && power > 0 && f.cv_price !== 'warned' };
}

/**
 * The kind of country she leaves, in one word (endings dossier, round 2, change 2; T30). It names the country, never
 * her motives: `vanguard` (power shifted to the left by a vote: she acted the part and stood on its ticket),
 * `welfare` (public hands or a mixed economy with living conditions broadly raised and the institutions held),
 * `market` (private hands), `balance` (the median government that kept the balance; the default, and not a failure).
 */
export function countryCourse(state: GameState): 'vanguard' | 'welfare' | 'market' | 'balance' {
  const f = state.flags;
  if (f.candidate === 'cv' && f.return_outcome !== 'installed' && vanguardRecord(state).acted) return 'vanguard';
  const direction = f['record.economy_direction'];
  if (direction === 'market') return 'market';
  if (f['record.social'] === 'broad' && f['record.democracy'] !== 'eroded' && (direction === 'state' || f.labor_compact === true || f.minimum_wage === 'raised' || f.minimum_wage === 'indexed')) return 'welfare';
  return 'balance';
}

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
    || f.zharan_port === 'lease' || f.export_agreement === 'concession'
    // the balance path (great-powers dossier, round 2; B37): a president who dealt with both powers and conceded to
    // neither is `balanced`, not isolated: the bargain with Pryce, the open berth, money from both on the hub
    || f.pryce_bargain || f.pryce_position === 'bargain' || f.zharan_port === 'berth' || f.project2_financing === 'both'
    || f.project2_financing === 'federation' || f.project2_financing === 'zharan');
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

/** How far the country's schooling moved since inauguration day, in points of the education index, weighted by
 *  people. The starting figures are the ones the growth engine keeps (`baseline.education.<state>`). */
export function educationGain(state: GameState): number {
  let people = 0, gained = 0;
  for (const r of Object.values(state.regions)) {
    const start = state.flags['baseline.education.' + r.id];
    if (typeof start !== 'number') continue;
    people += r.population;
    gained += (r.education - start) * r.population;
  }
  return people > 0 ? gained / people : 0;
}

// A cold reception, missed conversation or a tariff alone is insufficient. Later
// financing, a new port deal or a recovery in relations can undo an open breach.
export function powerBreaks(s: GameState) {
  const f = s.flags;
  const cold = (id: string) => (s.countries[id]?.relation ?? 0) <= RECORD_TUNING.estrangedAt;
  const funded = (id: string) => f.debt_creditor === id || (!f.project2_advance_returned &&
    (f.project2_financing === id || f.project2_financing === 'both'));
  return {
    federation: cold('federation') && f.pryce_position === 'refuse' && !!f.pryce_refused &&
      !!f.federation_preferences_cut && !funded('federation'),
    zharan: cold('zharan') && f.zharan_port === 'refused' && !f.zharan_port_unanswered &&
      s.completedScenes.includes('power-sadrah-port') && !funded('zharan'),
  };
}

/** Written from 7.1 on at the start of every turn, and whenever the term has ended, so no late scene reads an empty value. */
export function sphereRecord(state: GameState): void {
  const f = state.flags;
  const record = termRecord(state);
  f['record.abroad'] = foreignStance(state);
  const breaks = powerBreaks(state);
  f['record.abroad.refused'] = breaks.federation ? (breaks.zharan ? 'both' : 'federation') : breaks.zharan ? 'zharan' : 'none';
  f['record.abroad.stage'] = partnershipStage(state);
  if (mondrathTension(state)) f['record.abroad.mondrath'] = true; else delete f['record.abroad.mondrath'];
  f['record.economy_direction'] = economyDirection(state);
  f['record.economy_outcome'] = record.gdpPct >= ELECTION_TUNING.economyReference ? 'growth' : record.gdpPct >= 0 ? 'stagnation' : 'contraction';
  const eroded = f['constitution.immunity'] === 'president' || f['constitution.immunity'] === 'both' || f.press_pressured || f.files_outcome === 'sealed' || f.own_file === 'suppressed';
  const strengthened = f.civic_right_in_force || f.archive_military_registers_open || f.files_outcome === 'opened' || f['constitution.emergency'] === 'review'
    || f['constitution.emergency'] === 'restricted' || f['constitution.service'] === 'merit';
  const politicalAbuse = f.rival_dead || (f.political_service && (!f.service_closed || f.quay_voice === 'commission' || f.valadares_dead));
  f['record.democracy'] = politicalAbuse ? 'eroded' : f.authority_survived ? 'crisis_survived' : eroded && !strengthened ? 'eroded' : strengthened && !eroded ? 'strengthened' : 'held';
  // read from graft itself (src/game/integrity.ts): what she tolerated, what Justice left unprosecuted, what the cartels bought
  f['record.corruption'] = graft(state) >= 4 || cartelOrderStands(state) ? 'captured'
    : exposure(state) >= 0.5 && graftSeen(state) > 0 ? 'scandal'
    : graft(state) < 1 && !f.corruption && !f.coronel_pact && !f.lara_benefit ? 'clean' : 'mixed';
  f['record.social'] = record.col >= ELECTION_TUNING.promiseCol ? 'broad' : record.col < 0 ? 'deteriorated' : 'limited';
  const schooling = educationGain(state), E = RECORD_TUNING.education;
  f['record.education'] = schooling >= E.rose ? 'rose' : schooling <= -E.fell ? 'fell' : 'held';
  const cartels = cartelsRecord(state);
  f['record.cartels'] = cartels;
  f['record.security'] = cartels === 'dominance' || n(f.palace_attempts) >= 2 || f.tekoku_assembly_return === 'contested' ? 'severe'
    : cartels === 'war' ? 'persistent' : cartels === 'both' || cartels === 'one' || cartels === 'won' ? 'gains' : 'mixed';
  const found = n(f['baseline.debt']), balance = state.nation.debt ?? 0;
  f['record.debt'] = balance < found * (1 - RECORD_TUNING.debtBand) ? 'less' : balance > found * (1 + RECORD_TUNING.debtBand) ? 'more' : 'same';
  f['record.debt_holder'] = f.debt_default ? 'default' : f.debt_repudiated ? 'repudiated'
    : f.debt_creditor === 'zharan' || f.debt_creditor === 'federation' ? f.debt_creditor : f.debt_bonds ? 'savers' : 'fund';
  f['record.personal'] = typeof f.lara_course_locked === 'string' ? f.lara_course_locked : typeof f.lara_course === 'string' ? f.lara_course : 'open';
  if (vanguardRecord(state).acted) f['record.vanguard'] = true; else delete f['record.vanguard'];
  f['record.country'] = countryCourse(state);
  // D9: no coherence system. One word for the epilogue's single line: ownership and taxes pulled opposite ways
  // (public companies with the lower tax, or sales and concessions with the higher one), or the term ends on unpaid bills
  const held = (who: string) => Object.entries(f).some(([key, value]) => /^control\.[a-z0-9_]+$/.test(key) && value === who);
  if ((held('state') && f.tax_reformed === 2) || (held('private') && f.tax_reformed === 1) || (f.term_ending && n(f.arrears) > 0)) f['record.incoherent'] = true;
  else delete f['record.incoherent'];
  // the seed a second term reads: written only once the term has ended, with the same word the epilogue speaks
  if (f.term_ending) f['legacy.course'] = f['record.country'];
}

/**
 * Which paper opens the committee's request at 7.3 (`term-case`), written once at the start of that turn:
 * `bench` (the Avros bargain), `department` (Salgado's own file, handed over or still pending) or `press` (a published
 * story about Lara's own gain), a released register that includes the payment, or the port committee's incomplete return. Unset: no case. One fact, one flag: the scene's gate and its opening lines read it.
 */
export function caseSource(state: GameState): 'bench' | 'department' | 'press' | 'register' | 'port' | undefined {
  const f = state.flags;
  if (f.crisis_avros && (f.avros_outcome === 3 || graft(state) >= 3)) return 'bench';
  if (f.own_file === 'cooperate' || f.own_file === 'pending') return 'department';
  // the press case is about her payment only when the Ledger really had it (`lara_benefit_exposed`, written by the
  // Ledger call once Avros's network broke; corruption review round 2): a story about another paper opens nothing
  if (f.press_story === 'published' && n(f.lara_benefit) > 0 && f.lara_benefit_exposed) return 'press';
  if (f.lara_benefit && f.register_reply === 'full') return 'register';
  if (f.port_accounts === 'selective') return 'port';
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
  // an organisation that falls gives its state back to the Republic: order and approval rest higher there from
  // then on (the vote reads them; there is no separate bonus for a dismantled organisation)
  const fall = TUNING.cartelsFall;
  for (const [id, region] of Object.entries(fall.home)) {
    if (f[id === 'tree' ? 'rt_status' : 'bp_status'] !== 'dismantled') continue;
    applyEffect(state, { type: 'region', regions: [region], index: 'stability', delta: fall.stability, rv: true });
    applyEffect(state, { type: 'region', regions: [region], index: 'approval', delta: fall.approval, rv: true });
    applyEffect(state, { type: 'region', regions: [region], index: 'approval', delta: fall.approval });
  }
}

// Record the event when investigators actually take up Lara's conduct. A news
// story, an Avros inquiry and a discrepancy in the port return are insufficient.
function personalInquiry(state: GameState, source: 'department' | 'press' | 'register') {
  const f = state.flags;
  if (f.personal_inquiry_turn !== undefined) return;
  f.personal_inquiry_turn = state.turnIndex;
  f.personal_inquiry_source = source;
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
    if (source === 'press' || source === 'register') personalInquiry(state, source);
  }
  if (f.case_source && f.lara_benefit) f.payment_unlinked = !paymentOnRecord(state);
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
  if (reached(state, 8, 1)) {
    // which Front speaks in chapter 8 (nationalism dossier, round 2; B57): the patriots who talk about the powers, or
    // the purists who talk about the South. `nf_course` was written by the 3.2 meeting, the rally and Daur's list.
    f.nf_line ??= n(f.nf_course) < 0 ? 'south' : 'powers';
  }
  // 8.3: the Faith and Family Front's endorsement was never settled at 8.2: it favours Solano unless she allied with
  // it, and an alliance is an act (faithAllied; author's decision D4). A counteroffer left on the table is not one.
  if (reached(state, 8, 3) && !f.fff_endorses && (state.actors.fff?.seats ?? 0) > 0 && !faithAllied(state)) {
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
  if (id === 'term-files-reckoning' && (f.own_file === 'cooperate' || f.own_file === 'pending')) {
    personalInquiry(state, 'department');
  }
  // The register may arrive during 7.3, after the committee drew up the initial list.
  if (id === 'gov-inquiry' && f.lara_benefit && f.register_reply === 'full') {
    f.case_source ??= 'register';
    if (f.case_source === 'register') personalInquiry(state, 'register');
    f.payment_unlinked = false;
  }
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
      if (target) applyEffect(state, { type: 'region', regions: [target.id], index: 'approval', delta: TUNING.campaign.lectern });
    }
    // a charge left standing is his party's for the day: its capacity takes a shock, which fades
    if (f.lectern_answer === 'unanswered' && rival !== 'pm') {
      applyEffect(state, { type: 'actor', actor: rival === 'lucas' ? 'cp' : 'nf', stat: 'capacity', delta: TUNING.campaign.lecternUnanswered });
    }
  }
  if (id === 'term-final-address' && f.address_asked && !f.address_counted) {
    // asking for the vote on a stated position is a modest campaign act, the same in every state: approval, which fades
    f.address_counted = true;
    applyEffect(state, { type: 'region', regions: 'all', index: 'approval', delta: TUNING.campaign.address });
  }
  if (id === 'term-delivery-late' && f.project_handover === 'unbuilt') f['legacy.handover'] = 'unbuilt';
  if (f.term_ending || state.chapter >= 7) sphereRecord(state);
}
