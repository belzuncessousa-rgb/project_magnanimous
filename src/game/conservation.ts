// Two rivers and a dry interior. The clocks are turns of actual discharge, not a national
// environment score. Standing effects move only by the difference from the previous reading.
import { PROJECT_SLOTS, mineClosed } from '../core/control';
import { applyEffect } from '../core/effects';
import { paidShare } from '../core/fiscal';
import { nationalAvg } from '../core/query';
import type { GameState } from '../core/types';
import { hold, holdOpinion } from './standing';

const running = (s: GameState, id: number) => PROJECT_SLOTS.some(slot =>
  s.flags['project' + slot + '_operating'] === id && !mineClosed(s, slot) &&
  !(slot === 1 && id === 1 && s.flags.taua_award_scope === 'road'));

function exposure(s: GameState, key: string, active: boolean, limit = 3): number {
  const old = Number(s.flags[key] ?? 0);
  const next = active ? Math.min(limit, old + 1) : Math.max(0, old - 1);
  if (next) s.flags[key] = next;
  else delete s.flags[key];
  return next;
}

// The temporary second shift works through the ore already cleared for the larger yard.
// Only operating periods use up that stock. Reopening never creates a second stockpile.
export const EXTRA_SHIFT_TURNS = 3;
export function unrestrictedYard(s: GameState): boolean {
  const f = s.flags;
  return f.project1_operating === 1 && !mineClosed(s, 1) && f.taua_award_scope === 'full' &&
    !!f.ibira_consent_breach && f.taua_water === 'waiver';
}

export function waterExpertise(s: GameState): boolean {
  return nationalAvg(s, 'education') >= 64 || s.flags.veldmoor_terms === 'academy' ||
    !!s.flags['initiative.higher_ed'] || (running(s, 2) && !s.flags.tekoku_external_jurisdiction);
}

