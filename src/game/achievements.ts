// The first 25 designs have named, campaign-local awards. Later ideas remain audit checks.
import { ASSETS, PROJECT_SLOTS, mineClosed, projectForm, soldAssets } from '../core/control';
import { BIG_STICK, WONDERFUL, grant, rememberHighs } from '../core/milestones';
import { domesticRegions, nationalAvg } from '../core/query';
import type { GameState } from '../core/types';
import { submission, termRecord } from './election';
import { paymentOnRecord, scandal } from './integrity';
import { partnershipStage } from './record';

export { rememberHighs };

export const achievementNames: Record<string, string> = {
  workers: 'Workers of Kunasai, Unite!', order: "That's an Order from Your Commander",
  beaches: 'We Shall Fight Them on the Beaches', wonderful: 'They Call Me Wonderful',
  material: 'Material Girl', midas: 'The Midas Touch', blue: 'Blue Pill', red: 'Red Pill',
  domestic: 'Made in Kunasai', dura: 'Dura Lex', stick: 'Big Stick',
  rivers: 'On the Rivers and in the Trees', wood: 'Wood Eater',
  principles: "It's Called Principles", spineless: 'Broad Church', market: 'Freest Market',
  lastDay: 'Until the Last Day', veni: 'Veni, Vidi, Vici', dictum: 'Dictum Factum',
  swimming: 'Just Keep Swimming', survives: "What Doesn’t Kill Me", better: 'Much Better',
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
  const won = f.term_ending === 'reelected';
  const completed = won || f.term_ending === 'defeated' || f.term_ending === 'handover';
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
  const advanced = partnershipStage(s);
  const promises = speechPledges(s);
  const checks: Record<string, boolean> = {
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
    shot: f['cabinet.communications'] === 'celebrity',
    drought: completed && f.famine_relief === 1 && (built.has(3) || f.regional_water === 'delivered'),
    bffs: advanced >= 2,
    house: advanced >= 3 && !!f.vassel_member,
    juggler: completed && f.project2_financing === 'both' && !!f.project2_operating && submission(s) === 0,
    money: completed && f['record.abroad'] === 'federation',
    granary: f.farm_result === 'orders' && f.farm_sales_route === 'train' && Number(f.farm_income) > 0,
    flow: completed && !s.crisis.strikes?.fired && !f.crisis_strikes && !f.strike_outcome,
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

export function earnedNames(s: GameState, turn?: number): string[] {
  return Object.entries(achievementNames).filter(([id]) => {
    const when = s.flags['achievement.' + id];
    return when !== undefined && (turn === undefined || when === turn);
  }).map(([, name]) => name);
}
