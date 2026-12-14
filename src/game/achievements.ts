// Only entries in achievementNames issue campaign awards. Other outcomes remain design checks.
import { ASSETS, PROJECT_SLOTS, mineClosed, projectForm, soldAssets } from '../core/control';
import { BIG_STICK, WONDERFUL, grant, rememberHighs } from '../core/milestones';
import { domesticRegions, nationalAvg } from '../core/query';
import type { GameState } from '../core/types';
import { submission, submissionParts, termRecord } from './election';
import { EXTRA_SHIFT_TURNS, unrestrictedYard } from './conservation';
import { paymentOnRecord, scandal } from './integrity';
import { foreignStance, powerBreaks, RECORD_TUNING } from './record';

export { rememberHighs };

const TAPIRA_GROWTH_PCT = 55;
function tapiraGrowthReached(s: GameState) {
  // Annualising both monthly outputs leaves the same percentage. Compare unrounded values.
  const opening = Number(s.flags['baseline.output.tapira'] ?? s.nation.baseOutputs?.tapira);
  const current = s.regions.tapira?.output;
  return Number.isFinite(opening) && opening > 0 && current !== undefined &&
    current * 100 >= opening * (100 + TAPIRA_GROWTH_PCT);
}

export const achievementNames: Record<string, string> = {
  castle: 'The Woman in the High Castle', die: 'You Win or You Die', certificate: 'By a Single Signature',
  shot: 'A Tall Order', workers: 'Workers of Kunasai, Unite!', order: "That's an Order from Your Commander",
  beaches: 'We Shall Fight Them on the Beaches', wonderful: 'They Call Me Wonderful',
  material: 'Material Girl', midas: 'The Midas Touch', blue: 'Blue Pill', red: 'Red Pill',
  domestic: 'Made in Kunasai', dura: 'Dura Lex', stick: 'Big Stick',
  rivers: 'On the Rivers and in the Trees', wood: 'Wood Eater',
  principles: "It's Called Principles", spineless: 'Broad Church', market: 'Freest Market',
  lastDay: 'Until the Last Day', veni: 'Veni, Vidi, Vici', dictum: 'Dictum Factum',
  swimming: 'Just Keep Swimming', fine: 'This Is Fine', survives: "What Doesn’t Kill Me", better: 'Much Better',
  trees: "Turns Out Trees Aren't the Most Unique Thing in Ibira",
  files: "These Are Not the Files You're Looking For",
  disturbing: 'I Find Your Lack of Faith Disturbing', sunday: 'Sunday Best',
  bread: 'Breaking Bread', caesar: 'Render Unto Caesar', oldFaith: 'The Old Faith',
  eleven: 'Eleven Sundays', grace: 'Grace Before Politics',
  scenic: 'The Scenic Route', recovered: 'Water Under the Bridge', drought: 'Drought Is Coming',
  granary: 'Granary of the World', flow: 'Let It Flow',
  bffs: 'BFFs', house: 'Full House', juggler: 'Knife Juggler',
  money: 'You Can Always Trust in Money', eastern: 'The Eastern Wind',
  preferences: 'The Price of Saying No', berth: 'No Room at the Port', alone: 'A Plague on Both Your Houses',
  academy: 'A Seat in the Cold', twoMasters: 'Serving Two Masters',
  mediation: 'The Eleventh Hour', neighbours: 'Good Neighbours',
};

/** Only the four promises from the inauguration's commitment menu count. */
export function speechPledges(s: GameState) {
  const f = s.flags;
  const regions = domesticRegions(s);
  const merit = f.port_appointed === 'merit' && f.port_staff_decision === 'confirmed' &&
    !Object.entries(f).some(([key, v]) => key.startsWith('nominee.') && (v === 'accepted' || v === 'other_name'));
  const tests: Record<string, boolean> = {
    CoL: regions.length > 0 && regions.every(r => r.col > Number(f['baseline.col.' + r.id] ?? r.col)),
    GDP: termRecord(s).gdpPct >= 20,
    power: f['constitution.representation'] === 'population' || !!f.civic_right_in_force,
    integrity: merit,
  };
  return Object.keys(tests).filter(id => f['promised_' + id]).map(id => ({ id, kept: tests[id]! }));
}