export function conservationTurn(s: GameState): void {
  const f = s.flags;
  if (s.ended || f.term_ending || f['growth.paused'] || f.water_read_turn === s.turnIndex) return;
  f.water_read_turn = s.turnIndex;
  f.water_expertise = waterExpertise(s);
  if (s.chapter < 3 || !s.regions.ibira || !s.regions.tekoku || !s.regions.mognagna) return;

  const canPay = paidShare(s) >= 0.75;
  const works = !!f['initiative.municipal_works'] && canPay;
  const record = f.water_register === 'public';
  const inland = running(s, 3);
  const tanker = f.regional_water === 'delivered' || f.mognagna_title_water === 'served';
  // Wells and tanks in the dry interior. A relief convoy buys time but does not recharge a well.
  const wells = f.well_order === 'repair' && canPay;
  const rotation = f.well_order === 'rotation';
  const short = !!f.well_order && !inland && !rotation && !wells && s.chapter >= 5 &&
    (f.famine_relief === 3 || f.well_order === 'repair');
  hold(s, 'wells', 'mognagna', 'health', short ? (tanker ? -1 : -3) : wells ? 2 : rotation ? 1 : 0);
  hold(s, 'wells', 'mognagna', 'infrastructure', wells ? (works ? 3 : 2) : 0);
  hold(s, 'wells', 'mognagna', 'household', rotation && !inland ? (record ? -1 : -2) : 0);
  f.well_short = short;
  f.wells_serving = wells || rotation || inland;

  // The city can connect the district works to a later sanitation network. A temporary
  // discharge consent is cheap at first. A signed network that never opens does nothing.
  const sewers = running(s, 6);
  const drains = f.outfall_order === 'separate' && canPay;
  const city = exposure(s, 'outfall_turns', !sewers && !drains &&
    (f.outfall_order === 'waiver' || f.outfall_order === 'separate' ||
      (f.outfall_order === 'roster' && f['budget.planning'] === 'cut' && s.chapter >= 6)));
  hold(s, 'outfalls', 'ibicui', 'infrastructure', drains ? (sewers || works ? 3 : 1.5) : 0);
  hold(s, 'outfalls', 'ibicui', 'health', (drains ? 2 : 0) - city * 1.5);
  hold(s, 'outfalls', 'ibicui', 'household', f.outfall_order === 'waiver' && !sewers ? 2 - city : 0);
  f.outfalls_connected = sewers || drains;

  const opening = f.frontier_order === 'leases';
  const corridor = f.frontier_order === 'corridor' && canPay;
  const replant = f.bank_repair === 'restore' && canPay;
  const site = f.ibira_landing;
  const signed = site === 'revision' && canPay && (record || works || corridor || f.water_expertise || f.bank_repair === 'inspect');
  f.landing_inspected = !!signed;
  // Suspension denies the disputed connection. Exclusion keeps boats on the old route.
  // An inspected revision funds the public path and traps sediment at the landing.
  hold(s, 'landing', 'ibira', 'infrastructure', signed ? 2 : site === 'suspended' ? -1 : 0);
  hold(s, 'landing', 'ibira', 'stability', signed ? 1 : site === 'suspended' ? 0.5 : 0);
  const bare = exposure(s, 'bank_turns', opening && !replant);
  const silt = Math.max(0, bare - (signed ? 1 : 0));
  f.bank_silt = silt;
  hold(s, 'leases', 'tapira', 'household', opening ? (replant ? 1 : 4) :
    f.frontier_order === 'pasture' && f.tapira_trial_recorded ? 2 : 0);
  hold(s, 'leases', 'tapira', 'infrastructure', opening ? (replant ? 0 : 3) : 0);
  hold(s, 'leases', 'ibira', 'stability', opening ? (replant ? -1 : -3) : corridor ? 1 : 0);
  hold(s, 'leases', 'ibira', 'infrastructure', corridor ? 3 : 0);
  holdOpinion(s, 'leases', 'indigenous', opening ? (replant ? -1 : -3) : corridor ? 2 : 0);

  // Only a producing yard discharges. Road-only, suspended and merely awarded mines add
  // nothing. The river can recover during a shutdown. A restart starts adding load again.
  const mine = running(s, 1);
  const protectedMine = f.taua_water === 'loop' && canPay;
  // Gravity ponds work on the cleared yard without a Treasury payment. The additional
  // pumps are a public service. If they stop, the underlying ponds still do their job.
  const noPonds = f.taua_water === 'waiver' || !!f.taua_water_waived ||
    (!f.taua_water && (f.project3_operating === 1 || f.project4_operating === 1));
  const overCapacity = f.taua_award_scope === 'full' || (opening && !signed && !replant);
  const exposed = mine && !protectedMine && (noPonds || overCapacity);
  const ore = exposure(s, 'mine_water_turns', exposed, noPonds ? 3 : 2);
  if (unrestrictedYard(s)) {
    f.taua_extra_shifts = Math.min(EXTRA_SHIFT_TURNS + 1, Number(f.taua_extra_shifts ?? 0) + 1);
  }
  f.taua_treated = mine && protectedMine;
  f.taua_discharge = exposed;
  if (exposed) f.taua_failed_sample = true;
  hold(s, 'mineWater', 'ibira', 'health', -2 * ore);
  hold(s, 'mineWater', 'ibira', 'household', -ore);
  // Losing the landing while those same councils are contesting the yard turns
  // repeated failures into a local dispute. Repair or shutdown lets it recede.
  const dispute = f.ibira_consent_breach && f.taua_water_waived ? Math.max(0, ore - 1) * 3 : 0;
  hold(s, 'mineWater', 'ibira', 'stability', -ore - dispute);
  // Shorter loads and extra maintenance constrain usable infrastructure. Health and income
  // enter living conditions directly. The education and stability terms of GDP still apply.
  const previous = Number(f.river_load ?? 0);
  const next = Math.min(6, ore + silt + city);
  f.river_load = next;
  const delta = f.tekoku_external_jurisdiction ? 0 : previous;
  f.delta_load = delta;
  const clean = f.delta_response === 'filters' && canPay;
  const traffic = f.delta_response === 'lighter';
  const channel = Math.max(0, delta - (traffic ? 3 : 0));
  hold(s, 'river', 'tapira', 'health', -ore);
  hold(s, 'river', 'tapira', 'household', -silt);
  hold(s, 'river', 'ibicui', 'infrastructure', -silt - Math.max(0, ore - 1));
  hold(s, 'river', 'ibicui', 'health', -0.75 * ore);
  hold(s, 'river', 'tekoku', 'infrastructure', -1.5 * channel);
  // Filters cover the town intakes and spare families the cost of buying water.
  // Fishers still lose income. A second sailing helps freight but does not clean the taps.
  hold(s, 'river', 'tekoku', 'health', clean ? 0 : -delta);
  hold(s, 'river', 'tekoku', 'household', -(clean ? 0.25 : 0.75) * delta - (traffic && delta ? 1 : 0));
  f.delta_restricted = channel >= 2;
  f.delta_filters_on = clean && !!delta;

  // The pilots' cooperative can earn a second living from visitors. A secure approach,
  // clean water and actual access matter more than an announcement in the capital.
  const region = s.regions.ibira;
  const access = region.infrastructure >= 23 || running(s, 5) || f.ibira_river_service === 'funded';
  const visits = corridor && access && region.stability >= (signed ? 34 : 38) && !f.cartel_war && !f.cartel_dominance && !ore;
  f.forest_visits = !!visits;
  if (visits) f.forest_opened = true;
  hold(s, 'visitors', 'ibira', 'household', visits ? (signed ? 5 : 3) : 0);
  const breach = f.veldmoor_terms === 'academy' && (ore >= 2 || bare >= 2);
  if (breach && !f.veldmoor_water_objection) {
    f.veldmoor_water_objection = true;
    applyEffect(s, { type: 'country', country: 'veldmoor', stat: 'relation', delta: -2 });
  }
  f.water_recovered = !delta && !next && !!f.water_warning;
  if (next >= 2) f.water_warning = true;
}

