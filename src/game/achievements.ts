// First-term outcome checks. No platform calls. The game can also read a completed save.
// Only two historical thresholds need facts beyond the existing story and simulation.
import { PROJECT_SLOTS, mineClosed } from '../core/control';
import { nationalAvg } from '../core/query';
import type { GameState } from '../core/types';
import { submission, termRecord } from './election';
import { paymentOnRecord, scandal } from './integrity';
import { partnershipStage } from './record';

export function rememberHighs(s: GameState) {
  if (nationalAvg(s, 'approval') >= 85) s.flags['peak.approval85'] = true;
  if ((s.nation.militaryProwess ?? 0) > 90) s.flags['peak.prowess90'] = true;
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
  const checks: Record<string, boolean> = {
    workers: won && (f.candidate === 'cv' || f['coalition_offer.cv'] === 'accepted'),
    wonderful: !!f['peak.approval85'] || approval >= 85,
    material: completed && r.gdpPct >= 50,
    midas: completed && r.gdpPct >= 100,
    // The pact counts even when the cartels come to dominate. The verdict is a separate question.
    blue: completed && !!f.coronel_pact && f.case_lists === 'accommodation',
    red: completed && f.rt_status === 'dismantled' && f.bp_status === 'dismantled' &&
      f.farm_title === 'transfer' && !!f.farm_registered && f.mognagna_title_resolution === 'heard',
    dura: f.term_ending === 'removed' && approval > 60,
    stick: !!f['peak.prowess90'] || (s.nation.militaryProwess ?? 0) > 90,
    rivers: f.rt_status === 'dismantled' && f.bp_status === 'dismantled',
    wood: f.cartel_backed === 'piranhas',
    principles: completed && axes.length === 6 && axes.every(v => Math.abs(v) >= 8),
    spineless: completed && axes.length === 6 && axes.every(v => Math.abs(v) <= 3),
    veni: completed,
    swimming: crises >= 3,
    survives: won && crises >= 2,
    better: !!(f.tax_reformed || f.pec_passed || f['vote.tobacco_public_health'] === 'passed' ||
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
    domestic: f.parts_order === 'delivered' && f.strawberry_status === 'retained',
    concession: f.term_ending === 'defeated' && clean && both && r.arrears === 0,
  };
  return Object.keys(checks).filter(key => checks[key]);
}