export function termAchievements(s: GameState): string[] {
  const f = s.flags;
  const installed = f.return_outcome === 'installed' && f.term_ending === 'reelected';
  const won = f.term_ending === 'reelected' && !installed;
  const completed = installed || won || f.term_ending === 'defeated' || f.term_ending === 'handover';
  const r = termRecord(s);
  const approval = nationalAvg(s, 'approval');
  const axes = Object.values(s.compass);
  const built = new Set(PROJECT_SLOTS.filter(slot => !mineClosed(s, slot) &&
    !(slot === 1 && f.project1_operating === 1 && f.taua_award_scope === 'road'))
    .map(slot => Number(f['project' + slot + '_operating'])).filter(id => id >= 1 && id <= 6));
  const crises = new Set(Object.entries(s.crisis).filter(([,c]) => c.fired)
    .map(([id]) => id.startsWith('palace_incident') ? 'palace_incident' : id)).size;
  const income = f.lara_offer === 'accepted' && Number(f.lara_benefit) >= 2;
  const both = r.col > 0 && r.gdpPct > 0;
  const clean = !f.corruption && !f.path_corrupt && !f.lara_benefit && f['record.corruption'] === 'clean';
  const stance = foreignStance(s);
  const breaks = powerBreaks(s);
  const parts = submissionParts(s);
  // A hard line in an earlier conversation cannot cancel a concession on paper.
  const tiedA = f.pryce_position === 'concede' || f.debt_creditor === 'federation' ||
    f['security_coop.federation'] === 'full' || f.tech_partner === 'federation' ||
    f.export_agreement === 'concession' || f.ore_offtake === 'concession' || !!f.fund_privatisation ||
    f.fiscal_bank_instruction === 'signed_deferral' || !!f.fund_deferral_turn;
  const tiedZ = f.zharan_port === 'lease' || f.debt_creditor === 'zharan' || f['security_coop.zharan'] === 'full' ||
    f.tech_partner === 'zharan' || !!f.zharan_financing || !!f.zharan_in_ibira || !!f.rail_equipment_loan_drawn ||
    f.rail_export_order === 'reserved' || f.zharan_trade === 'mognagna';
  const liveSecond = !!f.project2_operating && f.project2_operating === f.project2_awarded && !mineClosed(s, 2);
  const charter = !!f.arenza_charter_in_force;
  const promises = speechPledges(s);
  const status = f['constitution.religion'];
  const established = status === 'communion' || status === 'tabernacle';
  // An unsuccessful or withdrawn proposal is still an attempt to change the constitution.
  const ordinary = !status && !f['pec_marked.religion'] && (!f.pec_religion || f.pec_religion === 'current');
  const checks: Record<string, boolean> = {
    castle: f.political_service === 'presidency' || f.political_service === 'vanguard',
    die: (f.valadares_order === 'kill' && !!f.valadares_dead) ||
      (f.rival_order === f.rival_dead && (f.rival_dead === 'lucas' || f.rival_dead === 'solano')),
    certificate: installed && !!f.return_winner && f.return_winner !== 'lara' && f.return_request === 'claim',
    workers: won && (f.candidate === 'cv' || f['coalition_offer.cv'] === 'accepted'),
    order: !!f.alexander_ordered,
    beaches: f.term_ending === 'war',
    wonderful: !!f['peak.approval85'] || Math.max(approval, Number(f['peak.approval'] ?? 0)) >= WONDERFUL,
    material: completed && r.gdpPct >= 50,
    midas: completed && r.gdpPct >= 100,
    // The pact counts even when the cartels come to dominate. The verdict is a separate question.
    blue: completed && !!f.coronel_pact && f.case_lists === 'accommodation',
    red: completed && f.rt_status === 'dismantled' && f.bp_status === 'dismantled' &&
      f.farm_title === 'transfer' && !!f.farm_registered && f.mognagna_title_resolution === 'heard',
    dura: f.term_ending === 'removed' && Number(f.approval_at_removal ?? approval) > 60,
    stick: !!f['peak.prowess90'] || Math.max(s.nation.militaryProwess ?? 0, Number(f['peak.prowess'] ?? 0)) >= BIG_STICK - 1e-9,
    rivers: f.rt_status === 'dismantled' && f.bp_status === 'dismantled',
    wood: f.cartel_backed === 'piranhas',
    principles: completed && axes.filter(v => Math.abs(v) >= 8).length >= 3,
    spineless: completed && axes.length === 6 && axes.every(v => Math.abs(v) <= 3),
    market: completed && f.tax_reformed === 2 && !f.rates_raised_after_cut &&
      soldAssets(s).length === ASSETS.length && !PROJECT_SLOTS.some(slot => projectForm(s, slot) === 'state'),
    lastDay: completed,
    veni: won && !f.runoff,
    dictum: completed && promises.length >= 2 && promises.every(p => p.kept),
    swimming: crises >= 3,
    survives: won && crises >= 2,
    better: !!(f.tax_reformed || f.pec_passed || f.civic_right_in_force || f.tobacco_signature ||
      f['vote.strike_package'] === 'passed' || f['vote.strike_package'] === 'watered' ||
      f['vote.church_donations'] === 'passed'),
    fine: crises >= 5,
    shot: !!f.nara_recruited || f['cabinet.communications'] === 'celebrity',
    disturbing: established,
    sunday: completed && status === 'secular' && f.tabernacle_visit_status === 2 && !f.tabernacle_spoke && !f.pulpit_tour,
    bread: f.faith_table === 'common' && !!f.muul_bridge && !!f.communion_stood,
    caesar: completed && !established && f.church_donations_position === 'backed' &&
      f['vote.church_donations'] === 'passed' && f.faith_table === 'law',
    oldFaith: completed && ordinary && f.holy_visit === 'state' && !!f.communion_service_operating && f.faith_table === 'parish',
    eleven: completed && ordinary && !!f.pulpit_tour && f.faith_table === 'tabernacle' &&
      !!f.fff_endorsement_announced && !f['cabinet_betrayed.fff'] && f.fff_endorses !== 'solano',
    grace: !!f.fff_meals_separate && (f.faith_table === 'direct' || f.faith_table === 'municipal') &&
      (f.meal_receipt === 'runner' || f.meal_receipt === 'return') && !f.fff_endorsement_announced,
    files: !!f.inquiry_at_immunity && f.immunity_vote_turn !== undefined,
    trees: unrestrictedYard(s) && Number(f.taua_extra_shifts) >= EXTRA_SHIFT_TURNS,
    scenic: !!f.forest_visits && !!f.taua_treated && built.has(1) && !f.ibira_consent_breach,
    recovered: f.bank_repair === 'mine' && !!f.taua_treated && !!f.water_recovered && !!f.taua_failed_sample &&
      built.has(1) && !f.tekoku_external_jurisdiction,
    drought: completed && f.famine_relief === 1 && (built.has(3) || (f.well_order === 'repair' && !!f.wells_serving)),
    bffs: charter,
    house: charter && !!f.vassel_member,
    juggler: completed && f.project2_financing === 'both' && !f.project2_advance_returned && liveSecond &&
      submission(s) === 0 && !tiedA && !tiedZ && !f['concession_foreign.project1'] && !f['concession_foreign.project2'],
    money: completed && stance === 'federation' && tiedA,
    eastern: completed && stance === 'zharan' && tiedZ,
    preferences: completed && breaks.federation,
    berth: completed && breaks.zharan,
    alone: completed && breaks.federation && breaks.zharan,
    academy: completed && (breaks.federation || breaks.zharan) && !!f.veldmoor_member && !f.tekoku_external_jurisdiction,
    twoMasters: completed && stance === 'dependent' && tiedA && tiedZ &&
      parts.federation >= RECORD_TUNING.alignedConcessions && parts.zharan >= RECORD_TUNING.alignedConcessions,
    mediation: f.strait_second === 'mediated' && f.strait_outcome === 'mediated' && !!f.strait_crisis_resolved,
    neighbours: f.tarev_outcome === 'regional' && charter && !!f.vassel_member,
    granary: completed && tapiraGrowthReached(s),
    flow: completed && !s.crisis.strikes?.fired && !f.crisis_strikes && !f.seen_crisis_strikes && !f.strike_outcome,
    fair: income,
    great: completed && built.size === 4,
    next: f.term_ending === 'fatal' && f.palace_incident_outcome === 'fatal',
    smaller: completed && r.gdpPct < 0 && r.col > 0,
    paper: completed && r.gdpPct > 0 && r.col < 0,
    // Additional designs built around political costs and institutional outcomes.
    books: won && clean && both && r.arrears === 0 && !!f.anticorruption_formed,
    pockets: won && income && !paymentOnRecord(s) && !f.hearing_requested && scandal(s) === 0,
    majority: completed && f['vote.term_budget'] === 'passed' && f['vote.term_budget.margin'] === 1,
    hands: completed && f.port_accounts === 'bargain' && !f.lara_benefit && f['vote.tax_reform'] === 'passed' && both,
    tanker: completed && f.mognagna_title_resolution === 'heard' && f.mognagna_title_water === 'served' && !f.coronel_pact,
    secondShift: !!f.mine_return && built.has(1) && f.cartel_war !== true,
    domestic: f.parts_order === 'delivered' && f.strawberry_status !== 'relocated',
    concession: f.term_ending === 'defeated' && clean && both && r.arrears === 0,
  };
  return Object.keys(checks).filter(key => checks[key] || f['achievement.' + key] !== undefined);
}

/** The ending can occur before another End Turn. Lock the record before epilogue choices. */
export function settleAchievements(s: GameState) {
  const f = s.flags;
  if (f.achievements_closed) return;
  rememberHighs(s);
  if (f.term_ending === 'removed') f.approval_at_removal = nationalAvg(s, 'approval');
  for (const id of termAchievements(s)) if (achievementNames[id]) grant(s, id);
  if (f.term_ending) f.achievements_closed = true;
}

/** The player sees only earned titles. In particular, keep This Is Fine hidden until settlement. */
export function earnedNames(s: GameState, turn?: number): string[] {
  return Object.entries(achievementNames).filter(([id]) => {
    const when = s.flags['achievement.' + id];
    return when !== undefined && (turn === undefined || when === turn);
  }).map(([, name]) => name);
}