/** Current readings for the existing region card. The tablet keeps dated advisories separately. */
export function waterReport(s: GameState, region: string): string {
  const f = s.flags;
  if (!f.water_read_turn) return '';
  switch (region) {
    case 'tekoku':
      if (f.tekoku_external_jurisdiction) return '';
      if (f.delta_load) return [
        f.delta_restricted ? 'Cargo limits in force' : f.delta_response === 'lighter' ? 'Extra sailings' : 'Pilots monitoring channel',
        f.delta_filters_on ? 'town filters running' : 'water advisory',
      ].join(' · ');
      if (f.river_load) return 'Upriver warning · samples due';
      return f.water_recovered ? 'Advisory lifted' : s.chapter <= 2 ? 'Arvane running low' : 'Normal loading limits';
    case 'tapira':
      if (f.bank_silt) return f.bank_repair === 'restore' ? 'Replanting · loose banks' : 'Bank erosion';
      if (f.frontier_order === 'leases') return f.bank_repair === 'restore' ? 'Banks replanted' : 'New grazing leases';
      if (f.frontier_order === 'register') return 'Lease applications frozen';
      if (f.frontier_order === 'pasture') return 'Grazing boundary held';
      return f.tapira_trial_recorded ? 'Trial plots measured' : 'Pumping under review';
    case 'mognagna':
      if (f.well_short) return 'Wells low · supply gaps';
      if (running(s, 3)) return 'Water system in service';
      if (f.well_order === 'rotation') return 'Morning household priority';
      if (f.well_order === 'repair') return f.wells_serving ? 'Storage tanks working' : 'Repair order filed';
      return f.regional_water === 'delivered' ? 'Convoy serving towns' : 'Dry season watch';
    case 'ibicui':
      if (f.outfall_turns) return f.outfalls_connected ? 'Drain recovering' : 'Overflow at intake';
      if (f.bank_silt || f.mine_water_turns) return 'Upstream deposits';
      if (f.outfalls_connected) return 'Drains connected';
      return f.outfall_order === 'roster' ? 'Staggered mill hours' : 'Intake checks';
    case 'ibira':
      if (f.taua_discharge) return 'Tauá discharge · intake at risk';
      if (f.mine_water_turns) return 'Residual contamination';
      if (f.forest_visits) return 'Visitor boats operating';
      if (f.frontier_order === 'corridor') return f.forest_opened ? 'Visitor boats suspended' : 'Visitor route pending';
      if (f.taua_treated) return 'Wash water recirculating';
      if (f.landing_inspected) return 'Public access certified';
      return f.bank_silt ? 'Exposed banks' : 'Forest and river watch';
    default: return '';
  }
}
